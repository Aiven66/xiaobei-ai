import crypto from "crypto";
import { getConfig } from "./config";
import { supabaseAdmin, TABLES } from "./db";
import type { NewsItem } from "./types";
import type { NewsSource } from "@/data/site";

interface RefreshResult {
  ok: boolean;
  skipped: boolean;
  count: number;
  sources: { id: string; name: string; ok: boolean; count: number; error?: string }[];
  updatedAt: string | null;
}

export async function getNews(limit = 60): Promise<{ items: NewsItem[]; updatedAt: string | null }> {
  const [{ data }, meta] = await Promise.all([
    supabaseAdmin
      .from(TABLES.news)
      .select("id,title,url,source,summary,published_at,lang")
      .order("published_at", { ascending: false })
      .limit(limit),
    getMeta(),
  ]);

  const items: NewsItem[] = (data ?? []).map((row: any) => ({
    id: row.id,
    title: row.title,
    url: row.url,
    source: row.source,
    summary: row.summary ?? undefined,
    publishedAt: row.published_at,
    lang: row.lang === "en" ? "en" : "zh",
  }));

  return { items, updatedAt: meta?.last_fetched_at ?? null };
}

async function getMeta() {
  try {
    const { data } = await supabaseAdmin
      .from(TABLES.newsMeta)
      .select("last_fetched_at, last_count")
      .eq("key", "news")
      .maybeSingle();
    return data;
  } catch {
    return null;
  }
}

export async function refreshNews(force = false): Promise<RefreshResult> {
  const config = await getConfig();
  const meta = await getMeta();
  const intervalMs = Math.max(5, config.newsIntervalMinutes) * 60 * 1000;
  const last = meta?.last_fetched_at ? new Date(meta.last_fetched_at).getTime() : 0;

  if (!force && last && Date.now() - last < intervalMs) {
    return {
      ok: true,
      skipped: true,
      count: meta?.last_count ?? 0,
      sources: [],
      updatedAt: meta?.last_fetched_at ?? null,
    };
  }

  const enabled = config.sources.filter((s) => s.enabled);
  const settled = await Promise.allSettled(enabled.map((s) => fetchSource(s)));

  const sources = enabled.map((s, i) => {
    const r = settled[i];
    if (r.status === "fulfilled") {
      return { id: s.id, name: s.name, ok: true, count: r.value.length };
    }
    return {
      id: s.id,
      name: s.name,
      ok: false,
      count: 0,
      error: r.reason instanceof Error ? r.reason.message : String(r.reason),
    };
  });

  const all = settled.flatMap((r) => (r.status === "fulfilled" ? r.value : []));
  const seen = new Set<string>();
  const rows = all
    .filter((item) => {
      if (!item.url || seen.has(item.url)) return false;
      seen.add(item.url);
      return true;
    })
    .slice(0, 120)
    .map((item) => ({
      id: crypto.createHash("sha1").update(item.url).digest("hex"),
      title: item.title.slice(0, 300),
      url: item.url,
      source: item.source,
      summary: item.summary?.slice(0, 500) ?? null,
      published_at: item.publishedAt,
      lang: item.lang ?? "zh",
      fetched_at: new Date().toISOString(),
    }));

  if (rows.length > 0) {
    const { error } = await supabaseAdmin
      .from(TABLES.news)
      .upsert(rows, { onConflict: "url", ignoreDuplicates: true });
    if (error) throw new Error(error.message);
  }

  const now = new Date().toISOString();
  await supabaseAdmin
    .from(TABLES.newsMeta)
    .upsert({ key: "news", last_fetched_at: now, last_count: rows.length });

  return { ok: true, skipped: false, count: rows.length, sources, updatedAt: now };
}

async function fetchSource(source: NewsSource): Promise<NewsItem[]> {
  if (source.type === "hn") return fetchHN(source);
  return fetchRSS(source);
}

async function fetchHN(source: NewsSource): Promise<NewsItem[]> {
  const res = await fetch(source.url, {
    headers: { "User-Agent": "xiaobei-ai/1.0" },
    signal: AbortSignal.timeout(15000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = (await res.json()) as { hits?: any[] };
  return (json.hits ?? [])
    .filter((h) => h?.title)
    .slice(0, 15)
    .map((h) => ({
      id: String(h.objectID),
      title: String(h.title),
      url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`,
      source: source.name,
      summary: h.story_text ? stripHtml(String(h.story_text)).slice(0, 200) : undefined,
      publishedAt: h.created_at ?? new Date().toISOString(),
      lang: "en" as const,
    }));
}

async function fetchRSS(source: NewsSource): Promise<NewsItem[]> {
  const res = await fetch(source.url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (compatible; XiaobeiAI/1.0)",
      Accept: "application/rss+xml, application/xml, text/xml, */*",
    },
    signal: AbortSignal.timeout(15000),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const xml = await res.text();
  const items = [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)].map((m) => m[0]);
  const entries = items.length > 0 ? items : [...xml.matchAll(/<entry[\s>][\s\S]*?<\/entry>/gi)].map((m) => m[0]);

  return entries
    .map((raw) => {
      const title = clean(pick(raw, "title"));
      const link = extractLink(raw);
      const date = clean(pick(raw, "pubDate") || pick(raw, "published") || pick(raw, "updated"));
      const desc = stripHtml(clean(pick(raw, "description") || pick(raw, "summary") || pick(raw, "content")));
      return {
        id: link,
        title,
        url: link,
        source: source.name,
        summary: desc.slice(0, 220) || undefined,
        publishedAt: date ? new Date(date).toISOString() : new Date().toISOString(),
        lang: "zh" as const,
      };
    })
    .filter((i) => i.title && i.url)
    .slice(0, 20);
}

function pick(xml: string, tag: string) {
  const m = xml.match(new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, "i"));
  return m ? m[1] : "";
}

function extractLink(xml: string) {
  const direct = pick(xml, "link");
  if (direct && !direct.includes("<")) return clean(direct);
  const href = xml.match(/<link[^>]*href="([^"]+)"/i);
  return href ? href[1] : "";
}

function clean(text: string) {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function stripHtml(text: string) {
  return text.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}
