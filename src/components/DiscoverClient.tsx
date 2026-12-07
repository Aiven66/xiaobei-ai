"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bookmark, BookOpen, Rss, RefreshCw, Sparkles, X } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useFeed } from "@/components/useFeed";
import { useLearning } from "@/components/useLearning";
import { useProgress } from "@/components/useProgress";
import { discoverFeed, discoverStats } from "@/lib/discover";
import { INTEREST_OPTIONS } from "@/lib/recommend";

const PAGE = 8;

export function DiscoverClient() {
  const { pick } = useApp();
  const { done } = useProgress();
  const { favorites } = useLearning();
  const { interests, saved, hidden, seen, seed, ready, toggleInterest, setInterests, toggleSave, hide, recordView, shuffle } =
    useFeed();
  const [visible, setVisible] = useState(PAGE);
  const sentinel = useRef<HTMLDivElement>(null);
  const stats = useMemo(() => discoverStats(), []);

  const profile = useMemo(() => {
    const level = done.size < 6 ? 1 : done.size < 24 ? 2 : 3;
    return {
      interests,
      level: level as 1 | 2 | 3,
      seen,
      saved: [...saved, ...favorites],
      hidden,
      seed,
    };
  }, [interests, done, seen, saved, favorites, hidden, seed]);

  const items = useMemo(() => discoverFeed(profile, 120), [profile]);
  const shown = items.slice(0, visible);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setVisible((v) => Math.min(items.length, v + PAGE));
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [items.length]);

  return (
    <div className="container-x pb-24 pt-10 sm:pt-14">
      <div className="flex flex-col gap-6 border-b border-line/[0.1] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-accent">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {pick({ zh: "为你生成 · 越用越懂你", en: "Generated for you" })}
          </p>
          <h1 className="mt-4 text-[38px] leading-[1.06] tracking-[-0.02em] sm:text-[56px]">
            {pick({ zh: "今天，学点", en: "Learn something" })}
            <span className="text-accent">{pick({ zh: "新的。", en: "new today." })}</span>
          </h1>
          <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted/85">
            {pick({
              zh: `从 ${stats.total} 篇站内精读与全网聚合内容中实时排序：你的兴趣、收藏与阅读行为决定顺序，每次只推真正值得点开的。`,
              en: `Ranked in real time from ${stats.total} in-platform reads and aggregated sources. Your interests, saves and reading shape the order.`,
            })}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button onClick={shuffle} className="btn btn-ghost !px-4 !py-2 text-[12px]">
            <RefreshCw size={13} />
            {pick({ zh: "换一批", en: "Shuffle" })}
          </button>
          <Link href="/resources" className="btn btn-primary !px-4 !py-2 text-[12px]">
            {pick({ zh: "全部内容库", en: "Full library" })}
            <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_288px]">
        <div>
          {(interests.length === 0 || !ready) && (
            <section className="rounded-lg border border-accent/25 bg-accent/[0.05] p-5 sm:p-6">
              <p className="mono text-[9.5px] uppercase tracking-[0.2em] text-accent">
                {pick({ zh: "冷启动 · 30 秒", en: "Cold start · 30s" })}
              </p>
              <h2 className="mt-2 text-[22px] tracking-tight sm:text-[26px]">
                {pick({ zh: "先告诉我你想学什么", en: "Tell me what you want to learn" })}
              </h2>
              <p className="mt-1.5 text-[12px] text-muted/70">
                {pick({ zh: "选 3–5 个方向，下方信息流会立刻重排；之后每次收藏都会让它更准。", en: "Pick 3–5 directions. The feed re-ranks instantly and learns from every save." })}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {INTEREST_OPTIONS.map((tag) => {
                  const on = interests.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleInterest(tag)}
                      className={`rounded-full border px-3.5 py-1.5 text-[12px] transition-all ${
                        on
                          ? "border-accent bg-accent text-[#140c07]"
                          : "border-line/20 text-muted hover:border-accent/50 hover:text-ink"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
              <button
                onClick={() => setInterests(["学习", "Agent", "写作", "AI 编程"])}
                className="mono mt-4 text-[10px] uppercase tracking-[0.14em] text-accent/80 hover:text-accent"
              >
                {pick({ zh: "不知道？先用通识路线", en: "Not sure? Use the general route" })}
              </button>
            </section>
          )}

          <div className="mt-2">
            {shown.map((item, index) => {
              const isSaved = saved.includes(item.id) || favorites.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="group relative grid gap-4 border-b border-line/[0.08] py-7 first:border-t sm:grid-cols-[64px_minmax(0,1fr)] sm:gap-6"
                >
                  <div className="mono hidden text-[11px] tracking-[0.12em] text-accent/80 sm:block">
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  <div className="min-w-0">
                    <div className="mono flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-[0.13em] text-muted/45">
                      {item.kind === "resource" ? <Rss size={10} /> : <BookOpen size={10} />}
                      <span>{item.source}</span>
                      <span className="text-line/30">/</span>
                      <span>{item.format}</span>
                      <span className="text-line/30">/</span>
                      <span>{item.readMinutes} min</span>
                      <span className="ml-1 rounded-full border border-line/[0.14] px-1.5 py-0.5 text-[8px] tracking-[0.08em]">
                        {item.level === 1 ? pick({ zh: "入门", en: "Starter" }) : item.level === 2 ? pick({ zh: "进阶", en: "Mid" }) : pick({ zh: "深度", en: "Deep" })}
                      </span>
                    </div>

                    <Link
                      href={item.href}
                      onClick={() => recordView(item.id)}
                      className="mt-3 block text-balance font-display text-[23px] leading-[1.25] tracking-[-0.015em] text-ink transition-colors group-hover:text-accent sm:text-[29px]"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-2.5 line-clamp-2 max-w-3xl text-[13px] leading-relaxed text-muted/80">{item.desc}</p>

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full bg-accent/[0.08] px-2.5 py-1 text-[10px] text-accent/90">
                        <Sparkles size={10} />
                        {pick(item.reason)}
                      </span>
                      {item.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="rounded-full border border-line/[0.12] px-2.5 py-1 text-[10px] text-muted/70">
                          {tag}
                        </span>
                      ))}
                      <span className="ml-auto flex items-center gap-1">
                        <button
                          onClick={() => toggleSave(item.id)}
                          aria-label={pick({ zh: "收藏", en: "Save" })}
                          className={`grid h-8 w-8 place-items-center rounded-full border transition-colors ${
                            isSaved ? "border-accent/50 bg-accent/10 text-accent" : "border-line/[0.14] text-muted/55 hover:text-accent"
                          }`}
                        >
                          <Bookmark size={13} fill={isSaved ? "currentColor" : "none"} />
                        </button>
                        <button
                          onClick={() => hide(item.id)}
                          aria-label={pick({ zh: "不感兴趣", en: "Not interested" })}
                          className="grid h-8 w-8 place-items-center rounded-full border border-line/[0.14] text-muted/55 transition-colors hover:border-accent/40 hover:text-accent"
                        >
                          <X size={13} />
                        </button>
                        <Link
                          href={item.href}
                          onClick={() => recordView(item.id)}
                          aria-label={pick({ zh: "去读", en: "Read" })}
                          className="grid h-8 w-8 place-items-center rounded-full bg-accent text-[#140c07] transition-transform hover:translate-x-0.5"
                        >
                          <ArrowRight size={14} />
                        </Link>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div ref={sentinel} className="py-8 text-center">
            {visible < items.length ? (
              <button
                onClick={() => setVisible((v) => Math.min(items.length, v + PAGE))}
                className="mono text-[10px] uppercase tracking-[0.18em] text-muted/50 hover:text-accent"
              >
                {pick({ zh: "继续加载", en: "Load more" })} · {visible}/{items.length}
              </button>
            ) : (
              <p className="mono text-[10px] uppercase tracking-[0.18em] text-muted/35">
                {pick({ zh: "已翻到内容库尽头，换个兴趣再来", en: "End of the feed. Try another interest." })}
              </p>
            )}
          </div>
        </div>

        <aside className="space-y-6 lg:sticky lg:top-24 lg:h-fit">
          <section className="rounded-lg border border-line/[0.1] bg-panel/40 p-4">
            <p className="mono text-[9px] uppercase tracking-[0.2em] text-muted/50">
              {pick({ zh: "你的兴趣画像", en: "Your interest profile" })}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {interests.length === 0 && (
                <span className="text-[11px] text-muted/50">{pick({ zh: "尚未选择", en: "Not set yet" })}</span>
              )}
              {interests.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleInterest(tag)}
                  className="rounded-full bg-accent/10 px-2.5 py-1 text-[10.5px] text-accent/90 transition-colors hover:bg-accent/20"
                >
                  {tag} ×
                </button>
              ))}
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {INTEREST_OPTIONS.filter((t) => !interests.includes(t))
                .slice(0, 6)
                .map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleInterest(tag)}
                    className="rounded-full border border-line/[0.12] px-2.5 py-1 text-[10.5px] text-muted/60 hover:text-ink"
                  >
                    + {tag}
                  </button>
                ))}
            </div>
          </section>

          <section className="rounded-lg border border-line/[0.1] p-4">
            <p className="mono text-[9px] uppercase tracking-[0.2em] text-muted/50">
              {pick({ zh: "内容库", en: "The library" })}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {[
                { v: stats.total, l: pick({ zh: "篇内容", en: "pieces" }) },
                { v: stats.sources, l: pick({ zh: "个来源", en: "sources" }) },
                { v: stats.lessons, l: pick({ zh: "站内课程", en: "lessons" }) },
                { v: stats.resources, l: pick({ zh: "聚合长文", en: "articles" }) },
              ].map((s) => (
                <div key={s.l}>
                  <div className="font-display text-[24px] leading-none">{s.v}</div>
                  <div className="mono mt-1.5 text-[8.5px] uppercase tracking-[0.12em] text-muted/45">{s.l}</div>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-lg border border-line/[0.1] p-4">
            <p className="mono text-[9px] uppercase tracking-[0.2em] text-muted/50">
              {pick({ zh: "推荐怎么工作", en: "How it works" })}
            </p>
            <ul className="mt-3 space-y-2 text-[11px] leading-relaxed text-muted/70">
              <li>· {pick({ zh: "兴趣命中 + 收藏学习占 40%", en: "Interest + save learning · 40%" })}</li>
              <li>· {pick({ zh: "质量分与新鲜度占 30%", en: "Quality + freshness · 30%" })}</li>
              <li>· {pick({ zh: "难度匹配占 16%", en: "Level fit · 16%" })}</li>
              <li>· {pick({ zh: "探索位 14%，避免信息茧房", en: "Exploration · 14%" })}</li>
              <li>· {pick({ zh: "同标签/同来源自动降权", en: "Diversity de-weighting" })}</li>
            </ul>
            <Link href="/map" className="mono mt-4 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-accent">
              {pick({ zh: "去学习地图", en: "Open learning map" })}
              <ArrowRight size={11} />
            </Link>
          </section>

          <p className="mono text-[9px] leading-relaxed tracking-[0.08em] text-muted/30">
            {pick({ zh: "推荐结果完全在你的浏览器计算，不上传阅读记录。", en: "Ranking runs in your browser. Reading history never leaves your device." })}
          </p>
        </aside>
      </div>
    </div>
  );
}
