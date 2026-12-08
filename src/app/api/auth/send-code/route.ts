import { NextResponse } from "next/server";
import { isValidEmail } from "@/lib/auth";
import { issueCode } from "@/lib/emailCodes";
import { codeEmailHtml, mailerReady, sendMail } from "@/lib/mailer";
import { supabaseAdmin, TABLES } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const email = String(body.email ?? "").trim().toLowerCase();
    const purpose = body.purpose === "login" ? "login" : "register";

    if (!isValidEmail(email)) {
      return NextResponse.json({ error: "请输入有效邮箱" }, { status: 400 });
    }
    if (!mailerReady) {
      return NextResponse.json({ error: "邮件服务未配置" }, { status: 500 });
    }

    const { data: user } = await supabaseAdmin
      .from(TABLES.users)
      .select("id")
      .eq("email", email)
      .maybeSingle();

    if (purpose === "register" && user) {
      return NextResponse.json({ error: "该邮箱已注册，请直接登录" }, { status: 409 });
    }
    if (purpose === "login" && !user) {
      return NextResponse.json({ error: "该邮箱尚未注册，请先注册" }, { status: 404 });
    }

    const code = await issueCode(email, purpose);
    await sendMail({
      to: email,
      subject: `【小北学AI】${purpose === "login" ? "登录" : "注册"}验证码：${code}`,
      html: codeEmailHtml(code, purpose),
    });

    return NextResponse.json({ ok: true, resendIn: 60, ttlMinutes: 10 });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "验证码发送失败" },
      { status: 429 },
    );
  }
}
