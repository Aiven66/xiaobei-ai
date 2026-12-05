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
  Clock,
  ExternalLink,
  Menu,
  Search,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { useProgress } from "@/components/useProgress";
import { Reveal } from "@/components/Reveal";
import {
  allLessons,
  courseParts,
  courseSource,
  courseStats,
  findLesson,
  lessonUrl,
  neighborsOf,
  partMap,
  searchCourse,
} from "@/data/course";
import { contentStats, getLessonContent } from "@/data/curriculum";
import { curatedStats } from "@/data/curated";
import { LessonContent } from "@/components/LessonContent";
import { LessonQuiz } from "@/components/LessonQuiz";
import { LessonNotes } from "@/components/LessonNotes";
import { CourseAssistant } from "@/components/CourseAssistant";
import { StudyPlanCard } from "@/components/StudyPlanCard";
import { ForYou } from "@/components/ForYou";
import { useLearning } from "@/components/useLearning";
import { stageProjects } from "@/data/projects";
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
            placeholder={pick({ zh: `搜索 ${TOTAL} 节课…`, en: `Search ${TOTAL} lessons...` })}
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
                        <div key={topic.id} className="mb-1 last:mb-0">
                          {part.topics.length > 1 && (
                            <p className="px-2 pb-0.5 pt-1.5 text-[9px] uppercase tracking-[0.12em] text-muted/35">
                              {pick(topic.title)}
                            </p>
                          )}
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
                                title={pick(l.title)}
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
        {pick({
          zh: `${contentStats.articles} 篇站内精读 · 含 ${curatedStats.count} 篇全网精选`,
          en: `${contentStats.articles} in-platform deep reads · ${curatedStats.count} curated from across the web`,
        })}
      </div>
    </div>
  );
}

