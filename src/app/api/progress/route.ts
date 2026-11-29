import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { supabaseAdmin, TABLES } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { data } = await supabaseAdmin
    .from(TABLES.progress)
    .select("lesson_slug")
    .eq("user_id", user.id);

  return NextResponse.json({ items: (data ?? []).map((r: { lesson_slug: string }) => r.lesson_slug) });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const slug = String(body.slug ?? "").trim();
  const done = Boolean(body.done);
  if (!slug) return NextResponse.json({ error: "missing slug" }, { status: 400 });

  if (done) {
    const { error } = await supabaseAdmin.from(TABLES.progress).upsert(
      { user_id: user.id, lesson_slug: slug, completed_at: new Date().toISOString() },
      { onConflict: "user_id,lesson_slug" },
    );
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else {
    const { error } = await supabaseAdmin
      .from(TABLES.progress)
      .delete()
      .eq("user_id", user.id)
      .eq("lesson_slug", slug);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
