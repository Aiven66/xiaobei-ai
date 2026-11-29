import { NextResponse } from "next/server";
import { checkAdminCredentials, createAdminSession } from "@/lib/admin-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}));
  const username = String(body.username ?? "").trim();
  const password = String(body.password ?? "");

  if (!checkAdminCredentials(username, password)) {
    return NextResponse.json({ error: "账号或密码错误" }, { status: 401 });
  }

  await createAdminSession(username);
  return NextResponse.json({ ok: true, user: { username } });
}
