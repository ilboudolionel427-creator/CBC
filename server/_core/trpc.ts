import { NOT_ADMIN_ERR_MSG, UNAUTHED_ERR_MSG } from '@shared/const';
import { initTRPC, TRPCError } from "@trpc/server";
import superjson from "superjson";
import type { TrpcContext } from "./context";

const t = initTRPC.context<TrpcContext>().create({
  transformer: superjson,
});

export const router = t.router;
export const publicProcedure = t.procedure;

// Admin procedures
const requireUser = t.middleware(async opts => {
  const { ctx, next } = opts;
  if (!ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }
  return next({ ctx: { ...ctx, user: ctx.user } });
});

export const protectedProcedure = t.procedure.use(requireUser);

export const adminProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;
    if (!ctx.user || ctx.user.role !== 'admin') {
      throw new TRPCError({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }
    return next({ ctx: { ...ctx, user: ctx.user } });
  }),
);

// Member procedures (any authenticated member)
export const memberProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;
    if (!ctx.member) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: "Veuillez vous connecter à votre espace membre." });
    }
    return next({ ctx: { ...ctx, member: ctx.member } });
  }),
);

// Student procedure (only active members can upload)
export const studentProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;
    if (!ctx.member) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: "Veuillez vous connecter à votre espace membre." });
    }
    if (ctx.member.status !== 'active') {
      throw new TRPCError({ code: "FORBIDDEN", message: "Cette action est réservée aux étudiants actifs." });
    }
    return next({ ctx: { ...ctx, member: ctx.member } });
  }),
);

// Alumni procedure (alumni AND active can access files)
export const alumniProcedure = t.procedure.use(
  t.middleware(async opts => {
    const { ctx, next } = opts;
    if (!ctx.member) {
      throw new TRPCError({ code: "UNAUTHORIZED", message: "Veuillez vous connecter à votre espace membre." });
    }
    if (ctx.member.status !== 'active' && ctx.member.status !== 'alumni') {
      throw new TRPCError({ code: "FORBIDDEN", message: "Cette section est réservée aux membres actifs et anciens membres." });
    }
    return next({ ctx: { ...ctx, member: ctx.member } });
  }),
);
