"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowUpRight, RefreshCw, Rss, Sparkles } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Reveal } from "@/components/Reveal";
import type { NewsItem } from "@/lib/types";
import { formatDate, timeAgo } from "@/lib/format";

export default function NewsPage() {
  const { t, pick, lang } = useApp();
  const [items, setItems] = useState<NewsItem[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [source, setSource] = useState<string>("all");

  const load = useCallback(async () => {
    try {
      const r = await fetch("/api/news?limit=80", { cache: "no-store" });
      const d = r.ok ? await r.json() : null;
      setItems(d?.items ?? []);
      setUpdatedAt(d?.updatedAt ?? null);
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, []);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await fetch("/api/news/refresh", { method: "POST" });
      await load();
    } catch {
      /* ignore */
    } finally {
      setRefreshing(false);
    }
  }, [load]);

  useEffect(() => {
    void load();
  }, [load]);

  useEffect(() => {
    if (!loading && items.length === 0 && !refreshing) {
      void refresh();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [loading]);

  const sources = Array.from(new Set(items.map((i) => i.source)));
  const list = source === "all" ? items : items.filter((i) => i.source === source);

  return (
    <>
      <section className="relative overflow-hidden border-b border-line/[0.06]">
        <div className="aurora !h-[70%] !opacity-30">
          <span className="b" />
          <span className="c" />
        </div>
        <div className="container-x relative py-14 sm:py-20">
          <Reveal>
            <p className="eyebrow">
              <span className="inline-block h-1 w-1 rounded-full bg-accent" />
              {t("nav.news")}
            </p>
            <h1 className="mt-4 text-[30px] font-semibold tracking-tight sm:text-[44px]">{t("news.title")}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">{t("news.desc")}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={() => void refresh()}
                disabled={refreshing}
                className="btn btn-primary !px-4 !py-2 text-xs disabled:opacity-60"
              >
                <RefreshCw size={13} className={refreshing ? "animate-spin" : ""} />
                {refreshing ? t("news.refreshing") : t("news.refresh")}
              </button>
              {updatedAt && (
                <span className="text-[11px] text-muted/60">
                  {t("news.updated")} · {formatDate(updatedAt, lang)}
                </span>
              )}
              <div className="ml-auto flex flex-wrap gap-1.5">
                <button
                  onClick={() => setSource("all")}
                  className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
                    source === "all"
                      ? "border-accent/35 bg-accent/10 text-ink"
                      : "border-line/[0.08] text-muted hover:text-ink"
                  }`}
                >
                  {lang === "zh" ? "全部" : "All"}
                </button>
                {sources.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSource(s)}
                    className={`rounded-full border px-3 py-1 text-[11px] transition-colors ${
                      source === s
                        ? "border-accent/35 bg-accent/10 text-ink"
                        : "border-line/[0.08] text-muted hover:text-ink"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-x py-10 sm:py-14">
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-24 text-sm text-muted">
            <RefreshCw size={15} className="animate-spin" />
            {t("common.loading")}
          </div>
        ) : list.length === 0 ? (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-line/[0.08] bg-panel/40 px-6 py-20 text-center">
            <Rss size={22} className="text-muted/50" />
            <p className="text-sm text-muted">{t("news.empty")}</p>
            <button onClick={() => void refresh()} className="btn btn-ghost text-xs">
              <RefreshCw size={13} />
              {t("news.refresh")}
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {list.map((n, i) => (
              <Reveal key={n.id} delay={Math.min(i, 8) * 30}>
                <a
                  href={n.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-4 rounded-2xl border border-line/[0.08] bg-panel/45 px-4 py-4 transition-all hover:border-accent/25 hover:bg-panel/70 sm:px-5"
                >
                  <div className="hidden w-24 shrink-0 pt-0.5 sm:block">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-muted/70">
                      <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent/70" />
                      {n.source}
                    </span>
                    <p className="mt-1.5 text-[10.5px] text-muted/45">{timeAgo(n.publishedAt, lang)}</p>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-[14.5px] font-medium leading-snug tracking-tight text-ink/90 transition-colors group-hover:text-accent">
                      {n.title}
                    </h2>
                    {n.summary && (
                      <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted/70">{n.summary}</p>
                    )}
                    <div className="mt-2 flex items-center gap-2 text-[10.5px] text-muted/45 sm:hidden">
                      <span>{n.source}</span>
                      <span>·</span>
                      <span>{timeAgo(n.publishedAt, lang)}</span>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="mt-1 shrink-0 text-muted/30 transition-all group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </a>
              </Reveal>
            ))}
          </div>
        )}

        <div className="mt-10 flex items-center justify-center gap-2 text-[11px] text-muted/45">
          <Sparkles size={12} />
          {pick({
            zh: "热点由多源自动聚合，仅供学习参考",
            en: "Aggregated from multiple sources for learning reference",
          })}
        </div>
      </div>
    </>
  );
}
