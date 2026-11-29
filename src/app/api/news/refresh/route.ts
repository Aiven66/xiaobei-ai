import { NextResponse } from "next/server";
import { refreshNews } from "@/lib/news";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST() {
  try {
    const result = await refreshNews(false);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { ok: false, skipped: false, count: 0, sources: [], updatedAt: null, error: e instanceof Error ? e.message : "refresh failed" },
      { status: 500 },
    );
  }
}

export async function GET(req: Request) {
  const auth = req.headers.get("authorization");
  const secret = process.env.CRON_SECRET;
  if (secret && auth !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  try {
    const result = await refreshNews(false);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json(
      { ok: false, error: e instanceof Error ? e.message : "refresh failed" },
      { status: 500 },
    );
  }
}
