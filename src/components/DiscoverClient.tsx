"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Clock,
  Film,
  LayoutGrid,
  Play,
  RefreshCw,
  Sparkles,
  X,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { useFeed } from "@/components/useFeed";
import { useLearning } from "@/components/useLearning";
import { useProgress } from "@/components/useProgress";
import { discoverFeed, discoverStats } from "@/lib/discover";
import { INTEREST_OPTIONS, type FeedItem } from "@/lib/recommend";

const PAGE = 10;

type Mode = "all" | "article" | "video";
type Channel = "all" | "x" | "bili" | "yt" | "zhihu" | "wechat" | "blog" | "lesson";

const isVideo = (format: string, id: string) => format === "视频" || id.startsWith("bili-");
const channelOf = (i: FeedItem): Channel =>
  i.id.startsWith("x-")
    ? "x"
    : i.id.startsWith("bili-")
      ? "bili"
      : i.id.startsWith("yt-")
        ? "yt"
        : i.id.startsWith("zh-")
          ? "zhihu"
          : i.id.startsWith("wx-")
            ? "wechat"
            : i.kind === "lesson"
              ? "lesson"
              : "blog";

export function DiscoverClient() {
  const { pick } = useApp();
  const { done } = useProgress();
  const { favorites } = useLearning();
  const { interests, saved, hidden, seen, seed, ready, toggleInterest, setInterests, toggleSave, hide, recordView, shuffle } =
    useFeed();
  const [mode, setMode] = useState<Mode>("all");
  const [channel, setChannel] = useState<Channel>("all");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [visible, setVisible] = useState(PAGE);
  const [showPicker, setShowPicker] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const stats = useMemo(() => discoverStats(), []);

  const toggleTag = (tag: string) =>
    setActiveTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));

  // 延迟记录已读，避免点击瞬间触发重排造成页面跳变
  const scheduleView = (id: string) => setTimeout(() => recordView(id), 700);

  const profile = useMemo(() => {
    const level = done.size < 6 ? 1 : done.size < 24 ? 2 : 3;
    return {
      interests: [...new Set([...interests, ...activeTags])],
      level: level as 1 | 2 | 3,
      seen,
      saved: [...saved, ...favorites],
      hidden,
      seed,
    };
  }, [interests, activeTags, done, seen, saved, favorites, hidden, seed]);

  const items = useMemo(() => discoverFeed(profile, 800), [profile]);

  const counts = useMemo(
    () => ({ video: items.filter((i) => isVideo(i.format, i.id)).length, article: items.filter((i) => !isVideo(i.format, i.id)).length }),
    [items],
  );

  const tagPool = useMemo(() => {
    const freq = new Map<string, number>();
    items.forEach((i) => i.tags.forEach((t) => freq.set(t, (freq.get(t) ?? 0) + 1)));
    return [...freq.entries()]
      .filter(([t]) => !["视频", "长文", "文章", "报告"].includes(t))
      .sort((a, b) => b[1] - a[1])
      .slice(0, 14)
      .map(([t]) => t);
  }, [items]);

  const filtered = useMemo(() => {
    const byMode = items.filter((i) => (mode === "all" ? true : mode === "video" ? isVideo(i.format, i.id) : !isVideo(i.format, i.id)));
    const byChannel = channel === "all" ? byMode : byMode.filter((i) => channelOf(i) === channel);
    if (!activeTags.length) return byChannel;
    return byChannel.filter((i) => i.tags.some((t) => activeTags.includes(t)));
  }, [items, mode, channel, activeTags]);

  const shown = filtered.slice(0, visible);

  useEffect(() => setVisible(PAGE), [mode, channel, activeTags.join(",")]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setVisible((v) => Math.min(filtered.length, v + PAGE));
      },
      { rootMargin: "700px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [filtered.length]);

  const modes: { id: Mode; label: string; count: number; icon: typeof LayoutGrid }[] = [
    { id: "all", label: pick({ zh: "全部", en: "All" }), count: items.length, icon: LayoutGrid },
    { id: "article", label: pick({ zh: "图文", en: "Articles" }), count: counts.article, icon: BookOpen },
    { id: "video", label: pick({ zh: "视频", en: "Videos" }), count: counts.video, icon: Film },
  ];

  const channels: { id: Channel; label: string }[] = [
    { id: "all", label: pick({ zh: "全部渠道", en: "All sources" }) },
    { id: "x", label: pick({ zh: "X 长文", en: "X threads" }) },
    { id: "bili", label: "B 站" },
    { id: "yt", label: "YouTube" },
    { id: "zhihu", label: pick({ zh: "知乎", en: "Zhihu" }) },
    { id: "wechat", label: pick({ zh: "公众号", en: "WeChat" }) },
    { id: "blog", label: pick({ zh: "博客", en: "Blogs" }) },
    { id: "lesson", label: pick({ zh: "站内课", en: "Courses" }) },
  ];

  return (
    <div className="pb-24">
      <div className="container-x pt-9 sm:pt-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-accent">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              {pick({ zh: "聚合分发 · 越用越懂你", en: "Aggregated feed · learns from you" })}
            </p>
            <h1 className="mt-3 text-[34px] leading-[1.05] tracking-[-0.02em] sm:text-[50px]">
              {pick({ zh: "为你挑好，", en: "Curated for you," })}
              <span className="text-accent">{pick({ zh: "图文与视频。", en: "read and watch." })}</span>
            </h1>
            <p className="mt-3 max-w-xl text-[13px] leading-relaxed text-muted/80">
              {pick({
                zh: `聚合 ${stats.total} 条 AI 学习内容（${counts.video} 条视频 / ${counts.article} 篇图文，来自 ${stats.sources} 个来源），按你的兴趣与阅读行为实时排序。`,
                en: `${stats.total} pieces of AI learning content — ${counts.video} videos and ${counts.article} reads from ${stats.sources} sources, ranked by your interests and reading.`,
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
      </div>

      <div className="sticky top-16 z-30 mt-6 border-y border-line/[0.08] bg-canvas/85 backdrop-blur-xl">
        <div className="container-x flex flex-col gap-3 py-3 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-line/[0.12] p-0.5">
              {modes.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setMode(m.id)}
                  className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-[11.5px] transition-colors ${
                    mode === m.id ? "bg-accent text-[#140c07]" : "text-muted/70 hover:text-ink"
                  }`}
                >
                  <m.icon size={12} />
                  {m.label}
                  <span className={`mono text-[9px] ${mode === m.id ? "text-[#140c07]/60" : "text-muted/35"}`}>{m.count}</span>
                </button>
              ))}
            </div>
            <span className="mono hidden text-[9px] uppercase tracking-[0.14em] text-muted/35 sm:inline">
              {pick({ zh: "按内容形态筛选", en: "Filter by format" })}
            </span>
            <div className="flex items-center gap-0.5 rounded-full border border-line/[0.08] p-0.5">
              {channels.map((c) => {
                const on = channel === c.id;
                const n = c.id === "all" ? items.length : items.filter((i) => channelOf(i) === c.id).length;
                if (c.id !== "all" && n === 0) return null;
                return (
                  <button
                    key={c.id}
                    onClick={() => setChannel(c.id)}
                    className={`shrink-0 whitespace-nowrap rounded-full px-2 py-1 text-[10px] transition-colors ${
                      on ? "bg-ink/10 text-ink" : "text-muted/50 hover:text-ink"
                    }`}
                  >
                    {c.label}
                    <span className="mono ml-1 text-[8px] opacity-50">{n}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
            <button
              onClick={() => setActiveTags([])}
              className={`shrink-0 rounded-full border px-2.5 py-1 text-[10.5px] transition-colors ${
                activeTags.length === 0 ? "border-accent/50 bg-accent/10 text-accent" : "border-line/[0.12] text-muted/60 hover:text-ink"
              }`}
            >
              {pick({ zh: "全部标签", en: "All tags" })}
            </button>
            {tagPool.map((tag) => {
              const on = activeTags.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[10.5px] transition-colors ${
                    on ? "border-accent bg-accent text-[#140c07]" : "border-line/[0.12] text-muted/60 hover:border-accent/40 hover:text-ink"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            {!interests.length && !ready && (
              <button onClick={() => setShowPicker(true)} className="mono shrink-0 text-[10px] text-accent">
                {pick({ zh: "选兴趣 →", en: "Pick interests →" })}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container-x mt-7">
        <div>
          {showPicker && (
            <div className="mb-5 rounded-lg border border-accent/25 bg-accent/[0.05] p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="mono text-[9px] uppercase tracking-[0.18em] text-accent">{pick({ zh: "兴趣画像", en: "Interests" })}</p>
                  <p className="mt-1 text-[11.5px] text-muted/70">{pick({ zh: "选 3–5 个方向，信息流立刻重排。", en: "Pick 3–5 topics to re-rank the feed." })}</p>
                </div>
                <button onClick={() => setShowPicker(false)} className="text-muted/50 hover:text-ink"><X size={14} /></button>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {INTEREST_OPTIONS.map((tag) => {
                  const on = interests.includes(tag);
                  return (
                    <button
                      key={tag}
                      onClick={() => toggleInterest(tag)}
                      className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                        on ? "border-accent bg-accent text-[#140c07]" : "border-line/[0.14] text-muted hover:text-ink"
                      }`}
                    >
                      {tag}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {shown.length === 0 ? (
            <div className="rounded-lg border border-line/[0.1] py-20 text-center">
              <p className="text-[14px] text-muted/70">{pick({ zh: "这个组合下暂时没有内容", en: "Nothing matched this combination" })}</p>
              <button
                onClick={() => { setActiveTags([]); setMode("all"); }}
                className="mono mt-3 text-[10px] uppercase tracking-[0.14em] text-accent"
              >
                {pick({ zh: "清除筛选", en: "Clear filters" })}
              </button>
            </div>
          ) : (
            <div className="columns-1 gap-4 sm:columns-2 xl:columns-3">
              {shown.map((item, index) => {
                const video = isVideo(item.format, item.id);
                const isSaved = saved.includes(item.id) || favorites.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className="group relative mb-4 flex break-inside-avoid flex-col overflow-hidden rounded-lg border border-line/[0.1] bg-panel/40 transition-all duration-300 hover:-translate-y-0.5 hover:border-line/25"
                  >
                    {video && (
                      <Link href={item.href} onClick={() => scheduleView(item.id)} className="relative block aspect-video overflow-hidden bg-[#0b0c0d]">
                        <div className="absolute inset-0 grid place-items-center bg-gradient-to-br from-[#1a1c20] to-[#0b0c0d]">
                          <Film size={26} className="text-muted/25" />
                        </div>
                        {item.cover && (
                          <img
                            src={item.cover}
                            alt=""
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => { e.currentTarget.style.opacity = "0"; }}
                            className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                          />
                        )}
                        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[9px] text-white/90 backdrop-blur">
                          <Film size={9} /> {pick({ zh: "视频", en: "Video" })}
                        </span>
                        <span className="absolute inset-0 grid place-items-center">
                          <span className="grid h-11 w-11 place-items-center rounded-full bg-black/55 text-white/90 backdrop-blur transition-transform duration-300 group-hover:scale-110">
                            <Play size={16} fill="currentColor" />
                          </span>
                        </span>
                      </Link>
                    )}
                    {!video && (
                      <Link href={item.href} onClick={() => scheduleView(item.id)} className="relative block aspect-[16/9] overflow-hidden">
                        <div className="absolute inset-0 overflow-hidden bg-gradient-to-br from-[#22252a] via-[#16181b] to-[#0b0c0d]">
                          <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full bg-accent/15 blur-2xl" />
                          <div className="absolute -left-6 bottom-0 h-32 w-32 rounded-full bg-[#3D6B5B]/20 blur-2xl" />
                          <span className="mono absolute left-4 top-3 text-[9px] uppercase tracking-[0.18em] text-white/40">{item.source}</span>
                          <span className="absolute inset-0 grid place-items-center font-display text-[62px] leading-none text-white/[0.16]">
                            {item.title.trim().slice(0, 1)}
                          </span>
                          <span className="mono absolute bottom-3 right-4 text-[8.5px] uppercase tracking-[0.16em] text-white/30">
                            READ · {item.readMinutes} MIN
                          </span>
                          <span className="absolute bottom-3 left-4 flex gap-1">
                            {item.tags.slice(0, 2).map((t) => (
                              <span key={t} className="rounded-full border border-white/10 px-2 py-0.5 text-[8.5px] text-white/40">{t}</span>
                            ))}
                          </span>
                        </div>
                        {item.cover && (
                          <img
                            src={item.cover}
                            alt=""
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={(e) => { e.currentTarget.style.opacity = "0"; }}
                            className="relative h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                        )}
                        <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[9px] text-white/85 backdrop-blur">
                          <BookOpen size={9} /> {pick({ zh: "图文", en: "Read" })}
                        </span>
                      </Link>
                    )}

                    <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                      <div className="mono flex flex-wrap items-center gap-x-2 text-[9px] uppercase tracking-[0.12em] text-muted/45">
                        <span className="text-[10px] text-accent/70">{String(index + 1).padStart(2, "0")}</span>
                        {!video && <BookOpen size={10} />}
                        <span className="truncate">{item.source}</span>
                        {!video && (
                          <>
                            <span className="text-line/30">/</span>
                            <span className="inline-flex items-center gap-1"><Clock size={9} />{item.readMinutes} min</span>
                          </>
                        )}
                        <span className="rounded-full border border-line/[0.14] px-1.5 py-0.5 text-[8px]">
                          {item.level === 1 ? pick({ zh: "入门", en: "Start" }) : item.level === 2 ? pick({ zh: "进阶", en: "Mid" }) : pick({ zh: "深度", en: "Deep" })}
                        </span>
                      </div>

                      <Link
                        href={item.href}
                        onClick={() => scheduleView(item.id)}
                        className={`mt-2.5 line-clamp-3 font-display tracking-[-0.01em] text-ink transition-colors group-hover:text-accent ${
                          video ? "text-[19px] leading-[1.28]" : "text-[20px] leading-[1.24]"
                        }`}
                      >
                        {item.title}
                      </Link>
                      <p className="mt-2 line-clamp-3 text-[12.5px] leading-relaxed text-muted/75">{item.desc}</p>

                      <div className="mt-auto pt-4">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="inline-flex items-center gap-1 rounded-full bg-accent/[0.08] px-2 py-0.5 text-[9.5px] text-accent/90">
                            <Sparkles size={9} />
                            {pick(item.reason)}
                          </span>
                          {item.tags.slice(0, 2).map((tag) => (
                            <span key={tag} className="rounded-full border border-line/[0.1] px-2 py-0.5 text-[9.5px] text-muted/60">{tag}</span>
                          ))}
                        </div>
                        <div className="mt-3 flex items-center gap-1.5">
                          <Link
                            href={item.href}
                            onClick={() => scheduleView(item.id)}
                            className="inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-[10.5px] font-medium text-[#140c07] transition-transform hover:translate-x-0.5"
                          >
                            {video ? pick({ zh: "立即观看", en: "Watch" }) : pick({ zh: "去读", en: "Read" })}
                            <ArrowRight size={11} />
                          </Link>
                          <button
                            onClick={() => toggleSave(item.id)}
                            aria-label={pick({ zh: "收藏", en: "Save" })}
                            className={`grid h-7 w-7 place-items-center rounded-full border transition-colors ${
                              isSaved ? "border-accent/50 bg-accent/10 text-accent" : "border-line/[0.14] text-muted/50 hover:text-accent"
                            }`}
                          >
                            <Bookmark size={12} fill={isSaved ? "currentColor" : "none"} />
                          </button>
                          <button
                            onClick={() => hide(item.id)}
                            aria-label={pick({ zh: "不感兴趣", en: "Not interested" })}
                            className="grid h-7 w-7 place-items-center rounded-full border border-line/[0.14] text-muted/50 transition-colors hover:border-accent/40 hover:text-accent"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div ref={sentinel} className="py-8 text-center">
            {visible < filtered.length ? (
              <button
                onClick={() => setVisible((v) => Math.min(filtered.length, v + PAGE))}
                className="mono text-[10px] uppercase tracking-[0.18em] text-muted/50 hover:text-accent"
              >
                {pick({ zh: "继续加载", en: "Load more" })} · {visible}/{filtered.length}
              </button>
            ) : (
              <p className="mono text-[10px] uppercase tracking-[0.18em] text-muted/30">
                {pick({ zh: "已到内容库尽头，换个标签再来", en: "End of the feed. Try another tag." })}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
