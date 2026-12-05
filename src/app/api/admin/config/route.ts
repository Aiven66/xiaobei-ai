import { NextResponse } from "next/server";
import { getAdmin } from "@/lib/admin-auth";
import { getConfig, saveConfig } from "@/lib/config";
import { supabaseAdmin, TABLES } from "@/lib/db";
import { defaultConfig, type NewsSource, type ResourceSource, type SiteConfig } from "@/data/site";
import { courseStats } from "@/data/course";
import { creators } from "@/data/creators";
import { resourceStats } from "@/data/resources";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

async function stats() {
  const [users, news, progress] = await Promise.all([
    supabaseAdmin.from(TABLES.users).select("*", { count: "exact", head: true }),
    supabaseAdmin.from(TABLES.news).select("*", { count: "exact", head: true }),
    supabaseAdmin.from(TABLES.progress).select("*", { count: "exact", head: true }),
  ]);

  return {
    users: users.count ?? 0,
    news: news.count ?? 0,
    progress: progress.count ?? 0,
    lessons: courseStats.lessons,
    creators: creators.length,
    resources: resourceStats.total,
    resourceSources: resourceStats.sources,
  };
}

export async function GET() {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const [config, s] = await Promise.all([getConfig(), stats()]);
  return NextResponse.json({ config, stats: s, admin: { username: admin.u } });
}

function pickText(value: unknown): { zh: string; en: string } | undefined {
  if (!value || typeof value !== "object") return undefined;
  const v = value as { zh?: unknown; en?: unknown };
  if (typeof v.zh !== "string" && typeof v.en !== "string") return undefined;
  return {
    zh: typeof v.zh === "string" ? v.zh.slice(0, 200) : "",
    en: typeof v.en === "string" ? v.en.slice(0, 200) : "",
  };
}

function normalizeSources(value: unknown): NewsSource[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const clean = value
    .filter((s) => s && typeof s === "object")
    .map((s, i) => {
      const row = s as Record<string, unknown>;
      return {
        id: typeof row.id === "string" && row.id ? row.id : `source-${i + 1}`,
        name: typeof row.name === "string" ? row.name.slice(0, 60) : "Source",
        type: row.type === "hn" ? ("hn" as const) : ("rss" as const),
        url: typeof row.url === "string" ? row.url.trim().slice(0, 500) : "",
        enabled: row.enabled !== false,
      };
    })
    .filter((s) => s.url.startsWith("http"));
  return clean.length > 0 ? clean : defaultConfig.sources;
}

function normalizeResourceSources(value: unknown): ResourceSource[] | undefined {
  if (!Array.isArray(value)) return undefined;
  const clean = value
    .filter((s) => s && typeof s === "object")
    .map((s, i) => {
      const row = s as Record<string, unknown>;
      const type = row.type === "feishu" || row.type === "x" || row.type === "web" ? row.type : "rss";
      return {
        id: typeof row.id === "string" && row.id ? row.id.slice(0, 60) : `resource-${i + 1}`,
        name: typeof row.name === "string" ? row.name.slice(0, 60) : "Source",
        type: type as ResourceSource["type"],
        url: typeof row.url === "string" ? row.url.trim().slice(0, 500) : "",
        enabled: row.enabled !== false,
        limit: Math.min(200, Math.max(1, Number(row.limit) || 10)),
      };
    })
    .filter((s) => s.url.startsWith("http"));
  return clean.length > 0 ? clean : undefined;
}

export async function POST(req: Request) {
  const admin = await getAdmin();
  if (!admin) return NextResponse.json({ error: "unauthorized" }, { status: 401 });

  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const patch: Partial<SiteConfig> = {};

  const siteName = pickText(body.siteName);
  if (siteName) patch.siteName = siteName;

  const tagline = pickText(body.tagline);
  if (tagline) patch.tagline = tagline;

  if (body.announcement && typeof body.announcement === "object") {
    const a = body.announcement as Record<string, unknown>;
    const text = pickText(a.text);
    patch.announcement = {
      enabled: a.enabled !== false,
      text: text ?? defaultConfig.announcement.text,
    };
  }

  if (typeof body.newsIntervalMinutes === "number") {
    patch.newsIntervalMinutes = Math.min(1440, Math.max(5, Math.round(body.newsIntervalMinutes)));
  }
  if (typeof body.newsAutoRefresh === "boolean") patch.newsAutoRefresh = body.newsAutoRefresh;
  if (typeof body.showNews === "boolean") patch.showNews = body.showNews;
  if (typeof body.showLeaderboard === "boolean") patch.showLeaderboard = body.showLeaderboard;

  if (Array.isArray(body.featuredLessonSlugs)) {
    patch.featuredLessonSlugs = (body.featuredLessonSlugs as unknown[])
      .filter((s): s is string => typeof s === "string")
      .slice(0, 8);
  }

  const sources = normalizeSources(body.sources);
  if (sources) patch.sources = sources;

  const resourceSources = normalizeResourceSources(body.resourceSources);
  if (resourceSources) patch.resourceSources = resourceSources;

  try {
    const config = await saveConfig(patch);
    return NextResponse.json({ config, stats: await stats() });
  } catch (e) {
    return NextResponse.json(
      { error: e instanceof Error ? e.message : "save failed" },
      { status: 500 },
    );
  }
}
