import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { supabaseAdmin, TABLES } from "@/lib/db";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const { data } = await supabaseAdmin
    .from(TABLES.favorites)
    .select("item_id, kind, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return NextResponse.json({
    items: (data ?? []).map((r: { item_id: string }) => r.item_id),
    rows: data ?? [],
  });
}

export async function POST(req: Request) {
  const user = await getSessionUser();
  if (!user) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = await req.json().catch(() => ({}));
  const itemId = String(body.itemId ?? "").trim();
  const action = body.action === "remove" ? "remove" : "add";
  const kind = body.kind === "lesson" ? "lesson" : "resource";

  if (!itemId) return NextResponse.json({ error: "missing itemId" }, { status: 400 });

  if (action === "remove") {
    const { error } = await supabaseAdmin
      .from(TABLES.favorites)
      .delete()
      .eq("user_id", user.id)
      .eq("item_id", itemId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  } else {
    const { error } = await supabaseAdmin
      .from(TABLES.favorites)
      .upsert({ user_id: user.id, item_id: itemId, kind }, { onConflict: "user_id,item_id" });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
