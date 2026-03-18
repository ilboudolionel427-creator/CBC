import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User, Member } from "../../drizzle/schema";
import { sdk } from "./sdk";
import { parse as parseCookieHeader } from "cookie";
import { jwtVerify } from "jose";
import { ENV } from "./env";
import { getMemberById } from "../db";

export const MEMBER_COOKIE = "member_session";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
  member: Member | null;
};

async function getMemberFromCookie(cookieHeader: string | undefined): Promise<Member | null> {
  if (!cookieHeader) return null;
  const cookies = parseCookieHeader(cookieHeader);
  const token = cookies[MEMBER_COOKIE];
  if (!token) return null;

  try {
    const secret = new TextEncoder().encode(ENV.memberJwtSecret);
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    const memberId = payload.memberId as number | undefined;
    if (!memberId) return null;
    const member = await getMemberById(memberId);
    return member ?? null;
  } catch {
    return null;
  }
}

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;
  let member: Member | null = null;

  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch {
    user = null;
  }

  try {
    member = await getMemberFromCookie(opts.req.headers.cookie);
  } catch {
    member = null;
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
    member,
  };
}
