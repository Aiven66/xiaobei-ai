"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Clock,
  ExternalLink,
  Play,
  Sparkles,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { useProgress } from "@/components/useProgress";
import { Reveal } from "@/components/Reveal";
import { StageGlyph } from "@/components/StageGlyph";
import { lessons, neighbors, stageOfLesson } from "@/data/curriculum";
import { lessonsOfStage } from "@/data/curriculum";
import { pad } from "@/lib/format";

export default function LessonPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? "";
  const { t, pick, lang } = useApp();
  const { done, toggle } = useProgress();

  const lesson = lessons.find((l) => l.slug === slug);

  if (!lesson) {
    return (
      <div className="container-x flex min-h-[60vh] flex-col items-center justify-center text-center">
        <h1 className="text-2xl font-semibold">{lang === "zh" ? "课程不存在" : "Lesson not found"}</h1>
        <p className="mt-3 text-sm text-muted">
          {lang === "zh" ? "它可能已经被移动，返回目录看看。" : "It may have moved. Head back to the roadmap."}
        </p>
        <Link href="/learn" className="btn btn-primary mt-6">
          {t("learn.back")}
        </Link>
      </div>
    );
  }

  const stage = stageOfLesson(lesson);
  const siblings = lessonsOfStage(lesson.stage);
  const { prev, next } = neighbors(lesson.slug);
  const isDone = done.has(lesson.slug);
  const currentIndex = siblings.findIndex((l) => l.slug === lesson.slug) + 1;

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-accent/[0.05] to-transparent" />
      <div className="container-x relative py-8 sm:py-12">
        <Link
          href={`/learn#${stage.slug}`}
          className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={13} />
          {t("learn.back")}
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[minmax(0,1fr)_290px] lg:gap-12">
          <article className="min-w-0">
            <Reveal>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="chip !border-transparent !px-2.5 !py-1 !text-[11px]"
                  style={{ color: stage.accent, background: `${stage.accent}14` }}
                >
                  <StageGlyph name={stage.glyph} size={12} />
                  {pick(stage.title)}
                </span>
                <span className="chip !text-[11px]">
                  {lesson.type === "video" ? <Play size={11} /> : <BookOpen size={11} />}
                  {lesson.type === "video" ? t("learn.video") : t("learn.article")}
                </span>
                <span className="chip !text-[11px]">
                  <Clock size={11} />
                  {lesson.minutes} {t("learn.minutes")}
                </span>
                <span className="chip !text-[11px]">
                  {lesson.level === "beginner"
                    ? lang === "zh"
                      ? "入门"
                      : "Beginner"
                    : lang === "zh"
                      ? "进阶"
                      : "Advanced"}
                </span>
              </div>

              <h1 className="mt-5 text-balance text-[28px] font-semibold leading-tight tracking-tight sm:text-[40px]">
                {pick(lesson.title)}
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-muted">{pick(lesson.summary)}</p>
            </Reveal>

            <Reveal delay={80}>
              <div className="card mt-8 overflow-hidden border-accent/15 bg-gradient-to-br from-accent/[0.07] via-panel/60 to-accent2/[0.06] p-5 sm:p-6">
                <h2 className="flex items-center gap-2 text-sm font-semibold">
                  <Sparkles size={15} className="text-accent" />
                  {t("learn.takeaways")}
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {lesson.takeaways.map((tk, i) => (
                    <li key={i} className="flex gap-2.5 text-[13.5px] leading-relaxed text-muted">
                      <span className="mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-accent/15 text-[9px] font-bold text-accent">
                        {i + 1}
                      </span>
                      {pick(tk)}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="prose-lesson mt-4">
                {lesson.sections.map((sec, i) => (
                  <section key={i}>
                    <h3>{pick(sec.h)}</h3>
                    {sec.p && <p>{pick(sec.p)}</p>}
                    {sec.list && (
                      <ul>
                        {sec.list.map((li, j) => (
                          <li key={j}>{pick(li)}</li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>
            </Reveal>

            {lesson.video && (
              <Reveal>
                <a
                  href={lesson.video.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card card-hover group mt-10 flex items-center gap-4 p-5"
                >
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#FB7299]/[0.12] text-[#FB7299]">
                    <Play size={20} fill="currentColor" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold tracking-tight">{pick(lesson.video.label)}</p>
                    <p className="mt-0.5 text-xs text-muted">
                      {lang === "zh" ? "视频课程将在 B 站打开播放" : "Video opens on Bilibili"}
                    </p>
                  </div>
                  <ExternalLink size={16} className="shrink-0 text-muted/40 transition-colors group-hover:text-accent" />
                </a>
              </Reveal>
            )}

            {lesson.resources && lesson.resources.length > 0 && (
              <Reveal>
                <div className="mt-8">
                  <h2 className="text-sm font-semibold">{t("learn.resources")}</h2>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {lesson.resources.map((r) => (
                      <a
                        key={r.url}
                        href={r.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border border-line/[0.08] bg-panel/40 px-4 py-3 text-xs text-muted transition-colors hover:border-accent/30 hover:text-ink"
                      >
                        <span className="truncate">{pick(r.label)}</span>
                        <ArrowRight size={13} className="shrink-0 opacity-40" />
                      </a>
                    ))}
                  </div>
                </div>
              </Reveal>
            )}

            <div className="mt-10 flex flex-col gap-3 border-t border-line/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button
                onClick={() => void toggle(lesson.slug)}
                className={`btn ${isDone ? "btn-ghost" : "btn-primary"}`}
              >
                <Check size={16} strokeWidth={3} />
                {isDone ? t("learn.markUndone") : t("learn.markDone")}
              </button>

              <div className="flex items-center gap-2">
                {prev && (
                  <Link href={`/learn/${prev.slug}`} className="btn btn-ghost !px-3.5 text-xs">
                    <ArrowLeft size={14} />
                    {t("learn.prev")}
                  </Link>
                )}
                {next && (
                  <Link href={`/learn/${next.slug}`} className="btn btn-ghost !px-3.5 text-xs">
                    {t("learn.next")}
                    <ArrowRight size={14} />
                  </Link>
                )}
              </div>
            </div>
          </article>

          <aside className="lg:sticky lg:top-28 lg:h-fit">
            <div className="card overflow-hidden">
              <div className="border-b border-line/[0.06] px-4 py-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <span style={{ color: stage.accent }}>
                    <StageGlyph name={stage.glyph} size={14} />
                  </span>
                  {pick(stage.title)}
                </div>
                <p className="mt-1 text-[11px] text-muted">
                  {currentIndex} / {siblings.length} {t("learn.lesson")}
                </p>
              </div>
              <ul className="max-h-[60vh] overflow-y-auto py-1.5">
                {siblings.map((l, i) => {
                  const active = l.slug === lesson.slug;
                  const completed = done.has(l.slug);
                  return (
                    <li key={l.slug}>
                      <Link
                        href={`/learn/${l.slug}`}
                        className={`flex items-center gap-2.5 px-4 py-2.5 text-[12.5px] transition-colors ${
                          active ? "bg-accent/[0.08] text-ink" : "text-muted hover:bg-line/[0.03] hover:text-ink"
                        }`}
                      >
                        <span
                          className={`grid h-4 w-4 shrink-0 place-items-center rounded-full text-[8px] font-bold ${
                            completed
                              ? "bg-gradient-to-br from-accent to-accent2 text-[#06121a]"
                              : active
                                ? "border border-accent/50 text-accent"
                                : "border border-line/15 text-muted/40"
                          }`}
                        >
                          {completed ? <Check size={9} strokeWidth={4} /> : pad(i + 1)}
                        </span>
                        <span className="min-w-0 flex-1 truncate">{pick(l.title)}</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            <Link href="/learn" className="mt-3 flex items-center justify-center gap-1.5 rounded-xl border border-line/[0.08] py-2.5 text-xs text-muted transition-colors hover:text-ink">
              {t("learn.back")}
            </Link>
          </aside>
        </div>
      </div>
    </div>
  );
}
