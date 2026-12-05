"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Filter, Rss, Search, Sparkles } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useFeed } from "@/components/useFeed";
import { resources, resourceStats } from "@/data/resources";

const LEVELS = [
  { id: 0, zh: "全部", en: "All" },
  { id: 1, zh: "入门", en: "Starter" },
  { id: 2, zh: "进阶", en: "Intermediate" },
  { id: 3, zh: "深度", en: "Deep" },
];

export default function ResourcesPage() {
  const { pick } = useApp();
  const { recordView } = useFeed();
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [level, setLevel] = useState(0);

  const tags = useMemo(() => {
    const set = new Set<string>();
    resources.forEach((r) => r.tags.forEach((t) => set.add(t)));
    return [...set];
  }, []);

  const list = useMemo(() => {
    const kw = q.trim().toLowerCase();
    return resources
      .filter((r) => {
        if (tag && !r.tags.includes(tag)) return false;
        if (level && r.level !== level) return false;
        if (kw && !`${r.title} ${r.summary} ${r.tags.join(" ")}`.toLowerCase().includes(kw)) return false;
        return true;
      })
      .sort((a, b) => b.quality - a.quality || b.chars - a.chars);
  }, [q, tag, level]);

  return (
    <div>
      <section className="relative overflow-hidden border-b border-line/[0.06]">
        <div className="aurora !h-[70%] !opacity-30">
          <span className="a" />
          <span className="b" />
        </div>
        <div className="container-x relative py-12 sm:py-16">
          <Link href="/learn" className="inline-flex items-center gap-1.5 text-[11px] text-muted/55 hover:text-ink">
            <ArrowLeft size={12} />
            {pick({ zh: "返回学习目录", en: "Back to roadmap" })}
          </Link>
          <p className="eyebrow mt-5">
            <span className="inline-block h-1 w-1 rounded-full bg-accent" />
            {pick({ zh: "资源流", en: "Resource feed" })}
          </p>
          <h1 className="mt-3 text-[30px] font-semibold tracking-tight sm:text-[42px]">
            {pick({ zh: `${resourceStats.total} 篇知识库精选，按质量与兴趣排序。`, en: `${resourceStats.total} knowledge-base picks, ranked by quality and interest.` })}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            {pick({
              zh: "上游来自 WaytoAGI 等公开知识库与优质站点，经过正文抓取、去重、质量评分与主题标注；下游由推荐引擎按兴趣、水平与新鲜度分发。",
              en: "Crawled from WaytoAGI and other public sources, then normalized, deduplicated, scored and tagged. The feed ranks by interest, level and freshness.",
            })}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-2 text-[10.5px] text-muted/55">
            <span className="chip !text-[10px]">
              <Rss size={10} />
              {pick({ zh: `${resourceStats.sources} 个来源`, en: `${resourceStats.sources} sources` })}
            </span>
            <span className="chip !text-[10px]">
              <Sparkles size={10} />
              {pick({ zh: `约 ${Math.round(resourceStats.chars / 1000)} 千字`, en: `~${Math.round(resourceStats.chars / 1000)}k chars` })}
            </span>
          </div>
        </div>
      </section>

      <div className="container-x py-8 sm:py-10">
        <div className="flex flex-col gap-3 rounded-lg border border-line/[0.08] bg-panel/35 p-4 sm:flex-row sm:items-center">
          <div className="relative min-w-0 flex-1">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted/40" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={pick({ zh: "搜索标题、摘要或标签…", en: "Search title, summary or tag..." })}
              className="field !py-2 !pl-8 !text-[12px]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <Filter size={11} className="text-muted/35" />
            <button
              onClick={() => setLevel(0)}
              className={`rounded-full border px-2.5 py-1 text-[10.5px] ${level === 0 ? "border-accent/35 bg-accent/10 text-ink" : "border-line/[0.1] text-muted/55"}`}
            >
              {pick({ zh: "全部", en: "All" })}
            </button>
            {LEVELS.slice(1).map((l) => (
              <button
                key={l.id}
                onClick={() => setLevel(l.id)}
                className={`rounded-full border px-2.5 py-1 text-[10.5px] ${level === l.id ? "border-accent/35 bg-accent/10 text-ink" : "border-line/[0.1] text-muted/55"}`}
              >
                {pick({ zh: l.zh, en: l.en })}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <button
            onClick={() => setTag("")}
            className={`rounded-full border px-2.5 py-1 text-[10px] ${tag === "" ? "border-accent/30 text-accent" : "border-line/[0.08] text-muted/45"}`}
          >
            {pick({ zh: "全部主题", en: "All topics" })}
          </button>
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(tag === t ? "" : t)}
              className={`rounded-full border px-2.5 py-1 text-[10px] ${tag === t ? "border-accent/30 bg-accent/10 text-accent" : "border-line/[0.08] text-muted/45 hover:text-ink"}`}
            >
              {t}
            </button>
          ))}
        </div>

        <p className="mt-4 text-[10.5px] text-muted/40">
          {pick({ zh: `共 ${list.length} 篇`, en: `${list.length} items` })}
        </p>

        <div className="mt-3 space-y-2">
          {list.map((r) => (
            <article key={r.id} className="group rounded-lg border border-line/[0.08] bg-panel/35 p-4 transition-colors hover:border-accent/25 sm:p-5">
              <div className="flex flex-wrap items-center gap-2 text-[9.5px] uppercase tracking-[0.12em] text-muted/40">
                <span>{r.source}</span>
                <span>·</span>
                <span>{r.format}</span>
                <span>·</span>
                <span>{r.level === 1 ? pick({ zh: "入门", en: "Starter" }) : r.level === 2 ? pick({ zh: "进阶", en: "Intermediate" }) : pick({ zh: "深度", en: "Deep" })}</span>
                <span className="ml-auto normal-case tracking-normal text-muted/30">
                  {Math.max(1, Math.round(r.chars / 400))} min · {r.quality}
                </span>
              </div>
              <Link
                href={`/resources/${r.id}`}
                onClick={() => recordView(r.id)}
                className="mt-2 block text-[16px] font-medium leading-snug tracking-tight hover:text-accent sm:text-[18px]"
              >
                {r.title}
              </Link>
              <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed text-muted/60">{r.summary}</p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {r.tags.map((t) => (
                  <span key={t} className="rounded-full bg-line/[0.06] px-2 py-0.5 text-[9.5px] text-muted/55">
                    {t}
                  </span>
                ))}
                <Link
                  href={`/resources/${r.id}`}
                  onClick={() => recordView(r.id)}
                  className="ml-auto inline-flex items-center gap-1 text-[10.5px] text-accent"
                >
                  {pick({ zh: "站内阅读", en: "Read here" })}
                  <ArrowRight size={11} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {list.length === 0 && (
          <p className="mt-10 text-center text-[12px] text-muted/45">
            {pick({ zh: "没有匹配的资源，换个关键词。", en: "No matches. Try another keyword." })}
          </p>
        )}
      </div>
    </div>
  );
}
