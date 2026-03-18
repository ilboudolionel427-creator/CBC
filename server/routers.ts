import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure, adminProcedure, memberProcedure, studentProcedure, alumniProcedure } from "./_core/trpc";
import { z } from "zod";
import * as db from "./db";
import { notifyOwner } from "./_core/notification";
import { sendEmail, buildWelcomeEmail, buildAdminNewMemberEmail } from "./_core/email";
import { storagePut } from "./storage";
import { MEMBER_COOKIE } from "./_core/context";
import { getSessionCookieOptions as getCookieOpts } from "./_core/cookies";

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query(opts => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return { success: true } as const;
    }),
  }),

  // Member auth
  memberAuth: router({
    me: publicProcedure.query(({ ctx }) => {
      if (!ctx.member) return null;
      // Don't expose passwordHash
      const { passwordHash: _ph, ...safe } = ctx.member;
      return safe;
    }),
    logout: publicProcedure.mutation(({ ctx }) => {
      const opts = getCookieOpts(ctx.req);
      ctx.res.clearCookie(MEMBER_COOKIE, { ...opts, maxAge: -1 });
      return { success: true } as const;
    }),
    changePassword: memberProcedure
      .input(z.object({
        currentPassword: z.string().min(1),
        newPassword: z.string().min(6),
      }))
      .mutation(async ({ ctx, input }) => {
        const bcrypt = await import("bcryptjs");
        const member = ctx.member;
        if (!member.passwordHash) {
          throw new Error("Aucun mot de passe défini pour ce compte.");
        }
        const valid = await bcrypt.compare(input.currentPassword, member.passwordHash);
        if (!valid) throw new Error("Mot de passe actuel incorrect.");
        const hash = await bcrypt.hash(input.newPassword, 10);
        await db.updateMember(member.id, { passwordHash: hash });
        return { success: true };
      }),
  }),

  // Members router
  members: router({
    list: publicProcedure.query(async () => {
      const all = await db.getAllMembers();
      // Hide passwordHash from public list
      return all.map(({ passwordHash: _ph, ...m }) => m);
    }),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => {
      const m = await db.getMemberById(input.id);
      if (!m) return undefined;
      const { passwordHash: _ph, ...safe } = m;
      return safe;
    }),
    create: publicProcedure
      .input(z.object({
        firstName: z.string().min(1),
        lastName: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        studentId: z.string().optional(),
        department: z.string().optional(),
        enrollmentYear: z.number().optional(),
        bio: z.string().optional(),
        password: z.string().min(6, "Le mot de passe doit comporter au moins 6 caractères"),
      }))
      .mutation(async ({ input }) => {
        const bcrypt = await import("bcryptjs");
        const { password, ...rest } = input;
        const passwordHash = await bcrypt.hash(password, 10);
        const result = await db.createMember({ ...rest, passwordHash, status: "active" });

        // Send welcome email to new member (non-blocking)
        sendEmail(buildWelcomeEmail(input.firstName, input.lastName, input.email)).catch(console.error);
        // Send admin notification email (non-blocking)
        sendEmail(buildAdminNewMemberEmail(input.firstName, input.lastName, input.email, input.department)).catch(console.error);

        // Internal notification (non-blocking, safe)
        notifyOwner({
          title: "Nouvelle inscription de membre",
          content: `${input.firstName} ${input.lastName} (${input.email}) s'est inscrit à la communauté.`,
        }).catch(console.error);

        return result;
      }),
    update: adminProcedure
      .input(z.object({
        id: z.number(),
        firstName: z.string().optional(),
        lastName: z.string().optional(),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        department: z.string().optional(),
        status: z.enum(["active", "inactive", "alumni"]).optional(),
        bio: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await db.updateMember(id, data);
      }),
  }),

  // Events router
  events: router({
    list: publicProcedure.query(async () => await db.getAllEvents()),
    upcoming: publicProcedure.input(z.object({ limit: z.number().default(10) })).query(async ({ input }) => await db.getUpcomingEvents(input.limit)),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => await db.getEventById(input.id)),
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        category: z.enum(["cultural", "academic", "social", "sports", "other"]),
        startDate: z.date(),
        endDate: z.date().optional(),
        location: z.string().optional(),
        organizer: z.string().optional(),
        maxAttendees: z.number().optional(),
        image: z.string().optional(),
      }))
      .mutation(async ({ input }) => await db.createEvent({ ...input, status: "upcoming" })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        description: z.string().optional(),
        category: z.enum(["cultural", "academic", "social", "sports", "other"]).optional(),
        startDate: z.date().optional(),
        endDate: z.date().optional(),
        location: z.string().optional(),
        organizer: z.string().optional(),
        maxAttendees: z.number().optional(),
        image: z.string().optional(),
        status: z.enum(["upcoming", "ongoing", "completed", "cancelled"]).optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await db.updateEvent(id, data);
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => await db.deleteEvent(input.id)),
  }),

  // Announcements router
  announcements: router({
    list: publicProcedure.query(async () => await db.getAllAnnouncements()),
    latest: publicProcedure.input(z.object({ limit: z.number().default(10) })).query(async ({ input }) => await db.getLatestAnnouncements(input.limit)),
    getById: publicProcedure.input(z.object({ id: z.number() })).query(async ({ input }) => await db.getAnnouncementById(input.id)),
    create: protectedProcedure
      .input(z.object({
        title: z.string().min(1),
        content: z.string().min(1),
        category: z.enum(["official", "practical", "urgent", "general"]),
        author: z.string().optional(),
        image: z.string().optional(),
        isPinned: z.boolean().default(false),
      }))
      .mutation(async ({ input }) => await db.createAnnouncement({ ...input, status: "published" })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        title: z.string().optional(),
        content: z.string().optional(),
        category: z.enum(["official", "practical", "urgent", "general"]).optional(),
        status: z.enum(["published", "draft", "archived"]).optional(),
        isPinned: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await db.updateAnnouncement(id, data);
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => await db.deleteAnnouncement(input.id)),
  }),

  // Gallery router
  gallery: router({
    listByEvent: publicProcedure.input(z.object({ eventId: z.number() })).query(async ({ input }) => await db.getGalleryByEventId(input.eventId)),
    all: publicProcedure.query(async () => await db.getAllGalleryItems()),
    create: protectedProcedure
      .input(z.object({
        eventId: z.number().optional(),
        title: z.string().min(1),
        description: z.string().optional(),
        mediaUrl: z.string().url(),
        mediaType: z.enum(["image", "video"]),
        uploadedBy: z.string().optional(),
      }))
      .mutation(async ({ input }) => await db.createGalleryItem(input)),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => await db.deleteGalleryItem(input.id)),
  }),

  // Contact router
  contact: router({
    submit: publicProcedure
      .input(z.object({
        name: z.string().min(1),
        email: z.string().email(),
        subject: z.string().min(1),
        message: z.string().min(1),
      }))
      .mutation(async ({ input }) => {
        const result = await db.createContactSubmission({ ...input, status: "new" });
        notifyOwner({
          title: "Nouveau message de contact",
          content: `${input.name} (${input.email}) a envoyé un message: "${input.subject}"`,
        }).catch(console.error);
        return result;
      }),
    list: protectedProcedure.query(async () => await db.getContactSubmissions()),
  }),

  // Executive Board router
  executiveBoard: router({
    list: publicProcedure.query(async () => await db.getActiveExecutiveBoard()),
    all: publicProcedure.query(async () => await db.getAllExecutiveBoard()),
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        position: z.string().min(1),
        email: z.string().email().optional(),
        phone: z.string().optional(),
        bio: z.string().optional(),
        photo: z.string().optional(),
        startDate: z.date().optional(),
        endDate: z.date().optional(),
      }))
      .mutation(async ({ input }) => await db.createExecutiveBoardMember({ ...input, isActive: true })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        position: z.string().optional(),
        email: z.string().email().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await db.updateExecutiveBoardMember(id, data);
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => await db.deleteExecutiveBoardMember(input.id)),
  }),

  // Partners router
  partners: router({
    list: publicProcedure.query(async () => await db.getActivePartners()),
    all: publicProcedure.query(async () => await db.getAllPartners()),
    create: protectedProcedure
      .input(z.object({
        name: z.string().min(1),
        category: z.enum(["institution", "association", "sponsor", "other"]),
        description: z.string().optional(),
        logo: z.string().optional(),
        website: z.string().optional(),
        email: z.string().email().optional(),
      }))
      .mutation(async ({ input }) => await db.createPartner({ ...input, isActive: true })),
    update: protectedProcedure
      .input(z.object({
        id: z.number(),
        name: z.string().optional(),
        isActive: z.boolean().optional(),
      }))
      .mutation(async ({ input }) => {
        const { id, ...data } = input;
        return await db.updatePartner(id, data);
      }),
    delete: adminProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ input }) => await db.deletePartner(input.id)),
  }),

  // Settings router
  settings: router({
    getAll: protectedProcedure.query(async () => await db.getAllSiteSettings()),
    get: protectedProcedure.input(z.object({ key: z.string() })).query(async ({ input }) => await db.getSiteSetting(input.key)),
    update: protectedProcedure
      .input(z.object({ key: z.string().min(1), value: z.string().nullable() }))
      .mutation(async ({ input }) => await db.updateSiteSetting(input.key, input.value)),
  }),

  // Admin credentials router
  adminCredentials: router({
    hasCredentials: adminProcedure.query(async () => {
      const creds = await db.getAdminCredentials();
      return { hasCredentials: !!creds, email: creds?.email ?? null };
    }),
    update: adminProcedure
      .input(z.object({
        email: z.string().email(),
        newPassword: z.string().min(8, "Le mot de passe doit comporter au moins 8 caractères"),
        currentPassword: z.string().optional(),
      }))
      .mutation(async ({ input }) => {
        const bcrypt = await import("bcryptjs");
        const existing = await db.getAdminCredentials();
        if (existing && input.currentPassword) {
          const valid = await bcrypt.compare(input.currentPassword, existing.passwordHash);
          if (!valid) throw new Error("Mot de passe actuel incorrect.");
        }
        const hash = await bcrypt.hash(input.newPassword, 10);
        await db.upsertAdminCredentials(input.email, hash);
        return { success: true, email: input.email };
      }),
  }),

  // Member files router
  files: router({
    // Students upload files
    upload: studentProcedure
      .input(z.object({
        title: z.string().min(1),
        description: z.string().optional(),
        fileData: z.string(), // base64
        fileName: z.string(),
        fileType: z.string(),
        fileSize: z.number().optional(),
        category: z.enum(["academic", "cultural", "administrative", "other"]).default("other"),
        accessLevel: z.enum(["student", "alumni", "public"]).default("alumni"),
      }))
      .mutation(async ({ ctx, input }) => {
        const member = ctx.member;
        const buffer = Buffer.from(input.fileData, "base64");
        const key = `member-files/${member.id}/${Date.now()}-${input.fileName}`;
        const { url } = await storagePut(key, buffer, input.fileType);
        const result = await db.createMemberFile({
          title: input.title,
          description: input.description,
          fileUrl: url,
          fileKey: key,
          fileType: input.fileType,
          fileSize: input.fileSize,
          category: input.category,
          accessLevel: input.accessLevel,
          uploadedByMemberId: member.id,
          uploadedByName: `${member.firstName} ${member.lastName}`,
        });
        return { success: true, url };
      }),

    // Alumni + students can list files
    list: alumniProcedure.query(async ({ ctx }) => {
      const member = ctx.member;
      const all = await db.getAllMemberFiles();
      // Alumni can see files with accessLevel = alumni or public
      // Students (active) can see all files they uploaded + alumni/public files
      return all.filter(f => {
        if (f.accessLevel === 'public') return true;
        if (f.accessLevel === 'alumni' && (member.status === 'alumni' || member.status === 'active')) return true;
        if (f.accessLevel === 'student' && member.status === 'active') return true;
        return false;
      });
    }),

    // Own files (student sees their own)
    myFiles: memberProcedure.query(async ({ ctx }) => {
      return await db.getMemberFilesByMember(ctx.member.id);
    }),

    // Admin can list all
    adminList: adminProcedure.query(async () => await db.getAllMemberFiles()),

    delete: memberProcedure
      .input(z.object({ id: z.number() }))
      .mutation(async ({ ctx, input }) => {
        const files = await db.getMemberFilesByMember(ctx.member.id);
        const file = files.find(f => f.id === input.id);
        if (!file && ctx.member.status !== 'admin') {
          throw new Error("Fichier introuvable ou accès refusé.");
        }
        return await db.deleteMemberFile(input.id);
      }),
  }),
});

export type AppRouter = typeof appRouter;
