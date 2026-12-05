"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, BookOpen, Layers, Users } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Reveal } from "@/components/Reveal";
import { homeTracks, homeStats, featuredCourses } from "@/data/course-home";
import { creators, platformMeta } from "@/data/creators";
import type { NewsItem } from "@/lib/types";
import { pad, timeAgo } from "@/lib/format";

function SectionHead({
  index,
  eyebrow,
  title,
  desc,
  cta,
  href,
}: {
  index: string;
  eyebrow: string;
  title: string;
  desc?: string;
  cta?: string;
  href?: string;
}) {
  return (
    <div>
      <div className="flex items-center gap-3">
        <span className="mono text-[10px] tracking-[0.16em] text-accent">{index}</span>
        <span className="mono text-[9.5px] uppercase tracking-[0.2em] text-muted/55">{eyebrow}</span>
      </div>
      <h2 className="mt-4 text-balance text-[32px] leading-[1.12] sm:text-[42px]">{title}</h2>
      {desc && <p className="mt-3 max-w-md text-[13px] leading-relaxed text-muted/80">{desc}</p>}
      {cta && href && (
        <Link
          href={href}
          className="mono mt-5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-muted transition-colors hover:text-accent"
        >
          {cta}
          <ArrowRight size={12} />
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

  const steps = [
    {
      n: "01",
      t: pick({ zh: "选一条路线", en: "Pick a route" }),
      d: pick({
        zh: "按目标开始，而不是从第一页开始。三条路线覆盖打基础、用进工作、做出作品。",
        en: "Start from your goal, not page one. Three routes cover foundations, application and building.",
      }),
    },
    {
      n: "02",
      t: pick({ zh: "站内精读，不用跳转", en: "Read in-platform, no redirects" }),
      d: pick({
        zh: "每节都是完整正文：方法、模板、检查清单与练习，在站内一次读完，原始出处只作延伸。",
        en: "Every lesson is a full article with methods, templates, checklists and practice, readable on site; sources are for further reading.",
      }),
    },
    {
      n: "03",
      t: pick({ zh: "回来标记完成", en: "Mark it complete" }),
      d: pick({
        zh: "进度自动保存在本机，登录后同步到云端，换设备也能接着学。",
        en: "Progress is saved locally and synced to the cloud after sign-in, across devices.",
      }),
    },
    {
      n: "04",
      t: pick({ zh: "用到真实工作", en: "Apply it for real" }),
      d: pick({
        zh: "把方法带回项目里，做出能展示的结果，而不是收藏一堆链接。",
        en: "Bring the method back to your work and ship something visible instead of hoarding links.",
      }),
    },
  ];

  return (
    <>
      {/* ---------------- HERO ---------------- */}
      <section className="relative overflow-hidden border-b border-line/[0.08]">
        <div className="paper-grid" />
        <div className="aurora">
          <span className="a" />
          <span className="b" />
        </div>

        <div className="container-x relative grid items-center gap-12 pb-10 pt-14 sm:pt-20 lg:grid-cols-[1.04fr_0.96fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted/70">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
                {pick({ zh: "小北学AI · AI 学习平台", en: "Xiaobei AI · Learning platform" })}
              </p>
            </Reveal>

            <Reveal delay={70}>
              <h1 className="mt-6 text-[46px] leading-[1.06] tracking-[-0.03em] sm:text-[68px] lg:text-[84px]">
                <span className="block">{pick({ zh: "把 AI 学成", en: "Turn AI into" })}</span>
                <span className="block text-accent">
                  {pick({ zh: "能用的能力。", en: "a skill you use." })}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={130}>
              <p className="mt-7 max-w-xl text-[14px] leading-relaxed text-muted/85 sm:text-[15px]">
                {pick({
                  zh: "你好，这里是小北学AI。60 节核心课 + 14 篇全网精选、8 个学习阶段，加上 30 位口碑博主与每日热点，帮你从看懂到做出来。内容提炼自两份飞书知识库与知乎、X、一线工程博客，不跳转、不堆链接。",
                  en: "Hi, this is Xiaobei AI. 60 core lessons plus 14 curated deep reads across eight stages, alongside 30 trusted creators and daily AI news. Distilled from two Feishu knowledge bases, Zhihu, X and first-party engineering blogs, with no link dumps.",
                })}
              </p>
            </Reveal>

            <Reveal delay={190}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/learn" className="btn btn-primary">
                  {t("hero.cta.start")}
                  <ArrowRight size={15} />
                </Link>
                <Link href="/learn?p=p-start" className="btn btn-ghost">
                  {pick({ zh: "浏览课程目录", en: "Browse the catalog" })}
                  <ArrowUpRight size={14} />
                </Link>
                <Link
                  href="/news"
                  className="mono flex items-center gap-1.5 px-1 text-[10px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent sm:px-2"
                >
                  {pick({ zh: "看今日热点", en: "Today's AI" })}
                  <ArrowRight size={12} />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-9 grid max-w-md grid-cols-3 border-y border-line/[0.09]">
                {[
                  { v: homeStats.lessons, l: t("hero.stat.lessons") },
                  { v: homeStats.parts, l: t("hero.stat.stages") },
                  { v: creators.length, l: t("hero.stat.creators") },
                ].map((s, i) => (
                  <div key={s.l} className={`py-4 ${i > 0 ? "border-l border-line/[0.09] pl-5" : ""}`}>
                    <div className="font-display text-[26px] leading-none sm:text-[30px]">{s.v}</div>
                    <div className="mono mt-2 text-[8.5px] uppercase tracking-[0.14em] text-muted/50">{s.l}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={300}>
              <p className="mono mt-8 flex items-center gap-3 text-[8.5px] uppercase tracking-[0.22em] text-muted/35">
                <span className="h-px w-8 bg-line/20" />
                Scroll to explore
              </p>
            </Reveal>
          </div>

          {/* curriculum cover */}
          <Reveal delay={160} className="relative">
            <div className="relative mx-auto w-full max-w-[420px]">
              <div className="orbit -right-10 -top-10 h-40 w-40 opacity-70" />
              <div className="orbit -bottom-8 -left-8 h-24 w-24 opacity-40" />

              <div className="relative rounded-lg border border-accent/35 bg-[#0E0F10] p-1.5">
                <div className="relative flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-md bg-gradient-to-b from-[#2A1A12] via-[#141210] to-[#0B0C0D] p-6">
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(237,234,227,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(237,234,227,0.05)_1px,transparent_1px)] bg-[length:48px_48px]" />
                  <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-accent/20 blur-3xl" />

                  <div className="relative flex items-start justify-between">
                    <span className="mono text-[8px] uppercase tracking-[0.2em] text-[#EDEAE3]/45">
                      Fig. 01 — Curriculum
                    </span>
                    <span className="mono text-[8px] uppercase tracking-[0.2em] text-[#EDEAE3]/45">2026</span>
                  </div>

                  <div className="relative">
                    <div className="flex items-end gap-3">
                      <span className="font-display text-[76px] leading-[0.8] text-[#EDEAE3]">50</span>
                      <span className="mono mb-1 text-[8px] uppercase leading-relaxed tracking-[0.16em] text-[#EDEAE3]/45">
                        deep
                        <br />
                        reads
                      </span>
                    </div>
                    <div className="mt-6 space-y-0">
                      {homeTracks.map((tr, i) => (
                        <div
                          key={tr.id}
                          className="flex items-center justify-between border-t border-[#EDEAE3]/10 py-2"
                        >
                          <span className="flex items-center gap-2 text-[11px] text-[#EDEAE3]/75">
                            <span className="mono text-[8px] text-accent">0{i + 1}</span>
                            {pick(tr.title)}
                          </span>
                          <span className="mono text-[9px] text-[#EDEAE3]/35">
                            {tr.parts.reduce((a, p) => a + p.lessonCount, 0)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mono flex items-center gap-3 text-[7.5px] uppercase tracking-[0.16em] text-[#EDEAE3]/30">
                    <span className="text-[#EDEAE3]/50">Bloom</span>
                    <span className="h-px flex-1 bg-[#EDEAE3]/10" />
                    <span>6 skill levels</span>
                  </div>

                  <div className="relative flex items-end justify-between">
                    <div>
                      <p className="font-display text-[20px] leading-none text-[#EDEAE3]">小北学AI</p>
                      <p className="mono mt-1.5 text-[7.5px] uppercase tracking-[0.18em] text-[#EDEAE3]/40">
                        AI Learning Platform
                      </p>
                    </div>
                    <span className="mono text-[8px] uppercase tracking-[0.16em] text-[#EDEAE3]/30">
                      8 stages
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-5 right-3 rounded-md border border-line/15 bg-panel px-3 py-2 sm:right-5">
                <p className="mono text-[7.5px] uppercase tracking-[0.18em] text-muted/45">Currently</p>
                <p className="mt-1 text-[11px] text-ink">
                  {pick({ zh: "74 篇 · 8 阶段 + 精选", en: "74 reads · 8 stages + curated" })}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

      </section>

      {/* ---------------- STATS STRIP ---------------- */}
      <section className="border-b border-line/[0.08]">
        <div className="container-x grid grid-cols-2 sm:grid-cols-4">
          {[
            { v: homeStats.lessons, l: pick({ zh: "篇站内精读", en: "Deep reads" }) },
            { v: homeStats.parts, l: pick({ zh: "个学习阶段", en: "Stages" }) },
            { v: homeStats.topics, l: pick({ zh: "条学习路线", en: "Learning routes" }) },
            { v: creators.length, l: pick({ zh: "位口碑博主", en: "Trusted creators" }) },
          ].map((s, i) => (
            <div
              key={s.l}
              className={`flex flex-col justify-center py-8 sm:py-10 ${
                i > 0 ? "border-l border-line/[0.08] pl-5 sm:pl-7" : ""
              } ${i > 1 ? "border-t border-line/[0.08] sm:border-t-0" : ""}`}
            >
              <span className="font-display text-[38px] leading-none sm:text-[52px]">{s.v}</span>
              <span className="mono mt-2.5 text-[8.5px] uppercase tracking-[0.14em] text-muted/50">{s.l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ---------------- HOW IT WORKS ---------------- */}
      <section className="container-x border-b border-line/[0.08] py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHead
                index="01"
                eyebrow={pick({ zh: "怎么学", en: "How it works" })}
                title={pick({ zh: "怎么学，才不半途而废", en: "How to keep going" })}
                desc={pick({
                  zh: "学习 AI 最大的问题不是资源不够，而是不知道从哪开始、学到哪算完。我们把路径拆成四步。",
                  en: "The hardest part of learning AI is not a lack of resources, but not knowing where to start or when you are done. We break it into four steps.",
                })}
                cta={t("home.cta.button")}
                href="/learn"
              />
            </div>
          </Reveal>

          <div>
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 60}>
                <div className="group flex items-start gap-5 border-b border-line/[0.08] py-6 first:pt-0">
                  <span className="mono w-8 shrink-0 pt-1 text-[10px] text-accent">{s.n}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-[19px] transition-colors group-hover:text-accent">{s.t}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted/75">{s.d}</p>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="mt-1 shrink-0 text-muted/20 transition-all group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- ROUTES ---------------- */}
      <section className="container-x border-b border-line/[0.08] py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHead
                index="02"
                eyebrow={pick({ zh: "学习路线", en: "Routes" })}
                title={pick({ zh: "三条路线，按目标选", en: "Three routes, pick by goal" })}
                desc={pick({
                  zh: "8 个阶段被整理成三条路线：打基础、用起来、造出来；「资源库」补齐工具与场景，新增的第 8 阶段来自两份知识库的最新子页面，覆盖 Agent、AI 编程、写作与视频，另设「精选聚合」收进知乎、X 与一线工程博客的 14 篇。想看懂 AI、想用进工作、想做出作品，都能找到入口。",
                  en: "Seven stages organized into three routes: foundation, application and building. A new resource stage covers tools and scenarios, while a curated section adds 14 of the best pieces from Zhihu, X and first-party engineering blogs.",
                })}
                cta={t("home.path.cta")}
                href="/learn"
              />
            </div>
          </Reveal>

          <div>
            {homeTracks.map((tr, i) => (
              <Reveal key={tr.id} delay={i * 50}>
                <Link
                  href={`/learn?p=${tr.parts[0].id}`}
                  className="group flex items-start gap-5 border-b border-line/[0.08] py-6 first:pt-0"
                >
                  <span className="mono w-8 shrink-0 pt-1 text-[10px] text-accent">0{i + 1}</span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-[22px] transition-colors group-hover:text-accent">{pick(tr.title)}</h3>
                      <span className="mono shrink-0 text-[9px] text-muted/40">
                        {tr.parts.reduce((a, p) => a + p.lessonCount, 0)} L
                      </span>
                    </div>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted/70">{pick(tr.desc)}</p>
                    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1">
                      {tr.parts.slice(0, 4).map((p) => (
                        <span key={p.id} className="flex items-center gap-1.5 text-[10.5px] text-muted/50">
                          <span className="h-1 w-1 rounded-full" style={{ background: p.color }} />
                          {pick(p.title)}
                        </span>
                      ))}
                      {tr.parts.length > 4 && (
                        <span className="text-[10.5px] text-muted/35">+{tr.parts.length - 4}</span>
                      )}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="mt-1 shrink-0 text-muted/20 transition-all group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FEATURED ---------------- */}
      <section className="container-x border-b border-line/[0.08] py-16 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHead
                index="03"
                eyebrow={pick({ zh: "从这里开始", en: "Start here" })}
                title={pick({ zh: "如果只有一个小时", en: "If you only have an hour" })}
                desc={pick({
                  zh: "从建立认知、理解大模型到第一次做出东西，这几节最适合当起点。",
                  en: "From building the right mental model to shipping your first thing, these are the best starting points.",
                })}
              />
            </div>
          </Reveal>

          <div className="grid gap-x-8 sm:grid-cols-2">
            {featuredCourses.map((l, i) => {
              const part = allParts.find((p) => p.id === l.partId);
              return (
                <Reveal key={l.id} delay={i * 40}>
                  <Link
                    href={`/learn?l=${l.id}`}
                    className="group flex items-start gap-4 border-b border-line/[0.08] py-5"
                  >
                    <span className="mono w-6 shrink-0 pt-1 text-[9px] text-muted/40">{pad(i + 1)}</span>
                    <div className="min-w-0 flex-1">
                      <div className="mono flex items-center gap-2 text-[8.5px] uppercase tracking-[0.1em] text-muted/45">
                        <span style={{ color: part?.color }}>{part ? pick(part.num) : ""}</span>
                        <span className="text-muted/20">/</span>
                        <span>{pick(l.tag)}</span>
                      </div>
                      <h3 className="mt-1.5 text-[15px] font-medium leading-snug tracking-tight transition-colors group-hover:text-accent">
                        {pick(l.title)}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-muted/65">
                        {pick(l.desc)}
                      </p>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="mt-1 shrink-0 text-muted/20 transition-all group-hover:-translate-y-0.5 group-hover:text-accent"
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
        <section className="container-x border-b border-line/[0.08] py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <SectionHead
                index="04"
                eyebrow={pick({ zh: "口碑榜单", en: "Creators" })}
                title={t("home.creator.title")}
                desc={t("home.creator.desc")}
              />
              <Link
                href="/creators"
                className="mono inline-flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-muted hover:text-accent"
              >
                {t("home.creator.cta")}
                <ArrowRight size={12} />
              </Link>
            </div>
          </Reveal>

          <div className="mt-9 grid gap-px overflow-hidden rounded-lg border border-line/[0.1] bg-line/[0.1] sm:grid-cols-2 lg:grid-cols-3">
            {topCreators.map((c, i) => (
              <Link key={c.id} href="/creators" className="group bg-panel p-5 transition-colors hover:bg-panel/70">
                <div className="flex items-center gap-3">
                  <span className="mono text-[9px] text-accent">{pad(i + 1)}</span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-[14.5px] font-medium tracking-tight transition-colors group-hover:text-accent">
                      {c.name}
                    </h3>
                    <p className="mono mt-1 flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.1em] text-muted/50">
                      <span className="inline-block h-1 w-1 rounded-full" style={{ background: platformMeta[c.platform].color }} />
                      {pick(platformMeta[c.platform].label)} · {c.followers}
                    </p>
                  </div>
                  <span className="mono text-[9px] text-muted/35">{c.tier}</span>
                </div>
                <p className="mt-3 line-clamp-2 text-[12px] leading-relaxed text-muted/65">{pick(c.reason)}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* ---------------- NEWS ---------------- */}
      {site.showNews && (
        <section className="container-x border-b border-line/[0.08] py-16 sm:py-24">
          <Reveal>
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <SectionHead
                index="05"
                eyebrow={pick({ zh: "每日更新", en: "Daily" })}
                title={t("home.news.title")}
                desc={t("home.news.desc")}
              />
              <Link
                href="/news"
                className="mono inline-flex shrink-0 items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-muted hover:text-accent"
              >
                {t("home.news.cta")}
                <ArrowRight size={12} />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-8 border-t border-line/[0.08]">
              {news.length === 0 ? (
                <p className="py-10 text-center text-sm text-muted">{t("home.news.empty")}</p>
              ) : (
                <ul className="divide-y divide-line/[0.08]">
                  {news.map((n) => (
                    <li key={n.id}>
                      <a href={n.url} target="_blank" rel="noreferrer" className="group flex items-center gap-4 py-4">
                        <span className="mono hidden w-24 shrink-0 truncate text-[9px] uppercase tracking-[0.1em] text-muted/40 sm:block">
                          {n.source}
                        </span>
                        <span className="min-w-0 flex-1 truncate text-[13.5px] text-ink/85 transition-colors group-hover:text-accent">
                          {n.title}
                        </span>
                        <span className="mono shrink-0 text-[9px] text-muted/35">{timeAgo(n.publishedAt, lang)}</span>
                        <ArrowUpRight size={13} className="shrink-0 text-muted/20 transition-all group-hover:-translate-y-0.5 group-hover:text-accent" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </Reveal>
        </section>
      )}

      {/* ---------------- CTA ---------------- */}
      <section className="relative overflow-hidden border-b border-line/[0.08]">
        <div className="aurora !opacity-40">
          <span className="a" />
        </div>
        <div className="container-x relative flex flex-col gap-8 py-16 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <p className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-muted/60">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              {pick({ zh: "现在开始", en: "Start now" })}
            </p>
            <h2 className="mt-5 max-w-3xl text-balance text-[40px] leading-[1.08] sm:text-[64px]">
              {pick({ zh: "现在，", en: "Now, " })}
              <br />
              <span className="text-accent">{pick({ zh: "把 AI 学起来。", en: "learn AI for real." })}</span>
            </h2>
            <p className="mt-5 max-w-md text-[13px] leading-relaxed text-muted/70">
              {t("home.cta.desc")}
            </p>
          </Reveal>
          <Reveal delay={100}>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/learn" className="btn btn-primary">
                {t("home.cta.button")}
                <ArrowRight size={15} />
              </Link>
              <Link href="/about" className="btn btn-ghost">
                {t("footer.about")}
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-x flex flex-wrap items-center gap-x-6 gap-y-2 py-6">
        <span className="mono flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.14em] text-muted/35">
          <Layers size={10} /> {homeStats.parts} stages
        </span>
        <span className="mono flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.14em] text-muted/35">
          <BookOpen size={10} /> {homeStats.lessons} lessons
        </span>
        <span className="mono flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.14em] text-muted/35">
          <Users size={10} /> {creators.length} creators
        </span>
        <span className="mono ml-auto text-[8.5px] uppercase tracking-[0.14em] text-muted/30">
          Curriculum · Xiaobei AI × WaytoAGI
        </span>
      </div>
    </>
  );
}
