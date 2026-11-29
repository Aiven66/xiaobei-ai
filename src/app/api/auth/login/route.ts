import { NextResponse } from "next/server";
import { supabaseAdmin, TABLES } from "@/lib/db";
import { createSession, isValidEmail, verifyPassword } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!isValidEmail(email) || !password) {
      return NextResponse.json({ error: "邮箱或密码不正确" }, { status: 400 });
    }

    const { data: user } = await supabaseAdmin
      .from(TABLES.users)
      .select("id, email, display_name, password_hash")
      .eq("email", email)
      .maybeSingle();

    if (!user || !(await verifyPassword(password, user.password_hash))) {
      return NextResponse.json({ error: "邮箱或密码不正确" }, { status: 401 });
    }

    await createSession(user.id);
    return NextResponse.json({
      user: { id: user.id, email: user.email, displayName: user.display_name ?? null },
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "登录失败" },
      { status: 500 },
    );
  }
}
