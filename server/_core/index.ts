import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import { appRouter } from "../routers";
import { createContext, MEMBER_COOKIE } from "./context";
import { serveStatic, setupVite } from "./vite";
import { getSessionCookieOptions } from "./cookies";
import { ONE_YEAR_MS } from "@shared/const";
import * as db from "../db";
import { sdk } from "./sdk";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => { server.close(() => resolve(true)); });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) return port;
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // OAuth routes
  registerOAuthRoutes(app);

  // ── Local Admin Login ──────────────────────────────────────────────────────
  app.post("/api/admin/login", async (req, res) => {
    try {
      const { email, password } = req.body as { email?: string; password?: string };
      if (!email || !password) {
        res.status(400).json({ error: "Email et mot de passe requis." });
        return;
      }

      const bcrypt = await import("bcryptjs");
      const creds = await db.getAdminCredentials();
      if (!creds || creds.email !== email) {
        res.status(401).json({ error: "Identifiants invalides." });
        return;
      }
      const valid = await bcrypt.compare(password, creds.passwordHash);
      if (!valid) {
        res.status(401).json({ error: "Identifiants invalides." });
        return;
      }

      // Ensure admin user exists in users table
      await db.upsertUser({ openId: "local_admin", name: "Administrateur", email, role: "admin", loginMethod: "local", lastSignedIn: new Date() });

      const sessionToken = await sdk.createSessionToken("local_admin", { name: "Administrateur", expiresInMs: ONE_YEAR_MS });
      const cookieOptions = getSessionCookieOptions(req);
      const { COOKIE_NAME } = await import("@shared/const");
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      res.json({ success: true });
    } catch (err) {
      console.error("[Admin Login]", err);
      res.status(500).json({ error: "Erreur serveur." });
    }
  });

  // ── Member Login ───────────────────────────────────────────────────────────
  app.post("/api/member/login", async (req, res) => {
    try {
      const { email, password } = req.body as { email?: string; password?: string };
      if (!email || !password) {
        res.status(400).json({ error: "Email et mot de passe requis." });
        return;
      }

      const bcrypt = await import("bcryptjs");
      const member = await db.getMemberByEmail(email);
      if (!member || !member.passwordHash) {
        res.status(401).json({ error: "Email ou mot de passe incorrect." });
        return;
      }
      const valid = await bcrypt.compare(password, member.passwordHash);
      if (!valid) {
        res.status(401).json({ error: "Email ou mot de passe incorrect." });
        return;
      }
      if (member.status === "inactive") {
        res.status(403).json({ error: "Votre compte est désactivé. Contactez l'administrateur." });
        return;
      }

      const { SignJWT } = await import("jose");
      const { ENV } = await import("./env");
      const secret = new TextEncoder().encode(ENV.memberJwtSecret);
      const token = await new SignJWT({ memberId: member.id, email: member.email, status: member.status })
        .setProtectedHeader({ alg: "HS256", typ: "JWT" })
        .setExpirationTime(Math.floor((Date.now() + ONE_YEAR_MS) / 1000))
        .sign(secret);

      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(MEMBER_COOKIE, token, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      res.json({ success: true, member: { id: member.id, firstName: member.firstName, lastName: member.lastName, email: member.email, status: member.status } });
    } catch (err) {
      console.error("[Member Login]", err);
      res.status(500).json({ error: "Erreur serveur." });
    }
  });

  // Member logout
  app.post("/api/member/logout", (req, res) => {
    const cookieOptions = getSessionCookieOptions(req);
    res.clearCookie(MEMBER_COOKIE, { ...cookieOptions, maxAge: -1 });
    res.json({ success: true });
  });

  // tRPC API
  app.use("/api/trpc", createExpressMiddleware({ router: appRouter, createContext }));

  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);
  if (port !== preferredPort) console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  server.listen(port, () => { console.log(`Server running on http://localhost:${port}/`); });
}

startServer().catch(console.error);
