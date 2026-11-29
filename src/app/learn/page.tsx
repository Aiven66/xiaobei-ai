"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Check, Play, Sparkles } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { StageGlyph } from "@/components/StageGlyph";
import { useApp } from "@/components/Providers";
import { useProgress } from "@/components/useProgress";
import { lessons, lessonsOfStage } from "@/data/curriculum";
import { stages } from "@/data/stages";
import { pad } from "@/lib/format";

export default function LearnPage() {
  const { t, pick, lang } = useApp();
  const { done, toggle, logged } = useProgress();

  const total = lessons.length;
  const completed = done.size;
  const pct = total ? Math.round((completed / total) * 100) : 0;

  return (
    <>
      <section className="relative overflow-hidden border-b border-line/[0.06]">
        <div className="aurora !h-[70%] !opacity-30">
          <span className="a" />
          <span className="b" />
        </div>
        <div className="container-x relative py-14 sm:py-20">
          <Reveal>
            <p className="eyebrow">
              <span className="inline-block h-1 w-1 rounded-full bg-accent" />
              {t("nav.learn")}
            </p>
            <h1 className="mt-4 text-[30px] font-semibold tracking-tight sm:text-[44px]">{t("learn.title")}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">{t("learn.desc")}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-8 flex flex-col gap-5 rounded-2xl border border-line/[0.08] bg-panel/50 p-5 backdrop-blur sm:flex-row sm:items-center sm:gap-7">
              <div
                className="ring-progress relative grid h-20 w-20 shrink-0 place-items-center rounded-full"
                style={{ "--p": `${pct}%` } as React.CSSProperties}
              >
                <div className="absolute inset-[7px] grid place-items-center rounded-full bg-canvas">
                  <span className="text-base font-semibold tabular-nums">{pct}%</span>
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 className="text-sm font-semibold">{t("learn.progress")}</h2>
                  <span className="text-xs text-muted">
                    {completed} / {total} {t("learn.lesson")}
                  </span>
                  {!logged && (
                    <Link href="/login" className="text-xs text-accent hover:underline">
                      {t("learn.loginHint")}
                    </Link>
                  )}
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-line/[0.08]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent to-accent2 transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {stages.map((s) => (
                    <a
                      key={s.slug}
                      href={`#${s.slug}`}
                      className="inline-flex items-center gap-1.5 text-[11px] text-muted transition-colors hover:text-ink"
                    >
                      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: s.accent }} />
                      {pick(s.title)}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-x py-14 sm:py-20">
        <div className="space-y-16 sm:space-y-20">
          {stages.map((stage, si) => {
            const list = lessonsOfStage(stage.slug);
            const stageDone = list.filter((l) => done.has(l.slug)).length;
            const stagePct = list.length ? Math.round((stageDone / list.length) * 100) : 0;

            return (
              <section key={stage.slug} id={stage.slug}>
                <Reveal>
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border"
                        style={{
                          color: stage.accent,
                          borderColor: `${stage.accent}33`,
                          background: `${stage.accent}12`,
                        }}
                      >
                        <StageGlyph name={stage.glyph} size={22} />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-2.5">
                          <span className="text-[11px] font-semibold tabular-nums text-muted/50">
                            {pad(si + 1)}
                          </span>
                          <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">{pick(stage.title)}</h2>
                        </div>
                        <p className="mt-1 text-sm text-muted">{pick(stage.subtitle)}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted">
                      <span>
                        {stageDone}/{list.length}
                      </span>
                      <div className="h-1.5 w-24 overflow-hidden rounded-full bg-line/[0.08]">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{ width: `${stagePct}%`, background: stage.accent }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {stage.outcomes.map((o) => (
                      <span key={o.zh} className="chip !text-[10.5px]">
                        <Check size={10} style={{ color: stage.accent }} />
                        {pick(o)}
                      </span>
                    ))}
                  </div>
                </Reveal>

                <Reveal delay={80}>
                  <div className="card mt-5 overflow-hidden">
                    <ul className="divide-y divide-line/[0.06]">
                      {list.map((l, li) => {
                        const isDone = done.has(l.slug);
                        return (
                          <li key={l.slug} className="group flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-line/[0.03] sm:gap-4 sm:px-5">
                            <button
                              onClick={() => void toggle(l.slug)}
                              aria-label={isDone ? t("learn.markUndone") : t("learn.markDone")}
                              className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-all ${
                                isDone
                                  ? "border-transparent bg-gradient-to-br from-accent to-accent2 text-[#06121a]"
                                  : "border-line/20 text-transparent hover:border-accent/50"
                              }`}
                            >
                              <Check size={13} strokeWidth={3} />
                            </button>

                            <Link href={`/learn/${l.slug}`} className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                              <span className="hidden w-7 shrink-0 text-[11px] font-semibold tabular-nums text-muted/35 sm:block">
                                {pad(li + 1)}
                              </span>
                              <div className="min-w-0 flex-1">
                                <h3
                                  className={`truncate text-[14px] font-medium tracking-tight transition-colors group-hover:text-accent ${
                                    isDone ? "text-muted/60 line-through decoration-line/30" : "text-ink"
                                  }`}
                                >
                                  {pick(l.title)}
                                </h3>
                                <p className="mt-0.5 hidden truncate text-[12px] text-muted/65 sm:block">
                                  {pick(l.summary)}
                                </p>
                              </div>
                              <div className="flex shrink-0 items-center gap-3 text-[11px] text-muted/55">
                                <span className="hidden items-center gap-1 sm:flex">
                                  {l.type === "video" ? <Play size={11} /> : <BookOpen size={11} />}
                                  {l.type === "video" ? t("learn.video") : t("learn.article")}
                                </span>
                                <span className="tabular-nums">
                                  {l.minutes} {t("learn.minutes")}
                                </span>
                                <ArrowRight
                                  size={14}
                                  className="text-muted/25 transition-all group-hover:translate-x-0.5 group-hover:text-accent"
                                />
                              </div>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </Reveal>
              </section>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-16 flex flex-col items-center gap-3 rounded-2xl border border-line/[0.08] bg-panel/40 px-6 py-10 text-center">
            <Sparkles size={20} className="text-accent" />
            <p className="text-sm text-muted">
              {lang === "zh"
                ? "完成全部 32 节，你就拥有了一套完整的 AI 能力地图。"
                : "Finish all 32 lessons and you own a complete map of AI capability."}
            </p>
            <Link href="/creators" className="btn btn-ghost mt-1 text-xs">
              {t("home.creator.cta")}
              <ArrowRight size={14} />
            </Link>
          </div>
        </Reveal>
      </div>
    </>
  );
}
