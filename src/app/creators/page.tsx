"use client";

import { useState } from "react";
import { ArrowUpRight, Award, BadgeCheck, Users } from "lucide-react";
import { useApp } from "@/components/Providers";
import { Reveal } from "@/components/Reveal";
import { creators, platformMeta } from "@/data/creators";
import type { Platform } from "@/lib/types";
import { pad } from "@/lib/format";

type Filter = "all" | Platform;

export default function CreatorsPage() {
  const { t, pick, lang } = useApp();
  const [filter, setFilter] = useState<Filter>("all");

  const filters: { key: Filter; label: string }[] = [
    { key: "all", label: t("creators.all") },
    { key: "bilibili", label: pick(platformMeta.bilibili.label) },
    { key: "x", label: pick(platformMeta.x.label) },
    { key: "zhihu", label: pick(platformMeta.zhihu.label) },
  ];

  const list = creators
    .map((c, i) => ({ ...c, rank: i + 1 }))
    .filter((c) => filter === "all" || c.platform === filter);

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
              {t("nav.creators")}
            </p>
            <h1 className="mt-4 text-[30px] font-semibold tracking-tight sm:text-[44px]">{t("creators.title")}</h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">{t("creators.desc")}</p>
          </Reveal>

          <Reveal delay={100}>
            <div className="mt-7 flex flex-wrap items-center gap-2">
              {filters.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    filter === f.key
                      ? "border-accent/35 bg-accent/10 text-ink"
                      : "border-line/[0.08] text-muted hover:border-line/[0.16] hover:text-ink"
                  }`}
                >
                  {f.label}
                </button>
              ))}
              <span className="ml-auto hidden text-[11px] text-muted/50 sm:block">
                {lang === "zh"
                  ? "按内容质量 · 可学性 · 持续输出综合排序"
                  : "Ranked by quality · learnability · consistency"}
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="container-x py-12 sm:py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => {
            const pmeta = platformMeta[c.platform];
            return (
              <Reveal key={c.id} delay={Math.min(i, 6) * 50}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="card card-hover group relative flex h-full flex-col overflow-hidden p-5"
                >
                  {c.tier === "S" && (
                    <div
                      className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-25 blur-2xl"
                      style={{ background: c.color }}
                    />
                  )}
                  <div className="relative flex items-start gap-3">
                    <span
                      className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-sm font-bold tabular-nums"
                      style={{ background: `${c.color}16`, color: c.color }}
                    >
                      {pad(c.rank)}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <h2 className="truncate text-[15.5px] font-semibold tracking-tight">{c.name}</h2>
                        {c.tier === "S" && <BadgeCheck size={14} style={{ color: c.color }} />}
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-muted/70">{c.handle}</p>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold"
                      style={{ background: `${c.color}16`, color: c.color }}
                    >
                      {c.tier}
                    </span>
                  </div>

                  <div className="relative mt-3 flex flex-wrap items-center gap-2 text-[11px] text-muted/70">
                    <span className="inline-flex items-center gap-1.5">
                      <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: pmeta.color }} />
                      {pick(pmeta.label)}
                    </span>
                    <span className="text-muted/30">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Users size={11} />
                      {c.followers}
                    </span>
                  </div>

                  <p className="relative mt-3 line-clamp-3 text-[13px] leading-relaxed text-muted/85">
                    {pick(c.reason)}
                  </p>

                  <div className="relative mt-auto flex items-end justify-between gap-2 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {c.tags.slice(0, 3).map((tag) => (
                        <span key={tag} className="chip !px-2 !py-0.5 !text-[10px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-muted/60 transition-colors group-hover:text-accent">
                      {t("creators.follow")}
                      <ArrowUpRight size={12} className="transition-transform group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-2 rounded-2xl border border-line/[0.08] bg-panel/40 px-6 py-8 text-center">
            <Award size={20} className="text-accent" />
            <p className="max-w-lg text-xs leading-relaxed text-muted">
              {lang === "zh"
                ? "榜单只收录长期输出、可验证、有实战价值的创作者。没有人能付费上榜，也不看粉丝数。"
                : "Only creators with consistent, verifiable and practical output make the list. No paid placement, no follower-count bias."}
            </p>
          </div>
        </Reveal>
      </div>
    </>
  );
}
