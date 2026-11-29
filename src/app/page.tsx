"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Route,
  RefreshCw,
  BookOpen,
  Users,
  Layers,
  Clock,
  Play,
  ChevronRight,
} from "lucide-react";
import { HeroStarfield } from "@/components/HeroStarfield";
import { Reveal } from "@/components/Reveal";
import { StageGlyph } from "@/components/StageGlyph";
import { useApp } from "@/components/Providers";
import { lessons } from "@/data/curriculum";
import { stages } from "@/data/stages";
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
        <h2 className="mt-3 text-[26px] font-semibold tracking-tight sm:text-[34px]">{title}</h2>
        {desc && <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[15px]">{desc}</p>}
      </div>
      {cta && href && (
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-ink"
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

  const featured = site.featuredLessonSlugs
    .map((slug) => lessons.find((l) => l.slug === slug))
    .filter((l): l is NonNullable<typeof l> => Boolean(l))
    .slice(0, 6);

  const topCreators = creators.slice(0, 6);
  const values = [
    { icon: Sparkles, t: t("home.values.1.t"), d: t("home.values.1.d") },
    { icon: Route, t: t("home.values.2.t"), d: t("home.values.2.d") },
    { icon: RefreshCw, t: t("home.values.3.t"), d: t("home.values.3.d") },
  ];

  const heroTags =
    lang === "zh"
      ? ["大模型原理", "提示词", "RAG", "Agent", "AI 绘画", "多模态", "自动化", "一人公司"]
      : ["LLM basics", "Prompting", "RAG", "Agents", "AI art", "Multimodal", "Automation", "Solo business"];

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden pb-10 pt-14 sm:pb-16 sm:pt-20">
        <div className="aurora">
          <span className="a" />
          <span className="b" />
          <span className="c" />
        </div>
        <div className="grid-fade" />
        <HeroStarfield />
        <div className="noise" />

        <div className="container-x relative">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <span className="chip !border-accent/25 !bg-accent/[0.08] !px-3.5 !py-1.5 !text-[11px] !text-ink">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-70" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                {t("hero.badge")}
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-balance text-[34px] font-semibold leading-[1.15] tracking-tight sm:text-[54px] lg:text-[64px]">
                {t("hero.title.a")}
                <br className="hidden sm:block" />
                <span className="grad-text">{t("hero.title.b")}</span>
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="mx-auto mt-6 max-w-xl text-balance text-[15px] leading-relaxed text-muted sm:text-base">
                {t("hero.subtitle")}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link href="/learn" className="btn btn-primary w-full sm:w-auto">
                  {t("hero.cta.start")}
                  <ArrowRight size={16} />
                </Link>
                <Link href="/news" className="btn btn-ghost w-full sm:w-auto">
                  <Sparkles size={15} />
                  {t("hero.cta.news")}
                </Link>
              </div>
              <p className="mt-4 text-xs text-muted/70">{t("hero.note")}</p>
            </Reveal>
          </div>

          {/* stats + path preview */}
          <Reveal delay={300}>
            <div className="mx-auto mt-12 max-w-4xl sm:mt-16">
              <div className="card glass grid grid-cols-3 divide-x divide-line/[0.08] py-5">
                {[
                  { v: lessons.length, l: t("hero.stat.lessons") },
                  { v: stages.length, l: t("hero.stat.stages") },
                  { v: creators.length, l: t("hero.stat.creators") },
                ].map((s) => (
                  <div key={s.l} className="px-3 text-center">
                    <div className="text-xl font-semibold tracking-tight sm:text-2xl">
                      <span className="grad-text">{s.v}</span>
                    </div>
                    <div className="mt-1 text-[11px] text-muted sm:text-xs">{s.l}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 overflow-x-auto pb-1">
                <div className="flex min-w-max items-center justify-center gap-2 px-1">
                  {stages.map((s, i) => (
                    <div key={s.slug} className="flex items-center gap-2">
                      <Link
                        href={`/learn#${s.slug}`}
                        className="group flex items-center gap-2 rounded-full border border-line/[0.08] bg-panel/40 px-3 py-1.5 text-[11px] text-muted transition-all hover:border-accent/30 hover:text-ink sm:text-xs"
                      >
                        <span style={{ color: s.accent }}>
                          <StageGlyph name={s.glyph} size={13} />
                        </span>
                        {pick(s.title)}
                      </Link>
                      {i < stages.length - 1 && (
                        <ChevronRight size={12} className="text-muted/30" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ---------------- MARQUEE ---------------- */}
      <section className="relative overflow-hidden border-y border-line/[0.06] py-4">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-canvas to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-canvas to-transparent" />
        <div className="marquee-track gap-8">
          {[...heroTags, ...heroTags, ...heroTags, ...heroTags].map((tag, i) => (
            <span key={i} className="flex items-center gap-8 whitespace-nowrap text-xs uppercase tracking-[0.2em] text-muted/45">
              {tag}
              <span className="h-1 w-1 rounded-full bg-accent/40" />
            </span>
          ))}
        </div>
      </section>

      {/* ---------------- ROADMAP ---------------- */}
      <section className="container-x py-20 sm:py-28">
        <Reveal>
          <SectionHead
            eyebrow={t("home.path.eyebrow")}
            title={t("home.path.title")}
            desc={t("home.path.desc")}
            cta={t("home.path.cta")}
            href="/learn"
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {stages.map((s, i) => {
            const count = lessons.filter((l) => l.stage === s.slug).length;
            return (
              <Reveal key={s.slug} delay={i * 60}>
                <Link href={`/learn#${s.slug}`} className="card card-hover group block h-full overflow-hidden p-6">
                  <div
                    className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                    style={{ background: s.accent }}
                  />
                  <div className="flex items-start justify-between">
                    <div
                      className="grid h-11 w-11 place-items-center rounded-xl border"
                      style={{
                        color: s.accent,
                        borderColor: `${s.accent}33`,
                        background: `${s.accent}12`,
                      }}
                    >
                      <StageGlyph name={s.glyph} size={20} />
                    </div>
                    <span className="text-[11px] font-semibold tabular-nums text-muted/40">{pad(i + 1)}</span>
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight">{pick(s.title)}</h3>
                  <p className="mt-1.5 text-sm text-muted">{pick(s.subtitle)}</p>
                  <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted/75">{pick(s.desc)}</p>
                  <div className="mt-5 flex items-center justify-between border-t border-line/[0.06] pt-4 text-xs text-muted">
                    <span className="flex items-center gap-1.5">
                      <BookOpen size={13} />
                      {count} {t("learn.lesson")}
                    </span>
                    <span className="flex items-center gap-1 text-ink/70 transition-colors group-hover:text-accent">
                      {t("learn.start")}
                      <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------------- FEATURED ---------------- */}
      <section className="container-x pb-20 sm:pb-28">
        <Reveal>
          <SectionHead
            eyebrow={t("home.featured.title")}
            title={t("home.featured.title")}
            desc={t("home.featured.desc")}
          />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((l, i) => {
            const stage = stages.find((s) => s.slug === l.stage);
            return (
              <Reveal key={l.slug} delay={i * 50}>
                <Link href={`/learn/${l.slug}`} className="card card-hover group flex h-full flex-col p-5">
                  <div className="flex items-center gap-2">
                    <span className="chip !border-transparent !px-2.5 !py-0.5 !text-[10px]" style={{ color: stage?.accent, background: `${stage?.accent}14` }}>
                      {stage ? pick(stage.title) : ""}
                    </span>
                    <span className="ml-auto flex items-center gap-1 text-[11px] text-muted/60">
                      {l.type === "video" ? <Play size={11} /> : <BookOpen size={11} />}
                      {l.minutes} {t("learn.minutes")}
                    </span>
                  </div>
                  <h3 className="mt-3 text-[15px] font-semibold leading-snug tracking-tight transition-colors group-hover:text-accent">
                    {pick(l.title)}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-muted/80">{pick(l.summary)}</p>
                  <div className="mt-auto flex items-center gap-1 pt-4 text-xs font-medium text-muted/70 transition-colors group-hover:text-ink">
                    {t("learn.start")}
                    <ArrowRight size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ---------------- CREATORS ---------------- */}
      {site.showLeaderboard && (
        <section className="relative overflow-hidden border-y border-line/[0.06] py-20 sm:py-28">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-accent/[0.03] via-transparent to-accent2/[0.03]" />
          <div className="container-x relative">
            <Reveal>
              <SectionHead
                eyebrow={t("home.creator.title")}
                title={t("home.creator.title")}
                desc={t("home.creator.desc")}
                cta={t("home.creator.cta")}
                href="/creators"
              />
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {topCreators.map((c, i) => (
                <Reveal key={c.id} delay={i * 50}>
                  <Link href="/creators" className="card card-hover group flex h-full flex-col p-5">
                    <div className="flex items-center gap-3">
                      <span
                        className="grid h-10 w-10 place-items-center rounded-full text-sm font-bold"
                        style={{ background: `${c.color}18`, color: c.color }}
                      >
                        {pad(i + 1)}
                      </span>
                      <div className="min-w-0">
                        <h3 className="truncate text-[15px] font-semibold tracking-tight">{c.name}</h3>
                        <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-muted/70">
                          <span
                            className="inline-block h-1.5 w-1.5 rounded-full"
                            style={{ background: platformMeta[c.platform].color }}
                          />
                          {pick(platformMeta[c.platform].label)} · {c.followers}
                        </p>
                      </div>
                      <span
                        className="ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold"
                        style={{ background: `${c.color}16`, color: c.color }}
                      >
                        {c.tier}
                      </span>
                    </div>
                    <p className="mt-3 line-clamp-2 text-[13px] leading-relaxed text-muted/80">{pick(c.reason)}</p>
                    <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
                      {c.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="chip !px-2 !py-0.5 !text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------------- NEWS ---------------- */}
      {site.showNews && (
        <section className="container-x py-20 sm:py-28">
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
            <div className="card mt-8 overflow-hidden sm:mt-10">
              {news.length === 0 ? (
                <p className="px-6 py-12 text-center text-sm text-muted">{t("home.news.empty")}</p>
              ) : (
                <ul className="divide-y divide-line/[0.06]">
                  {news.map((n) => (
                    <li key={n.id}>
                      <a
                        href={n.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-center gap-4 px-5 py-4 transition-colors hover:bg-line/[0.03] sm:px-6"
                      >
                        <span className="hidden w-20 shrink-0 truncate text-[11px] font-medium text-muted/60 sm:block">
                          {n.source}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink/90 transition-colors group-hover:text-accent">
                          {n.title}
                        </span>
                        <span className="shrink-0 text-[11px] text-muted/50">
                          {timeAgo(n.publishedAt, lang)}
                        </span>
                        <ArrowUpRight size={14} className="shrink-0 text-muted/30 transition-all group-hover:-translate-y-0.5 group-hover:text-accent" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </section>
      )}

      {/* ---------------- VALUES ---------------- */}
      <section className="container-x pb-20 sm:pb-28">
        <Reveal>
          <SectionHead eyebrow={t("home.values.title")} title={t("home.values.title")} />
        </Reveal>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.t} delay={i * 70}>
              <div className="card card-hover h-full p-6">
                <div className="grid h-10 w-10 place-items-center rounded-xl border border-accent/20 bg-accent/[0.08] text-accent">
                  <v.icon size={18} />
                </div>
                <h3 className="mt-4 text-base font-semibold tracking-tight">{v.t}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{v.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="container-x pb-8">
        <Reveal>
          <div className="card relative overflow-hidden px-6 py-14 text-center sm:px-10 sm:py-20">
            <div className="aurora !opacity-40">
              <span className="a" />
              <span className="b" />
            </div>
            <div className="grid-fade" />
            <div className="relative">
              <div className="mx-auto flex max-w-fit items-center gap-3 rounded-full border border-line/10 bg-panel/50 px-3 py-1.5 text-[11px] text-muted">
                <span className="flex -space-x-1.5">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="grid h-5 w-5 place-items-center rounded-full border border-canvas bg-gradient-to-br from-accent to-accent2 text-[9px] font-bold text-[#06121a]"
                    >
                      {["学", "A", "I"][i]}
                    </span>
                  ))}
                </span>
                {pick({ zh: "已有 2,000+ 人开始学习", en: "2,000+ learners have started" })}
              </div>
              <h2 className="mt-5 text-balance text-2xl font-semibold tracking-tight sm:text-4xl">
                {t("home.cta.title")}
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-muted">{t("home.cta.desc")}</p>
              <Link href="/learn" className="btn btn-primary mt-7">
                {t("home.cta.button")}
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <div className="container-x pb-4">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] text-muted/50">
          <span className="flex items-center gap-1.5">
            <Layers size={12} /> {pick({ zh: "6 大学习阶段", en: "6 learning stages" })}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen size={12} /> {pick({ zh: "32 节精选课程", en: "32 curated lessons" })}
          </span>
          <span className="flex items-center gap-1.5">
            <Users size={12} /> {pick({ zh: "18 位口碑博主", en: "18 trusted creators" })}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={12} /> {pick({ zh: "持续更新", en: "Always fresh" })}
          </span>
        </div>
      </div>
    </>
  );
}
