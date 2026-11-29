import { cookies } from "next/headers";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import { supabaseAdmin, TABLES } from "./db";

const SESSION_COOKIE = "xb_session";
const SESSION_DAYS = 30;

export function sha256(input: string) {
  return crypto.createHash("sha256").update(input).digest("hex");
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 10);
}

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash);
}

export interface SessionUser {
  id: string;
  email: string;
  displayName: string | null;
}

export async function createSession(userId: string) {
  const token = crypto.randomBytes(32).toString("hex");
  const expires = new Date(Date.now() + SESSION_DAYS * 24 * 3600 * 1000);
  const { error } = await supabaseAdmin.from(TABLES.sessions).insert({
    token_hash: sha256(token),
    user_id: userId,
    expires_at: expires.toISOString(),
  });
  if (error) throw new Error(error.message);

  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires,
  });
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const { data: session } = await supabaseAdmin
    .from(TABLES.sessions)
    .select("user_id, expires_at")
    .eq("token_hash", sha256(token))
    .maybeSingle();

  if (!session) return null;
  if (new Date(session.expires_at).getTime() < Date.now()) return null;

  const { data: user } = await supabaseAdmin
    .from(TABLES.users)
    .select("id, email, display_name")
    .eq("id", session.user_id)
    .maybeSingle();

  if (!user) return null;
  return { id: user.id, email: user.email, displayName: user.display_name ?? null };
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await supabaseAdmin.from(TABLES.sessions).delete().eq("token_hash", sha256(token));
  }
  jar.delete(SESSION_COOKIE);
}

export function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}
