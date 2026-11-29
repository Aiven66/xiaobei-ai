"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  Compass,
  Layers,
  Play,
  Sparkles,
  Users,
} from "lucide-react";
import { useApp } from "@/components/Providers";
import { Reveal } from "@/components/Reveal";
import { homeTracks, homeStats, featuredCourses } from "@/data/course-home";
import { creators, platformMeta } from "@/data/creators";
import type { NewsItem } from "@/lib/types";
import { pad, timeAgo } from "@/lib/format";

function SectionHead({
  eyebrow,
  title,
  desc,
  cta,
  href,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="eyebrow">
          <span className="inline-block h-1 w-1 rounded-full bg-accent" />
          {eyebrow}
        </p>
        <h2 className="mt-3 text-balance text-[28px] leading-tight sm:text-[38px]">{title}</h2>
        {desc && <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{desc}</p>}
      </div>
      {cta && href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
        >
          {cta}
          <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export default function HomePage() {
  const { t, pick, lang, site } = useApp();
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    fetch("/api/news?limit=5", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setNews(d?.items ?? []))
      .catch(() => {});
  }, []);

  const allParts = homeTracks.flatMap((tr) => tr.parts);
  const topCreators = creators.slice(0, 6);

  const values = [
    {
      n: "01",
      t: t("home.values.1.t"),
      d: t("home.values.1.d"),
      icon: Sparkles,
    },
    { n: "02", t: t("home.values.2.t"), d: t("home.values.2.d"), icon: Compass },
    { n: "03", t: t("home.values.3.t"), d: t("home.values.3.d"), icon: Clock },
  ];

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-line/[0.07]">
        <div className="paper" />
        <div className="paper-grid" />
        <div className="aurora">
          <span className="a" />
          <span className="b" />
        </div>

        <div className="container-x relative grid items-center gap-10 pb-14 pt-14 sm:pb-20 sm:pt-20 lg:grid-cols-[1.02fr_0.98fr] lg:gap-14">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent/[0.06] px-3 py-1.5 text-[11px] font-medium text-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {pick({ zh: "454 节 AI 课程，全部免费开放", en: "454 AI lessons, free and open" })}
              </span>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="mt-6 text-balance text-[38px] leading-[1.08] sm:text-[62px] lg:text-[68px]">
                {pick({ zh: "把 AI 学明白，", en: "Understand AI," })}
                <br />
                <span className="text-accent">{pick({ zh: "从今天开始。", en: "starting today." })}</span>
              </h1>
            </Reveal>

            <Reveal delay={130}>
              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted sm:text-base">
                {pick({
                  zh: "454 节课，你不必都学。先按目标选一条路线，再用交互课件一步步走完。零基础也能看懂，学完就能用。",
                  en: "You do not have to finish all 454 lessons. Pick a route that matches your goal, then follow interactive lessons step by step. No background needed.",
                })}
              </p>
            </Reveal>

            <Reveal delay={190}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/learn" className="btn btn-primary">
                  {t("hero.cta.start")}
                  <ArrowRight size={16} />
                </Link>
                <Link href="/learn?p=p-start" className="btn btn-ghost">
                  <Compass size={15} />
                  {pick({ zh: "帮我选路线", en: "Find my route" })}
                </Link>
              </div>
              <p className="mt-4 flex items-center gap-2 text-xs text-muted/70">
                <Check size={13} className="text-accent2" />
                {pick({ zh: "无需注册 · 进度自动保存 · 手机电脑都能学", en: "No signup · progress saved · works on any device" })}
              </p>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-9 flex items-center gap-7 border-t border-line/[0.08] pt-6 sm:gap-10">
                {[
                  { v: homeStats.lessons, l: t("hero.stat.lessons") },
                  { v: homeStats.parts, l: t("hero.stat.stages") },
                  { v: creators.length, l: t("hero.stat.creators") },
                ].map((s) => (
                  <div key={s.l}>
                    <div className="font-display text-[26px] leading-none sm:text-[30px]">{s.v}</div>
                    <div className="mt-1.5 text-[11px] text-muted">{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* learning map card */}
          <Reveal delay={180} className="relative">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <svg
                viewBox="0 0 420 420"
                className="constellation pointer-events-none absolute -inset-12 h-[calc(100%+6rem)] w-[calc(100%+6rem)] opacity-70"
                aria-hidden="true"
              >
                <path d="M30 330 C 110 300, 120 210, 200 190 S 320 150, 386 84" />
                <path d="M60 120 C 140 150, 175 90, 250 70" />
                <circle cx="30" cy="330" r="3" />
                <circle cx="200" cy="190" r="4" />
                <circle cx="386" cy="84" r="3" />
                <circle cx="60" cy="120" r="2.5" />
                <circle cx="250" cy="70" r="3" />
              </svg>

              <div className="card relative overflow-hidden p-5 shadow-[0_30px_80px_-50px_rgba(80,60,40,0.55)] sm:p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="eyebrow">{pick({ zh: "你的学习地图", en: "Your learning map" })}</p>
                    <h2 className="mt-2 text-[20px]">{pick({ zh: "四条路线，按目标选", en: "Four routes, pick by goal" })}</h2>
                  </div>
                  <span className="rounded-full border border-line/10 px-2.5 py-1 text-[10px] text-muted">
                    {homeStats.lessons} {t("learn.lesson")}
                  </span>
                </div>

                <div className="mt-4 divide-y divide-line/[0.06]">
                  {homeTracks.map((tr, i) => {
                    const count = tr.parts.reduce((a, p) => a + p.lessonCount, 0);
                    return (
                      <Link
                        key={tr.id}
                        href={`/learn?p=${tr.parts[0].id}`}
                        className="group flex items-center gap-3 py-3 first:pt-0 last:pb-0"
                      >
                        <span className="font-display w-6 text-[15px] text-muted/45">{pad(i + 1)}</span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[14px] font-medium transition-colors group-hover:text-accent">
                            {pick(tr.title)}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-muted/60">
                            {tr.parts.length} {pick({ zh: "个篇章", en: "parts" })} · {count} {t("learn.lesson")}
                          </span>
                        </span>
                        <ArrowRight
                          size={15}
                          className="shrink-0 text-muted/25 transition-all group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </Link>
                    );
                  })}
                </div>

                <div className="hairline my-4" />
                <Link href="/learn" className="btn btn-primary w-full text-xs">
                  {pick({ zh: "进入完整课程目录", en: "Open the full catalog" })}
                  <ArrowRight size={14} />
                </Link>
                <p className="mt-3 text-center text-[10px] text-muted/50">
                  {pick({ zh: "课程内容来自开源项目「AI 产品从入门到精通」", en: "Course content from the open-source learn-ai project" })}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- CHAPTER RAIL ---------------- */}
      <section className="relative overflow-hidden border-b border-line/[0.07] py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-canvas to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-canvas to-transparent" />
        <div className="marquee-track gap-7">
          {[...allParts, ...allParts].map((p, i) => (
            <Link
              key={`${p.id}-${i}`}
              href={`/learn?p=${p.id}`}
              className="flex items-center gap-2 whitespace-nowrap text-[11px] text-muted/55 transition-colors hover:text-accent"
            >
              <span className="inline-block h-1 w-1 rounded-full bg-accent/40" />
              <span className="font-medium">{pick(p.num)}</span>
              <span>{pick(p.title)}</span>
              <span className="text-muted/30">{p.lessonCount}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------------- TRACKS ---------------- */}
      <section className="container-x py-16 sm:py-24">
        <Reveal>
          <SectionHead
            eyebrow={pick({ zh: "学习目录", en: "Curriculum" })}
            title={pick({ zh: "按目标选路线，不必从第一页开始", en: "Pick a route by goal, not by page one" })}
            desc={pick({
              zh: "23 个篇章被整理成四条路线。想看懂 AI、想做产品、想提升审美，都能找到入口。",
              en: "23 parts organized into four routes. Whether you want to understand AI, build products or improve taste, there is an entry point.",
            })}
            cta={t("home.path.cta")}
            href="/learn"
          />
        </Reveal>

        <div className="mt-9 grid gap-4 sm:mt-12 sm:grid-cols-2">
          {homeTracks.map((tr, i) => (
            <Reveal key={tr.id} delay={i * 60}>
              <Link
                href={`/learn?p=${tr.parts[0].id}`}
                className="card card-hover group flex h-full flex-col p-6"
              >
                <div className="flex items-start justify-between">
                  <span className="font-display text-[34px] leading-none text-accent/25 transition-colors group-hover:text-accent/45">
                    {pad(i + 1)}
                  </span>
                  <span className="chip !text-[10px]">
                    {tr.parts.reduce((a, p) => a + p.lessonCount, 0)} {t("learn.lesson")}
                  </span>
                </div>
                <h3 className="mt-4 text-[20px]">{pick(tr.title)}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{pick(tr.desc)}</p>

                <div className="mt-4 space-y-1.5">
                  {tr.parts.slice(0, 4).map((p) => (
                    <div key={p.id} className="flex items-center gap-2 text-[12px] text-muted/80">
                      <span className="h-1 w-1 rounded-full" style={{ background: p.color }} />
                      <span className="min-w-0 flex-1 truncate">{pick(p.title)}</span>
                      <span className="text-[10px] text-muted/40">{p.lessonCount}</span>
                    </div>
                  ))}
                  {tr.parts.length > 4 && (
                    <p className="text-[11px] text-muted/45">
                      + {tr.parts.length - 4} {pick({ zh: "个篇章", en: "more parts" })}
                    </p>
                  )}
                </div>

                <div className="mt-auto flex items-center gap-1 pt-5 text-xs font-medium text-muted transition-colors group-hover:text-accent">
                  {pick({ zh: "从这条路线开始", en: "Start this route" })}
                  <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- FEATURED ---------------- */}
      <section className="border-y border-line/[0.07] bg-panel/35 py-16 sm:py-24">
        <div className="container-x">
          <Reveal>
            <SectionHead
              eyebrow={t("home.featured.title")}
              title={pick({ zh: "如果只有一小时，先看这几节", en: "If you only have an hour" })}
              desc={pick({
                zh: "从建立认知、理解大模型到第一次做出东西，这几节最适合当起点。",
                en: "From building the right mental model to shipping your first thing, these are the best starting points.",
              })}
            />
          </Reveal>

          <div className="mt-8 grid gap-x-8 gap-y-1 sm:mt-10 sm:grid-cols-2">
            {featuredCourses.map((l, i) => {
              const part = allParts.find((p) => p.id === l.partId);
              return (
                <Reveal key={l.id} delay={i * 40}>
                  <Link
                    href={`/learn?l=${l.id}`}
                    className="group flex items-start gap-4 border-b border-line/[0.07] py-5"
                  >
                    <span className="font-display w-7 shrink-0 pt-0.5 text-[15px] text-muted/35">
                      {pad(i + 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[10.5px] text-muted/60">
                        <span style={{ color: part?.color }}>{part ? pick(part.num) : ""}</span>
                        <span className="text-muted/25">/</span>
                        <span>{pick(l.tag)}</span>
                      </div>
                      <h3 className="mt-1.5 text-[15.5px] font-medium leading-snug tracking-tight transition-colors group-hover:text-accent">
                        {pick(l.title)}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[12.5px] leading-relaxed text-muted/70">
                        {pick(l.desc)}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={16}
                      className="mt-1 shrink-0 text-muted/25 transition-all group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- CREATORS ---------------- */}
      {site.showLeaderboard && (
        <section className="container-x py-16 sm:py-24">
          <Reveal>
            <SectionHead
              eyebrow={t("home.creator.title")}
              title={t("home.creator.title")}
              desc={t("home.creator.desc")}
              cta={t("home.creator.cta")}
              href="/creators"
            />
          </Reveal>

          <div className="mt-8 grid gap-3 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
            {topCreators.map((c, i) => (
              <Reveal key={c.id} delay={i * 45}>
                <Link href="/creators" className="card card-hover group flex h-full flex-col p-5">
                  <div className="flex items-center gap-3">
                    <span
                      className="font-display grid h-9 w-9 place-items-center rounded-full text-[13px]"
                      style={{ background: `${c.color}16`, color: c.color }}
                    >
                      {pad(i + 1)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-[14.5px] font-semibold tracking-tight">{c.name}</h3>
                      <p className="mt-0.5 flex items-center gap-1.5 text-[10.5px] text-muted/65">
                        <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: platformMeta[c.platform].color }} />
                        {pick(platformMeta[c.platform].label)} · {c.followers}
                      </p>
                    </div>
                    <span className="rounded-full px-2 py-0.5 text-[10px] font-bold" style={{ background: `${c.color}14`, color: c.color }}>
                      {c.tier}
                    </span>
                  </div>
                  <p className="mt-3 line-clamp-2 text-[12.5px] leading-relaxed text-muted/75">{pick(c.reason)}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* ---------------- NEWS ---------------- */}
      {site.showNews && (
        <section className="border-y border-line/[0.07] bg-panel/35 py-16 sm:py-24">
          <div className="container-x">
            <Reveal>
              <SectionHead
                eyebrow={t("home.news.title")}
                title={t("home.news.title")}
                desc={t("home.news.desc")}
                cta={t("home.news.cta")}
                href="/news"
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 sm:mt-10">
                {news.length === 0 ? (
                  <p className="py-10 text-center text-sm text-muted">{t("home.news.empty")}</p>
                ) : (
                  <ul className="divide-y divide-line/[0.07] border-y border-line/[0.07]">
                    {news.map((n) => (
                      <li key={n.id}>
                        <a
                          href={n.url}
                          target="_blank"
                          rel="noreferrer"
                          className="group flex items-center gap-4 py-4 transition-colors"
                        >
                          <span className="hidden w-24 shrink-0 truncate text-[11px] font-medium text-muted/55 sm:block">
                            {n.source}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[14px] text-ink/90 transition-colors group-hover:text-accent">
                            {n.title}
                          </span>
                          <span className="shrink-0 text-[10.5px] text-muted/45">{timeAgo(n.publishedAt, lang)}</span>
                          <ArrowUpRight size={14} className="shrink-0 text-muted/25 transition-all group-hover:-translate-y-0.5 group-hover:text-accent" />
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          </div>
        </section>
      )}

      {/* ---------------- VALUES ---------------- */}
      <section className="container-x py-16 sm:py-24">
        <Reveal>
          <SectionHead
            eyebrow={t("home.values.title")}
            title={pick({ zh: "为什么用「小北学AI」学", en: "Why learn with Xiaobei AI" })}
          />
        </Reveal>
        <div className="mt-8 grid gap-8 sm:mt-12 sm:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.n} delay={i * 70}>
              <div className="border-t border-line/10 pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[32px] leading-none text-accent/30">{v.n}</span>
                  <v.icon size={17} className="text-muted/40" />
                </div>
                <h3 className="mt-4 text-base font-semibold">{v.t}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="container-x pb-10">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-ink px-6 py-14 text-center text-canvas sm:px-10 sm:py-20">
            <div className="paper-grid opacity-30" />
            <svg
              viewBox="0 0 600 300"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.16]"
              aria-hidden="true"
            >
              <path d="M-20 240 C 120 210, 180 120, 300 110 S 480 60, 620 30" stroke="currentColor" fill="none" strokeDasharray="2 6" />
              <path d="M40 60 C 140 100, 220 40, 340 70" stroke="currentColor" fill="none" strokeDasharray="2 6" />
            </svg>
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-canvas/50">
                {pick({ zh: "开始你的第一节", en: "Start your first lesson" })}
              </p>
              <h2 className="mx-auto mt-4 max-w-xl text-balance text-[28px] leading-tight text-canvas sm:text-[42px]">
                {pick({ zh: "454 节课很多，但今天只需要一节。", en: "454 lessons is a lot. Today you only need one." })}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-canvas/60">
                {t("home.cta.desc")}
              </p>
              <Link
                href="/learn"
                className="btn mt-7 bg-accent text-white shadow-none hover:bg-accent/90"
              >
                {t("home.cta.button")}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <div className="container-x pb-6">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[10.5px] text-muted/45">
          <span className="flex items-center gap-1.5">
            <Layers size={11} /> {homeStats.parts} {pick({ zh: "个篇章", en: "parts" })}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen size={11} /> {homeStats.lessons} {t("learn.lesson")}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={11} /> {creators.length} {t("hero.stat.creators")}
          </span>
          <span className="flex items-center gap-1.5">
            <Play size={11} /> {pick({ zh: "交互式课件", en: "Interactive" })}
          </span>
        </div>
      </div>
    </>
  );
}
