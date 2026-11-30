"use client";

import { useState } from "react";
import { ArrowUpRight, Award, BadgeCheck } from "lucide-react";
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
    .slice()
    .sort((a, b) => b.score - a.score)
    .filter((c) => filter === "all" || c.platform === filter)
    .map((c, i) => ({ ...c, rank: i + 1 }));

  const rankColor = (rank: number) =>
    rank === 1 ? "#D9A441" : rank === 2 ? "#B8C0CC" : rank === 3 ? "#C08552" : undefined;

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
                  <span className="ml-1.5 text-[10px] tabular-nums text-muted/45">
                    {f.key === "all" ? creators.length : creators.filter((c) => c.platform === f.key).length}
                  </span>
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

      <div className="container-x py-10 sm:py-14">
        <div className="hidden grid-cols-[56px_1fr_120px_90px_24px] items-center gap-4 border-b border-line/[0.08] px-5 pb-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted/40 sm:grid">
          <span>{pick({ zh: "排名", en: "Rank" })}</span>
          <span>{pick({ zh: "创作者 / 内容方向", en: "Creator / Focus" })}</span>
          <span>{pick({ zh: "平台", en: "Platform" })}</span>
          <span className="text-right">{pick({ zh: "综合评分", en: "Score" })}</span>
          <span />
        </div>

        <div className="divide-y divide-line/[0.07]">
          {list.map((c, i) => {
            const pmeta = platformMeta[c.platform];
            const color = rankColor(c.rank);
            return (
              <Reveal key={c.id} delay={Math.min(i, 10) * 30}>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className={`group grid grid-cols-[42px_1fr_20px] items-start gap-3 px-1 py-4 transition-colors hover:bg-line/[0.025] sm:grid-cols-[56px_1fr_120px_90px_24px] sm:items-center sm:gap-4 sm:px-5 ${
                    c.rank <= 3 ? "bg-gradient-to-r from-accent/[0.035] to-transparent" : ""
                  }`}
                >
                  <div className="flex items-center justify-center pt-0.5 sm:pt-0">
                    <span
                      className="font-display text-[24px] leading-none tabular-nums sm:text-[28px]"
                      style={{ color: color ?? "rgba(237,234,227,0.32)" }}
                    >
                      {pad(c.rank)}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-semibold"
                        style={{ background: `${c.color}16`, color: c.color }}
                      >
                        {c.name.slice(0, 1)}
                      </span>
                      <h2 className="truncate text-[15px] font-semibold tracking-tight">{c.name}</h2>
                      {c.tier === "S" && <BadgeCheck size={13} style={{ color: c.color }} />}
                      <span className="text-[10.5px] text-muted/45">{c.handle}</span>
                      <span className="ml-auto text-[11px] font-semibold tabular-nums text-muted/60 sm:hidden">
                        {c.score.toFixed(1)}
                      </span>
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-muted/75">{pick(c.reason)}</p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {c.tags.map((tag) => (
                        <span key={tag} className="chip !px-2 !py-0.5 !text-[9.5px]">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <p className="mt-1.5 text-[10px] text-muted/40 sm:hidden">
                      {pick(pmeta.label)} · {c.followers}
                    </p>
                  </div>

                  <div className="hidden items-center gap-2 text-[11px] text-muted/65 sm:flex">
                    <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: pmeta.color }} />
                    <span className="min-w-0">
                      <span className="block">{pick(pmeta.label)}</span>
                      <span className="mt-0.5 block text-[10px] text-muted/35">{c.followers}</span>
                    </span>
                  </div>

                  <div className="hidden text-right sm:block">
                    <span className="font-display text-[18px] tabular-nums">{c.score.toFixed(1)}</span>
                    <p className="mt-0.5 text-[9px] uppercase tracking-[0.12em] text-muted/35">{c.tier} 级</p>
                  </div>

                  <ArrowUpRight
                    size={15}
                    className="mt-1 hidden shrink-0 text-muted/25 transition-all group-hover:-translate-y-0.5 group-hover:text-accent sm:mt-0 sm:block"
                  />
                </a>
              </Reveal>
            );
          })}
        </div>

        <Reveal>
          <div className="mt-12 flex flex-col items-center gap-2 rounded-lg border border-line/[0.08] bg-panel/40 px-6 py-8 text-center">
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
