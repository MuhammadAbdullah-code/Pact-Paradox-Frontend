import { cookies, headers } from "next/headers";
import { SignJWT, jwtVerify } from "jose";

const ADMIN_SESSION_COOKIE = "pp_admin_session";
const SESSION_DURATION_SECONDS = 8 * 60 * 60; // 8 hours

export type AdminSession = {
  username: string;
  email: string;
  exp: number;
};

// Admin credentials from env
const ADMIN_USERNAME = process.env.ADMIN_USERNAME ?? "admin";
const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "admin@pactparadox.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "admin1234";
const JWT_SECRET = process.env.JWT_SECRET ?? "your-secret-key-change-in-production";

const secret = new TextEncoder().encode(JWT_SECRET);

// Create JWT token
async function createJWT(username: string, email: string): Promise<string> {
  return new SignJWT({ username, email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${SESSION_DURATION_SECONDS}s`)
    .sign(secret);
}

// Verify JWT token
async function verifyJWT(token: string): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, secret);
    return {
      username: payload.username as string,
      email: payload.email as string,
      exp: payload.exp as number,
    };
  } catch {
    return null;
  }
}

// Get session from cookie or Authorization header
export async function getAdminSession(): Promise<AdminSession | null> {
  // Try cookie first
  const jar = await cookies();
  const cookieToken = jar.get(ADMIN_SESSION_COOKIE)?.value;
  if (cookieToken) {
    const session = await verifyJWT(cookieToken);
    if (session) return session;
  }

  // Try Authorization header (Bearer token)
  const headersList = await headers();
  const authHeader = headersList.get("authorization");
  if (authHeader?.startsWith("Bearer ")) {
    const bearerToken = authHeader.substring(7);
    const session = await verifyJWT(bearerToken);
    if (session) return session;
  }

  return null;
}

// Create admin session (login)
export async function createAdminSession(
  username: string,
  password: string,
): Promise<{ ok: true; token: string; username: string } | { ok: false; error: string }> {
  // Support both username and email login
  const isValid =
    (username === ADMIN_USERNAME || username === ADMIN_EMAIL) &&
    password === ADMIN_PASSWORD;

  if (!isValid) {
    return { ok: false, error: "Invalid username or password." };
  }

  const token = await createJWT(ADMIN_USERNAME, ADMIN_EMAIL);
  return { ok: true, token, username: ADMIN_USERNAME };
}

export const SESSION_COOKIE_NAME = ADMIN_SESSION_COOKIE;
export const SESSION_COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_DURATION_SECONDS,
};
