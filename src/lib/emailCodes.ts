import { supabaseAdmin, TABLES } from "@/lib/db";

export const CODE_TTL_MIN = 10;
export const RESEND_SEC = 60;

const genCode = () => String(Math.floor(100000 + Math.random() * 900000));

export async function issueCode(email: string, purpose: "register" | "login") {
  const { data: last } = await supabaseAdmin
    .from(TABLES.emailCodes)
    .select("created_at")
    .eq("email", email)
    .eq("purpose", purpose)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (last?.created_at) {
    const wait = RESEND_SEC - (Date.now() - new Date(last.created_at).getTime()) / 1000;
    if (wait > 0) throw new Error(`请 ${Math.ceil(wait)} 秒后再获取验证码`);
  }

  const code = genCode();
  const expires_at = new Date(Date.now() + CODE_TTL_MIN * 60_000).toISOString();
  const { error } = await supabaseAdmin
    .from(TABLES.emailCodes)
    .insert({ email, code, purpose, expires_at });
  if (error) throw new Error(error.message);
  return code;
}

export async function consumeCode(email: string, purpose: "register" | "login", code: string) {
  const { data } = await supabaseAdmin
    .from(TABLES.emailCodes)
    .select("id, expires_at")
    .eq("email", email)
    .eq("purpose", purpose)
    .eq("code", code)
    .eq("consumed", false)
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  if (!data) return false;
  if (new Date(data.expires_at).getTime() < Date.now()) return false;

  const { error } = await supabaseAdmin
    .from(TABLES.emailCodes)
    .update({ consumed: true })
    .eq("id", data.id);
  return !error;
}
