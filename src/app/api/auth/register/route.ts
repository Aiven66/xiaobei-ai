import { NextResponse } from "next/server";
import { supabaseAdmin, TABLES } from "@/lib/db";
import { createSession, hashPassword, isValidEmail } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    const displayName = body.displayName ? String(body.displayName).trim().slice(0, 24) : null;

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "请输入有效邮箱" }, { status: 400 });
    }
    if (password.length < 8) {
      return NextResponse.json({ error: "密码至少 8 位" }, { status: 400 });
    }

    const { data: existing } = await supabaseAdmin
      .from(TABLES.users)
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (existing) {
      return NextResponse.json({ error: "该邮箱已注册，请直接登录" }, { status: 409 });
    }

    const passwordHash = await hashPassword(password);
    const { data, error } = await supabaseAdmin
      .from(TABLES.users)
      .insert({ email, password_hash: passwordHash, display_name: displayName })
      .select("id, email, display_name")
      .single();

    if (error || !data) {
      return NextResponse.json({ error: error?.message ?? "注册失败" }, { status: 500 });
    }

    await createSession(data.id);
    return NextResponse.json({
      user: { id: data.id, email: data.email, displayName: data.display_name ?? null },
    });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "注册失败" },
      { status: 500 },
    );
  }
}
