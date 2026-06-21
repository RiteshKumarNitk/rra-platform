import { SignJWT, jwtVerify, type JWTPayload } from "jose";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { RBAC_PERMISSIONS } from "@/lib/constants";
import type { AuthUser } from "@/lib/types";

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "fallback-secret-change-in-production"
);

const SESSION_COOKIE = "rra_session";

/**
 * Hash a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

/**
 * Compare a password with a hash
 */
export async function comparePassword(
  password: string,
  hash: string
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Create a JWT token for a user
 */
export async function createToken(user: AuthUser): Promise<string> {
  const expiresIn = process.env.JWT_EXPIRES_IN || "7d";
  const exp = new Date();

  if (expiresIn.endsWith("d")) {
    exp.setDate(exp.getDate() + parseInt(expiresIn));
  } else if (expiresIn.endsWith("h")) {
    exp.setHours(exp.getHours() + parseInt(expiresIn));
  } else {
    exp.setDate(exp.getDate() + 7);
  }

  const payload = { sub: user.id, role: user.role, id: user.id, email: user.email, isActive: user.isActive, profileId: user.profileId, profileType: user.profileType };

  return new SignJWT(payload as unknown as JWTPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(exp)
    .sign(JWT_SECRET);
}

/**
 * Verify a JWT token and return the payload
 */
export async function verifyToken(
  token: string
): Promise<AuthUser | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as AuthUser;
  } catch {
    return null;
  }
}

/**
 * Get the current authenticated user from the session cookie
 */
export async function getCurrentUser(): Promise<AuthUser | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;

  if (!token) return null;

  return verifyToken(token);
}

/**
 * Create a session (set cookie with JWT)
 */
export async function createSession(user: AuthUser): Promise<string> {
  const token = await createToken(user);
  const cookieStore = await cookies();

  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60, // 7 days
    path: "/",
  });

  return token;
}

/**
 * Destroy the current session
 */
export async function destroySession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

/**
 * Check if user has a specific permission based on RBAC
 */
export function hasPermission(
  user: AuthUser,
  permission: string
): boolean {
  const perms: readonly string[] = RBAC_PERMISSIONS[user.role as keyof typeof RBAC_PERMISSIONS] ?? [];

  if (perms.includes("all")) return true;
  return perms.includes(permission);
}

/**
 * Generate a random password
 */
export function generatePassword(length: number = 12): string {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return password;
}
