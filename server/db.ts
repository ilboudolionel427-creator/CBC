import { eq, desc, gte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser, users, members, events, announcements, galleryItems,
  contactSubmissions, executiveBoard, partners, siteSettings,
  adminCredentials, memberFiles,
} from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) throw new Error("User openId is required for upsert");
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot upsert user: database not available"); return; }

  try {
    const values: InsertUser = { openId: user.openId };
    const updateSet: Record<string, unknown> = {};
    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];
    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };
    textFields.forEach(assignNullable);
    if (user.lastSignedIn !== undefined) { values.lastSignedIn = user.lastSignedIn; updateSet.lastSignedIn = user.lastSignedIn; }
    if (user.role !== undefined) { values.role = user.role; updateSet.role = user.role; }
    else if (user.openId === ENV.ownerOpenId || user.openId === "local_admin") { values.role = 'admin'; updateSet.role = 'admin'; }
    if (!values.lastSignedIn) values.lastSignedIn = new Date();
    if (Object.keys(updateSet).length === 0) updateSet.lastSignedIn = new Date();
    await db.insert(users).values(values).onDuplicateKeyUpdate({ set: updateSet });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) { console.warn("[Database] Cannot get user: database not available"); return undefined; }
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

// Members queries
export async function getAllMembers() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(members).orderBy(desc(members.joinDate));
}

export async function getMemberById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(members).where(eq(members.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function getMemberByEmail(email: string) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(members).where(eq(members.email, email)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createMember(data: typeof members.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const result = await db.insert(members).values(data);
  return result;
}

export async function updateMember(id: number, data: Partial<typeof members.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(members).set(data).where(eq(members.id, id));
}

// Events queries
export async function getUpcomingEvents(limit = 10) {
  const db = await getDb();
  if (!db) return [];
  const now = new Date();
  return await db.select().from(events).where(gte(events.startDate, now)).orderBy(events.startDate).limit(limit);
}

export async function getAllEvents() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(events).orderBy(desc(events.startDate));
}

export async function getEventById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(events).where(eq(events.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createEvent(data: typeof events.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(events).values(data);
}

export async function updateEvent(id: number, data: Partial<typeof events.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(events).set(data).where(eq(events.id, id));
}

export async function deleteEvent(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(events).where(eq(events.id, id));
}

// Announcements queries
export async function getLatestAnnouncements(limit = 10) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(announcements).where(eq(announcements.status, "published")).orderBy(desc(announcements.publishedAt)).limit(limit);
}

export async function getAllAnnouncements() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(announcements).orderBy(desc(announcements.publishedAt));
}

export async function getAnnouncementById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  const result = await db.select().from(announcements).where(eq(announcements.id, id)).limit(1);
  return result.length > 0 ? result[0] : undefined;
}

export async function createAnnouncement(data: typeof announcements.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(announcements).values(data);
}

export async function updateAnnouncement(id: number, data: Partial<typeof announcements.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(announcements).set(data).where(eq(announcements.id, id));
}

export async function deleteAnnouncement(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(announcements).where(eq(announcements.id, id));
}

// Gallery queries
export async function getGalleryByEventId(eventId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(galleryItems).where(eq(galleryItems.eventId, eventId)).orderBy(desc(galleryItems.uploadedAt));
}

export async function getAllGalleryItems() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(galleryItems).orderBy(desc(galleryItems.uploadedAt));
}

export async function createGalleryItem(data: typeof galleryItems.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(galleryItems).values(data);
}

export async function deleteGalleryItem(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(galleryItems).where(eq(galleryItems.id, id));
}

// Contact submissions
export async function createContactSubmission(data: typeof contactSubmissions.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(contactSubmissions).values(data);
}

export async function getContactSubmissions() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(contactSubmissions).orderBy(desc(contactSubmissions.createdAt));
}

// Executive board queries
export async function getActiveExecutiveBoard() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(executiveBoard).where(eq(executiveBoard.isActive, true)).orderBy(executiveBoard.position);
}

export async function getAllExecutiveBoard() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(executiveBoard).orderBy(desc(executiveBoard.startDate));
}

export async function createExecutiveBoardMember(data: typeof executiveBoard.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(executiveBoard).values(data);
}

export async function updateExecutiveBoardMember(id: number, data: Partial<typeof executiveBoard.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(executiveBoard).set(data).where(eq(executiveBoard.id, id));
}

export async function deleteExecutiveBoardMember(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(executiveBoard).where(eq(executiveBoard.id, id));
}

// Partners queries
export async function getActivePartners() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(partners).where(eq(partners.isActive, true)).orderBy(partners.category);
}

export async function getAllPartners() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(partners).orderBy(partners.category);
}

export async function createPartner(data: typeof partners.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(partners).values(data);
}

export async function updatePartner(id: number, data: Partial<typeof partners.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.update(partners).set(data).where(eq(partners.id, id));
}

export async function deletePartner(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(partners).where(eq(partners.id, id));
}

// Site settings queries
export async function getSiteSetting(key: string) {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(siteSettings).where(eq(siteSettings.key, key)).limit(1);
  return result.length > 0 ? result[0].value : null;
}

export async function getAllSiteSettings() {
  const db = await getDb();
  if (!db) return {};
  const results = await db.select().from(siteSettings);
  const settings: Record<string, string | null> = {};
  results.forEach(r => { settings[r.key] = r.value; });
  return settings;
}

export async function updateSiteSetting(key: string, value: string | null) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await db.select().from(siteSettings).where(eq(siteSettings.key, key)).limit(1);
  if (existing.length > 0) {
    await db.update(siteSettings).set({ value }).where(eq(siteSettings.key, key));
  } else {
    await db.insert(siteSettings).values({ key, value });
  }
  return { key, value };
}

// Admin credentials
export async function getAdminCredentials() {
  const db = await getDb();
  if (!db) return null;
  const result = await db.select().from(adminCredentials).limit(1);
  return result.length > 0 ? result[0] : null;
}

export async function upsertAdminCredentials(email: string, passwordHash: string) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  const existing = await db.select().from(adminCredentials).limit(1);
  if (existing.length > 0) {
    await db.update(adminCredentials).set({ email, passwordHash }).where(eq(adminCredentials.id, existing[0].id));
  } else {
    await db.insert(adminCredentials).values({ email, passwordHash });
  }
  return { email };
}

// Member files
export async function getAllMemberFiles() {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(memberFiles).orderBy(desc(memberFiles.createdAt));
}

export async function getMemberFilesByMember(memberId: number) {
  const db = await getDb();
  if (!db) return [];
  return await db.select().from(memberFiles).where(eq(memberFiles.uploadedByMemberId, memberId)).orderBy(desc(memberFiles.createdAt));
}

export async function createMemberFile(data: typeof memberFiles.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.insert(memberFiles).values(data);
}

export async function deleteMemberFile(id: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  return await db.delete(memberFiles).where(eq(memberFiles.id, id));
}
