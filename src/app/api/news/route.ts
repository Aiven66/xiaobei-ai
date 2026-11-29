import { NextResponse } from "next/server";
import { getNews } from "@/lib/news";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const url = new URL(req.url);
  const raw = Number(url.searchParams.get("limit") ?? 60);
  const limit = Math.min(120, Math.max(1, Number.isFinite(raw) ? raw : 60));
  const data = await getNews(limit);
  return NextResponse.json(data);
}
