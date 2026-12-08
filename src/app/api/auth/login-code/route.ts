import { NextResponse } from "next/server";
import { supabaseAdmin, TABLES } from "@/lib/db";
import { createSession, isValidEmail } from "@/lib/auth";
import { consumeCode } from "@/lib/emailCodes";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email ?? "").trim().toLowerCase();
    const code = String(body.code ?? "").trim();

    if (!isValidEmail(email) || !code) {
      return NextResponse.json({ error: "请输入邮箱和验证码" }, { status: 400 });
    }

    const ok = await consumeCode(email, "login", code);
    if (!ok) {
      return NextResponse.json({ error: "验证码错误或已过期" }, { status: 400 });
    }

    const { data: user } = await supabaseAdmin
      .from(TABLES.users)
      .select("id, email, display_name")
      .eq("email", email)
      .maybeSingle();

    if (!user) {
      return NextResponse.json({ error: "该邮箱尚未注册，请先注册" }, { status: 404 });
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
