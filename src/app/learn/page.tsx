"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  ChevronDown,
  ExternalLink,
  Menu,
  Play,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { useProgress } from "@/components/useProgress";
import { Reveal } from "@/components/Reveal";
import {
  allLessons,
  courseParts,
  courseStats,
  findLesson,
  lessonUrl,
  neighborsOf,
  partMap,
  searchCourse,
} from "@/data/course";
import { homeTracks } from "@/data/course-home";
import { pad } from "@/lib/format";

const TOTAL = courseStats.lessons;

function Sidebar({
  selected,
  onSelect,
  openParts,
  setOpenParts,
  query,
  setQuery,
  done,
  onClose,
}: {
  selected: string | null;
  onSelect: (id: string) => void;
  openParts: Set<string>;
  setOpenParts: (next: Set<string>) => void;
  query: string;
  setQuery: (q: string) => void;
  done: Set<string>;
  onClose?: () => void;
}) {
  const { pick, t, lang } = useApp();

  const results = useMemo(
    () => (query.trim() ? searchCourse(query, lang).slice(0, 40) : []),
    [query, lang],
  );

  const togglePart = (id: string) => {
    const next = new Set(openParts);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setOpenParts(next);
  };

  const completed = allLessons.filter((l) => done.has(l.id)).length;
  const pct = Math.round((completed / TOTAL) * 100);

  return (
    <div className="flex h-full flex-col overflow-hidden">
      <div className="border-b border-line/[0.07] px-4 pb-3.5 pt-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[13px] font-semibold tracking-tight">{t("learn.title")}</h2>
          <span className="text-[10.5px] text-muted/55">
            {completed}/{TOTAL}
          </span>
          {onClose && (
            <button onClick={onClose} className="ml-2 grid h-7 w-7 place-items-center rounded-md text-muted hover:bg-line/5 lg:hidden" aria-label={t("common.close")}>
              <X size={16} />
            </button>
          )}
        </div>

        <div className="relative mt-3">
          <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={pick({ zh: "搜索 454 节课…", en: "Search 454 lessons..." })}
            className="field !py-2 !pl-8 !pr-7 !text-[12px]"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded-full text-muted/50 hover:text-ink"
              aria-label={t("common.close")}
            >
              <X size={11} />
            </button>
          )}
        </div>

        <div className="mt-2.5 flex items-center gap-2">
          <div className="h-1 flex-1 overflow-hidden rounded-full bg-line/10">
            <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-[9.5px] tabular-nums text-muted/50">{pct}%</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-2">
        {query.trim() ? (
          results.length === 0 ? (
            <p className="px-3 py-8 text-center text-xs text-muted/60">{t("search.empty")}</p>
          ) : (
            <ul className="space-y-0.5">
              {results.map((l) => {
                const part = partMap.get(l.partId);
                return (
                  <li key={l.id}>
                    <button
                      onClick={() => onSelect(l.id)}
                      className={`w-full rounded-md px-2.5 py-2 text-left transition-colors ${
                        selected === l.id ? "bg-accent/[0.08] text-accent" : "text-muted hover:bg-line/[0.04] hover:text-ink"
                      }`}
                    >
                      <span className="block truncate text-[12.5px]">{pick(l.navTitle)}</span>
                      <span className="mt-0.5 block truncate text-[9.5px] text-muted/45">
                        {part ? pick(part.num) : ""} · {pick(l.tag)}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )
        ) : (
          <ul>
            {courseParts.map((part) => {
              const open = openParts.has(part.id);
              const partDone = part.topics.reduce(
                (a, tp) => a + tp.lessons.filter((l) => done.has(l.id)).length,
                0,
              );
              return (
                <li key={part.id} className="mb-0.5">
                  <button
                    onClick={() => togglePart(part.id)}
                    className={`flex w-full items-center gap-2 rounded-md px-2 py-2 text-left transition-colors hover:bg-line/[0.04] ${
                      open ? "text-ink" : "text-muted"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: part.color }} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[11.5px] font-medium">{pick(part.title)}</span>
                      <span className="mt-0.5 block text-[9.5px] text-muted/45">
                        {pick(part.num)} · {partDone}/{part.lessonCount}
                      </span>
                    </span>
                    <ChevronDown
                      size={13}
                      className={`shrink-0 text-muted/40 transition-transform ${open ? "rotate-180" : ""}`}
                    />
                  </button>

                  {open && (
                    <div className="mb-1.5 ml-[13px] border-l border-line/[0.08] pl-1.5">
                      {part.topics.map((topic) => (
                        <div key={topic.id} className="mb-0.5">
                          <p className="px-2 pb-0.5 pt-1.5 text-[9px] font-medium uppercase tracking-[0.12em] text-muted/40">
                            {pick(topic.title)}
                          </p>
                          {topic.lessons.map((l) => {
                            const active = l.id === selected;
                            const isDone = done.has(l.id);
                            return (
                              <button
                                key={l.id}
                                onClick={() => onSelect(l.id)}
                                className={`flex w-full items-center gap-1.5 rounded-md px-2 py-[5px] text-left text-[11.5px] transition-colors ${
                                  active
                                    ? "bg-accent/[0.09] text-accent"
                                    : "text-muted/85 hover:bg-line/[0.04] hover:text-ink"
                                }`}
                              >
                                <span
                                  className={`grid h-3 w-3 shrink-0 place-items-center rounded-full ${
                                    isDone
                                      ? "bg-accent2 text-white"
                                      : active
                                        ? "border border-accent/50"
                                        : "border border-line/15"
                                  }`}
                                >
                                  {isDone && <Check size={7} strokeWidth={4} />}
                                </span>
                                <span className="min-w-0 flex-1 truncate">{pick(l.navTitle)}</span>
                              </button>
                            );
                          })}
                        </div>
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <div className="border-t border-line/[0.07] px-4 py-2.5 text-[9.5px] leading-relaxed text-muted/45">
        {pick({ zh: "内容来自开源课程「AI 产品从入门到精通」", en: "From the open-source learn-ai curriculum" })}
      </div>
    </div>
  );
}

function Overview({ onStart, done }: { onStart: (id: string) => void; done: Set<string> }) {
  const { pick, t } = useApp();

  const first = allLessons[0];

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line/[0.07] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">{t("learn.title")}</p>
          <h1 className="mt-3 text-balance text-[32px] leading-[1.12] sm:text-[46px]">
            {pick({ zh: "454 节课，你不必都学。", en: "454 lessons. You don't need all of them." })}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
            {pick({
              zh: "先按目标选一条路线，再沿着目录往下走。每一节都是可点击的交互课件，学完回来标记完成，进度会自动保存。",
              en: "Pick a route by goal, then follow the catalog. Every lesson is an interactive page. Mark it complete and your progress is saved automatically.",
            })}
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button onClick={() => onStart(first.id)} className="btn btn-primary text-xs">
            {t("hero.cta.start")}
            <ArrowRight size={14} />
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {homeTracks.map((tr, i) => {
          const partIds = new Set(tr.parts.map((p) => p.id));
          const trackLessons = allLessons.filter((l) => partIds.has(l.partId));
          const trackDone = trackLessons.filter((l) => done.has(l.id)).length;
          const pct = trackLessons.length ? Math.round((trackDone / trackLessons.length) * 100) : 0;
          return (
            <div key={tr.id} className="card card-hover flex flex-col p-5">
              <div className="flex items-start justify-between">
                <span className="font-display text-[30px] leading-none text-accent/25">{pad(i + 1)}</span>
                <span className="text-[10px] tabular-nums text-muted/50">
                  {trackDone}/{trackLessons.length}
                </span>
              </div>
              <h2 className="mt-3 text-[19px]">{pick(tr.title)}</h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted/80">{pick(tr.desc)}</p>
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-line/10">
                <div className="h-full rounded-full bg-accent/70" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tr.parts.slice(0, 4).map((p) => (
                  <span key={p.id} className="chip !px-2 !py-0.5 !text-[9.5px]">
                    {pick(p.title)}
                  </span>
                ))}
                {tr.parts.length > 4 && (
                  <span className="chip !px-2 !py-0.5 !text-[9.5px]">
                    +{tr.parts.length - 4}
                  </span>
                )}
              </div>
              <button
                onClick={() => {
                  const fp = partMap.get(tr.parts[0].id)?.topics[0]?.lessons[0];
                  if (fp) onStart(fp.id);
                }}
                className="mt-4 flex items-center gap-1 text-[11.5px] font-medium text-muted transition-colors hover:text-accent"
              >
                {pick({ zh: "从这条路线开始", en: "Start this route" })}
                <ArrowRight size={12} />
              </button>
            </div>
          );
        })}
      </div>

      <div className="mt-8 grid gap-3 rounded-xl border border-line/[0.08] bg-panel/40 p-5 sm:grid-cols-3">
        {[
          { v: courseStats.lessons, l: pick({ zh: "节交互课件", en: "interactive lessons" }) },
          { v: courseStats.parts, l: pick({ zh: "个篇章", en: "parts" }) },
          { v: courseStats.topics, l: pick({ zh: "个主题", en: "topics" }) },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <div className="font-display text-2xl">{s.v}</div>
            <div className="mt-1 text-[10.5px] text-muted/60">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-line/[0.08] px-4 py-3 text-[11px] leading-relaxed text-muted/60">
        <Sparkles size={13} className="mt-0.5 shrink-0 text-accent" />
        {pick({
          zh: "课程内容来自开源项目 itshen/learn-ai（洛小山《AI 产品从入门到精通》，AGPL-3.0）。本平台负责筛选、组织与学习体验，完整课件在新窗口打开。",
          en: "Course content comes from the open-source itshen/learn-ai project by 洛小山 (AGPL-3.0). This platform curates and organizes it; full lessons open in a new tab.",
        })}
      </div>
    </div>
  );
}

export default function LearnPage() {
  const { pick, t, site } = useApp();
  const { done, toggle } = useProgress();
  const [selected, setSelected] = useState<string | null>(null);
  const [openParts, setOpenParts] = useState<Set<string>>(new Set(["p-start"]));
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const l = sp.get("l");
    const p = sp.get("p");
    if (l && findLesson(l)) {
      const part = findLesson(l)!.partId;
      setSelected(l);
      setOpenParts(new Set([part]));
    } else if (p && partMap.has(p)) {
      const part = partMap.get(p)!;
      const first = part.topics[0]?.lessons[0];
      if (first) {
        setSelected(first.id);
        setOpenParts(new Set([part.id]));
      }
    }
    setReady(true);
  }, []);

  const select = (id: string) => {
    const lesson = findLesson(id);
    if (!lesson) return;
    setSelected(id);
    setOpenParts(new Set([...openParts, lesson.partId]));
    setMobileOpen(false);
    const url = new URL(window.location.href);
    url.searchParams.set("l", id);
    url.searchParams.delete("p");
    window.history.replaceState(null, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const startTrack = (id: string) => select(id);

  const lesson = selected ? findLesson(selected) : null;
  const part = lesson ? partMap.get(lesson.partId) ?? null : null;
  const topic = part && lesson ? part.topics.find((tp) => tp.id === lesson.topicId) ?? null : null;
  const { prev, next } = lesson ? neighborsOf(lesson.id) : { prev: null, next: null };
  const isDone = lesson ? done.has(lesson.id) : false;
  const indexInPart = lesson && part
    ? part.topics.flatMap((tp) => tp.lessons).findIndex((l) => l.id === lesson.id) + 1
    : 0;
  const partLessonCount = part ? part.lessonCount : 0;

  const sidebarProps = {
    selected,
    onSelect: select,
    openParts,
    setOpenParts,
    query,
    setQuery,
    done,
  };

  const stickyTop = site.announcement.enabled ? "top-[100px]" : "top-[64px]";
  const stickyHeight = site.announcement.enabled
    ? "h-[calc(100vh-112px)]"
    : "h-[calc(100vh-76px)]";

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-accent/[0.04] to-transparent" />

      <div className="container-x relative">
        <div className="lg:grid lg:grid-cols-[292px_minmax(0,1fr)]">
          {/* desktop sidebar */}
          <aside className="hidden lg:block">
            <div className={`sticky ${stickyTop} ${stickyHeight} overflow-hidden rounded-xl border border-line/[0.08] bg-panel/45`}>
              <Sidebar {...sidebarProps} />
            </div>
          </aside>

          {/* mobile bar */}
          <div className={`sticky ${stickyTop} z-30 -mx-5 mb-4 flex items-center gap-3 border-b border-line/[0.07] bg-canvas/95 px-5 py-2.5 backdrop-blur sm:-mx-8 sm:px-8 lg:hidden`}>
            <button
              onClick={() => setMobileOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-line/15 px-2.5 py-1.5 text-[11.5px] font-medium"
            >
              <Menu size={13} />
              {pick({ zh: "课程目录", en: "Catalog" })}
            </button>
            <span className="min-w-0 flex-1 truncate text-[11.5px] text-muted/70">
              {lesson ? pick(lesson.navTitle) : t("learn.title")}
            </span>
            <span className="text-[10px] tabular-nums text-muted/45">
              {allLessons.filter((l) => done.has(l.id)).length}/{TOTAL}
            </span>
          </div>

          <main className="min-w-0 py-6 sm:py-8 lg:pl-8">
            {!ready ? (
              <div className="py-24 text-center text-sm text-muted">{t("common.loading")}</div>
            ) : lesson && part && topic ? (
              <article className="mx-auto max-w-4xl">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] text-muted/60">
                  <button onClick={() => setSelected(null)} className="hover:text-accent">
                    {t("learn.title")}
                  </button>
                  <span className="text-muted/25">/</span>
                  <span style={{ color: part.color }}>{pick(part.num)}</span>
                  <span className="text-muted/25">/</span>
                  <span className="truncate">{pick(topic.title)}</span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className="chip !border-transparent !text-[10.5px]"
                    style={{ color: part.color, background: `${part.color}12` }}
                  >
                    {pick(lesson.tag)}
                  </span>
                  <span className="chip !text-[10.5px]">
                    <Play size={10} />
                    {pick({ zh: "交互课件", en: "Interactive" })}
                  </span>
                  <span className="chip !text-[10.5px]">
                    <BookOpen size={10} />
                    {indexInPart}/{partLessonCount}
                  </span>
                </div>

                <h1 className="mt-4 text-balance text-[30px] leading-[1.14] sm:text-[42px]">
                  {pick(lesson.title)}
                </h1>
                <p className="mt-4 max-w-2xl text-[14.5px] leading-relaxed text-muted">
                  {pick(lesson.desc)}
                </p>

                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <a
                    href={lessonUrl(lesson.file)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary text-xs sm:text-sm"
                  >
                    <Play size={15} />
                    {pick({ zh: "开始这一节", en: "Start this lesson" })}
                    <ArrowUpRight size={14} />
                  </a>
                  <button
                    onClick={() => void toggle(lesson.id)}
                    className={`btn text-xs sm:text-sm ${isDone ? "btn-ghost !text-accent2" : "btn-ghost"}`}
                  >
                    <Check size={15} strokeWidth={3} />
                    {isDone ? t("learn.markUndone") : t("learn.markDone")}
                  </button>
                </div>
                <p className="mt-2.5 flex items-center gap-1.5 text-[10.5px] text-muted/50">
                  <ExternalLink size={10} />
                  {pick({ zh: "完整交互课件在新窗口打开，学完回来标记完成即可", en: "The interactive lesson opens in a new tab; come back to mark it complete" })}
                </p>

                <div className="hairline my-8" />

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-line/[0.08] bg-panel/35 p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/50">
                      {pick({ zh: "本节所在主题", en: "In this topic" })}
                    </p>
                    <p className="mt-2 text-[13.5px] font-medium">{pick(topic.title)}</p>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-muted/70">{pick(topic.desc)}</p>
                  </div>
                  <div className="rounded-xl border border-line/[0.08] bg-panel/35 p-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/50">
                      {pick({ zh: "怎么学更有效", en: "How to learn it well" })}
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[12px] leading-relaxed text-muted/75">
                      <li className="flex gap-2">
                        <span className="text-accent">1</span>
                        {pick({ zh: "边看边操作，别只滑动页面", en: "Click along, don't just scroll" })}
                      </li>
                      <li className="flex gap-2">
                        <span className="text-accent">2</span>
                        {pick({ zh: "用自己的话复述一遍给 AI 听", en: "Explain it back in your own words" })}
                      </li>
                      <li className="flex gap-2">
                        <span className="text-accent">3</span>
                        {pick({ zh: "回到目录标记完成，保持节奏", en: "Mark complete to keep momentum" })}
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-2 border-t border-line/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  {prev ? (
                    <button onClick={() => select(prev.id)} className="group flex items-center gap-2 text-left text-xs text-muted hover:text-ink">
                      <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
                      <span>
                        <span className="block text-[9.5px] uppercase tracking-[0.14em] text-muted/40">
                          {t("learn.prev")}
                        </span>
                        <span className="mt-0.5 block max-w-[220px] truncate">{pick(prev.navTitle)}</span>
                      </span>
                    </button>
                  ) : (
                    <span />
                  )}
                  {next && (
                    <button onClick={() => select(next.id)} className="group flex items-center gap-2 text-right text-xs text-muted hover:text-ink sm:text-right">
                      <span>
                        <span className="block text-[9.5px] uppercase tracking-[0.14em] text-muted/40">
                          {t("learn.next")}
                        </span>
                        <span className="mt-0.5 block max-w-[220px] truncate">{pick(next.navTitle)}</span>
                      </span>
                      <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                    </button>
                  )}
                </div>

                <p className="mt-6 text-[10px] leading-relaxed text-muted/40">
                  {pick({ zh: "课程来源：洛小山《AI 产品从入门到精通》· 开源仓库 itshen/learn-ai · AGPL-3.0。", en: "Source: 洛小山, AI: From Fundamentals to Mastery · itshen/learn-ai · AGPL-3.0." })}
                </p>
              </article>
            ) : (
              <Overview onStart={startTrack} done={done} />
            )}
          </main>
        </div>
      </div>

      {/* mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/45 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-[88%] max-w-sm border-r border-line/10 bg-canvas">
            <Sidebar {...sidebarProps} onClose={() => setMobileOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}