function Overview({ onStart, done }: { onStart: (id: string) => void; done: Set<string> }) {
  const { pick, t } = useApp();

  const first = allLessons[0];
  const coreParts = courseParts.filter((p) => p.track === "core");
  const curatedPart = partMap.get("curated");
  const curatedFirst = curatedPart?.topics.flatMap((t) => t.lessons)[0];

  return (
    <div>
      <div className="flex flex-col gap-5 border-b border-line/[0.07] pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">{t("learn.title")}</p>
          <h1 className="mt-3 text-balance text-[32px] leading-[1.12] sm:text-[46px]">
            {pick({ zh: `${courseStats.lessons} 篇精读，从看懂到做出来。`, en: `${courseStats.lessons} deep reads, from understanding to shipping.` })}
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-[15px]">
            {pick({
              zh: `我们把小北学AI知识库与 WaytoAGI 里的内容重新梳理成 8 个阶段、60 篇核心课，又从知乎、X 与一线工程博客里筛出 ${curatedStats.count} 篇全网精选，一并写成可在站内直接读完的精读正文，约 ${Math.round(contentStats.chars / 1000)} 千字。先建立地图，再学会提问，然后用到工作里，最后做出自己的作品。`,
              en: `We distilled the Xiaobei AI and WaytoAGI knowledge bases into eight stages and 60 core lessons, then added ${curatedStats.count} curated reads from Zhihu, X and first-party blogs. Every piece is a complete in-platform deep read.`,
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

      <ForYou />
      <StudyPlanCard onStart={onStart} done={done} />

      <div className="mt-8 grid gap-3 sm:grid-cols-2">
        {coreParts.map((stage, i) => {
          const lessons = stage.topics.flatMap((tp) => tp.lessons);
          const stageDone = lessons.filter((l) => done.has(l.id)).length;
          const pct = lessons.length ? Math.round((stageDone / lessons.length) * 100) : 0;
          const firstLesson = lessons[0];
          return (
            <div key={stage.id} className="card card-hover flex flex-col p-5">
              <div className="flex items-start justify-between">
                <span className="font-display text-[30px] leading-none text-accent/25">{pad(i + 1)}</span>
                <span className="text-[10px] tabular-nums text-muted/50">
                  {stageDone}/{lessons.length}
                </span>
              </div>
              <h2 className="mt-3 text-[19px]">{pick(stage.title)}</h2>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted/80">{pick(stage.desc)}</p>
              {stage.outcome && (
                <p className="mt-2.5 flex gap-1.5 text-[11.5px] leading-relaxed text-muted/60">
                  <Sparkles size={11} className="mt-0.5 shrink-0 text-accent" />
                  {pick(stage.outcome)}
                </p>
              )}
              <div className="mt-3 h-1 overflow-hidden rounded-full bg-line/10">
                <div className="h-full rounded-full bg-accent/70" style={{ width: `${pct}%` }} />
              </div>
              <button
                onClick={() => firstLesson && onStart(firstLesson.id)}
                className="mt-4 flex items-center gap-1 text-[11.5px] font-medium text-muted transition-colors hover:text-accent"
              >
                {pick({ zh: "从这个阶段开始", en: "Start this stage" })}
                <ArrowRight size={12} />
              </button>
            </div>
          );
        })}
      </div>

      {curatedPart && curatedFirst && (
        <div className="mt-3 overflow-hidden rounded-lg border border-[#B08968]/25 bg-[#B08968]/[0.06] p-5 sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B08968]">
                <Sparkles size={11} />
                {pick({ zh: "精选聚合 · 独立板块", en: "Curated · a separate section" })}
              </p>
              <h2 className="mt-2.5 text-[22px] sm:text-[26px]">{pick(curatedPart.title)}</h2>
              <p className="mt-2 text-[12.5px] leading-relaxed text-muted/80">{pick(curatedPart.desc)}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {[
                  { zh: "知乎", en: "Zhihu", n: curatedStats.zhihu },
                  { zh: "X / 推特", en: "X", n: curatedStats.x },
                  { zh: "工程指南", en: "Guides", n: curatedStats.guide },
                  { zh: "深度博客", en: "Blogs", n: curatedStats.blog },
                ].map((s) => (
                  <span key={s.en} className="chip !text-[10px]">
                    {pick(s)} · {s.n}
                  </span>
                ))}
              </div>
            </div>
            <button onClick={() => onStart(curatedFirst.id)} className="btn btn-primary shrink-0 text-xs">
              {pick({ zh: "进入精选聚合", en: "Open curated" })}
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      <Link
        href="/projects"
        className="mt-3 flex items-center justify-between gap-4 rounded-lg border border-line/[0.09] bg-panel/40 px-5 py-4 transition-colors hover:border-accent/25"
      >
        <div>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            <Target size={11} />
            {pick({ zh: "实战项目", en: "Projects" })}
          </p>
          <p className="mt-1 text-[13px] leading-relaxed text-muted/80">
            {pick({
              zh: `${stageProjects.length} 个阶段项目，把课程变成能拿得出手的作品。`,
              en: `${stageProjects.length} stage projects that turn lessons into shippable artifacts.`,
            })}
          </p>
        </div>
        <ArrowRight size={15} className="shrink-0 text-muted/40" />
      </Link>

      <div className="mt-8 grid gap-3 rounded-lg border border-line/[0.08] bg-panel/40 p-5 sm:grid-cols-3">
        {[
          { v: courseStats.lessons, l: pick({ zh: "篇站内精读", en: "in-platform deep reads" }) },
          { v: `${coreParts.length} + ${curatedStats.count}`, l: pick({ zh: "核心课 + 全网精选", en: "core lessons + curated" }) },
          { v: `${Math.round(contentStats.chars / 1000)}k`, l: pick({ zh: "字站内正文", en: "characters on site" }) },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <div className="font-display text-2xl">{s.v}</div>
            <div className="mt-1 text-[10.5px] text-muted/60">{s.l}</div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-start gap-2.5 rounded-lg border border-line/[0.08] px-4 py-3 text-[11px] leading-relaxed text-muted/60">
        <Sparkles size={13} className="mt-0.5 shrink-0 text-accent" />
        {pick({
          zh: "内容框架参考布鲁姆分类法，提炼并重写自「小北学AI知识库」与「通往 AGI 之路」。每节都是可在本站读完的完整正文，包含方法、模板、检查清单与练习；文末保留原始出处，方便延伸阅读。",
          en: "The framework follows Bloom's taxonomy and is rewritten from the Xiaobei AI and WaytoAGI knowledge bases. Every lesson is a complete in-platform article with methods, templates, checklists and practice; sources are linked at the end for further reading.",
        })}
      </div>
    </div>
  );
}

export default function LearnPage() {
  const { pick, t, site, lang } = useApp();
  const { done, toggle } = useProgress();
  const { recordLesson } = useLearning();
  const [selected, setSelected] = useState<string | null>(null);
  const [openParts, setOpenParts] = useState<Set<string>>(new Set(["s0"]));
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
  const content = lesson ? getLessonContent(lesson.id) : null;
  const curatedPlatform = lesson?.platformLabel
    ? pick(lesson.platformLabel)
    : lesson?.platform ?? "";
  const readingMin = content
    ? Math.max(1, Math.round((content.match(/[\u4e00-\u9fa5]/g) ?? []).length / 300))
    : 0;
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

  const stickyTop = site.announcement.enabled ? "top-[96px]" : "top-[64px]";
  const stickyHeight = site.announcement.enabled
    ? "h-[calc(100vh-108px)]"
    : "h-[calc(100vh-76px)]";

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-accent/[0.04] to-transparent" />

      <div className="container-x relative">
        <div className="lg:grid lg:grid-cols-[292px_minmax(0,1fr)]">
          {/* desktop sidebar */}
          <aside className="hidden lg:block">
            <div className={`sticky ${stickyTop} ${stickyHeight} overflow-hidden rounded-lg border border-line/[0.08] bg-panel/45`}>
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
                    {lesson.partId === "curated" ? pick({ zh: "精选聚合", en: "Curated" }) : t("learn.title")}
                  </button>
                  <span className="text-muted/25">/</span>
                  <span style={{ color: part.color }}>
                    {lesson.partId === "curated" && lesson.platform ? curatedPlatform : pick(part.num)}
                  </span>
                  <span className="text-muted/25">/</span>
                  <span className="truncate">{pick(lesson.tag)}</span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className="chip !border-transparent !text-[10.5px]"
                    style={{ color: part.color, background: `${part.color}12` }}
                  >
                    {pick(lesson.tag)}
                  </span>
                  {lesson.partId === "curated" && lesson.author && (
                    <span className="chip !text-[10.5px]">{lesson.author}</span>
                  )}
                  {lesson.partId === "curated" && lesson.publishedAt && (
                    <span className="chip !text-[10.5px]">{lesson.publishedAt}</span>
                  )}
                  {(content || lesson.duration) && (
                    <span className="chip !text-[10.5px]">
                      <Clock size={10} />
                      {content ? pick({ zh: `${readingMin} 分钟精读`, en: `${readingMin} min read` }) : lesson.duration}
                    </span>
                  )}
                  {content && (
                    <span className="chip !text-[10.5px]">
                      <BookOpen size={10} />
                      {pick({ zh: "站内全文", en: "Full text" })}
                    </span>
                  )}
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
                  <button
                    onClick={() => {
                      if (!isDone) recordLesson();
                      void toggle(lesson.id);
                    }}
                    className={`btn text-xs sm:text-sm ${isDone ? "btn-ghost !text-accent2" : "btn-primary"}`}
                  >
                    <Check size={15} strokeWidth={3} />
                    {isDone ? t("learn.markUndone") : t("learn.markDone")}
                  </button>
                  <a
                    href={lessonUrl(lesson.file)}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost text-xs sm:text-sm"
                  >
                    {lesson.partId === "curated"
                      ? pick({ zh: `查看原文 · ${curatedPlatform}`, en: `View source · ${curatedPlatform}` })
                      : pick({ zh: "延伸阅读：原始出处", en: "Further reading: source" })}
                    <ArrowUpRight size={14} />
                  </a>
                </div>
                <p className="mt-2.5 flex items-center gap-1.5 text-[10.5px] text-muted/50">
                  <ExternalLink size={10} />
                  {lesson.partId === "curated"
                    ? pick({
                        zh: `站内精编 · 基于 ${lesson.author ?? curatedPlatform} 的公开内容提炼`,
                        en: `Edited in-platform · distilled from ${lesson.author ?? curatedPlatform}'s public work`,
                      })
                    : `${pick({ zh: "平台精编", en: "Edited in-platform" })} · ${lesson.sourceName ? pick(lesson.sourceName) : "WaytoAGI"}`}
                  {" · "}
                  {pick({ zh: "原文仅供核对与延伸阅读", en: "source is for verification and further reading" })}
                </p>

                {lesson.why && (
                  <div className="mt-8 rounded-lg border border-[#B08968]/25 bg-[#B08968]/[0.06] p-5">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B08968]">
                      <Sparkles size={11} />
                      {pick({ zh: "为什么值得读", en: "Why this is worth reading" })}
                    </p>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted/85">{pick(lesson.why)}</p>
                  </div>
                )}

                <div className="hairline my-8" />

                {content ? (
                  <div>
                    {lang === "en" && (
                      <p className="mb-8 rounded-lg border border-line/[0.09] bg-panel/40 px-4 py-3 text-[11.5px] leading-relaxed text-muted/60">
                        The deep-reading text is written in Chinese. Bilingual key takeaways and the practice are below.
                      </p>
                    )}
                    <LessonContent
                      content={content}
                      tocLabel={pick({ zh: "本课目录", en: "Contents" })}
                    />
                  </div>
                ) : null}

                <div className="mt-10 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-line/[0.08] bg-panel/35 p-5">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/50">
                      <Target size={11} className="text-accent" />
                      {pick({ zh: "这节课你会掌握", en: "What you'll take away" })}
                    </p>
                    <ul className="mt-3 space-y-2.5">
                      {(lesson.keyPoints ?? []).map((k, i) => (
                        <li key={i} className="flex gap-2.5 text-[12.5px] leading-relaxed text-muted/80">
                          <span className="mono mt-0.5 shrink-0 text-[10px] text-accent">{pad(i + 1)}</span>
                          {pick(k)}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-col rounded-lg border border-line/[0.08] bg-panel/35 p-5">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/50">
                      <Sparkles size={11} className="text-accent" />
                      {pick({ zh: "动手练习", en: "Practice" })}
                    </p>
                    <p className="mt-3 text-[13px] leading-relaxed text-muted/85">
                      {lesson.practice
                        ? pick(lesson.practice)
                        : pick({ zh: "把这一节的方法用在你自己的任务上。", en: "Apply this method to your own task." })}
                    </p>
                    <div className="mt-auto pt-5 text-[11px] leading-relaxed text-muted/45">
                      {pick({
                        zh: "练习做完，回到这里标记完成，进度会自动保存。",
                        en: "When done, mark it complete here. Progress is saved automatically.",
                      })}
                    </div>
                  </div>
                </div>

                <LessonQuiz lessonId={lesson.id} keyPoints={lesson.keyPoints ?? []} />
                <LessonNotes lessonId={lesson.id} />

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

                {lesson.partId === "curated" ? (
                  <p className="mt-6 text-[10px] leading-relaxed text-muted/40">
                    {pick({
                      zh: `本文为站内精读，基于 ${lesson.author ?? curatedPlatform} 的公开内容提炼，不代表原作者全文观点。`,
                      en: `This is an in-platform deep read distilled from ${lesson.author ?? curatedPlatform}'s public work; it is not the full original.`,
                    })}{" "}
                    <a
                      href={lesson.sourceUrl ?? lesson.file}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-line/20 underline-offset-4 hover:text-accent"
                    >
                      {pick({ zh: "查看原文", en: "View original" })}
                    </a>
                    {" · "}
                    {pick({ zh: "原文仅供核对与延伸阅读。", en: "Original is for verification and further reading." })}
                  </p>
                ) : (
                  <p className="mt-6 text-[10px] leading-relaxed text-muted/40">
                    {pick({ zh: "本课由平台精编自", en: "Edited in-platform from" })}{" "}
                    {courseSource.sources.map((s, i) => (
                      <span key={s.url}>
                        {i > 0 && " / "}
                        <a href={s.url} target="_blank" rel="noreferrer" className="underline decoration-line/20 underline-offset-4 hover:text-accent">
                          {pick(s.name)}
                        </a>
                      </span>
                    ))}
                    {" · "}
                    {pick({ zh: "原始出处见上方，供核对与延伸阅读。", en: "Original sources are linked above for verification." })}
                  </p>
                )}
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

      {lesson && <CourseAssistant />}
    </div>
  );
}
