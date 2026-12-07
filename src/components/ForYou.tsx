"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, RefreshCw, Rss, Sparkles, X } from "lucide-react";
import { useApp } from "./Providers";
import { useProgress } from "./useProgress";
import { useLearning } from "./useLearning";
import { useFeed } from "./useFeed";
import { INTEREST_OPTIONS, recommendFeed } from "@/lib/recommend";

export function ForYou({ limit = 6 }: { limit?: number }) {
  const { pick } = useApp();
  const { done } = useProgress();
  const { favorites, notes } = useLearning();
  const { interests, seen, saved, hidden, seed, ready, toggleInterest, setInterests, recordView, hide, shuffle } = useFeed();
  const [managing, setManaging] = useState(false);

  const profile = useMemo(() => {
    const level = done.size < 6 ? 1 : done.size < 24 ? 2 : 3;
    return {
      interests,
      level: level as 1 | 2 | 3,
      seen,
      saved: [...saved, ...favorites, ...Object.keys(notes)],
      completed: [...done],
      recentTags: interests,
    };
  }, [interests, done, seen, saved, favorites, notes]);

  const items = useMemo(
    () => recommendFeed(profile, limit + hidden.length, seed).filter((i) => !hidden.includes(i.id)).slice(0, limit),
    [profile, limit, seed, hidden],
  );

  const levelLabel = (l: 1 | 2 | 3) =>
    l === 1 ? pick({ zh: "入门", en: "Starter" }) : l === 2 ? pick({ zh: "进阶", en: "Intermediate" }) : pick({ zh: "深度", en: "Deep" });

  return (
    <section className="mt-8 rounded-lg border border-line/[0.09] bg-panel/35 p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            <Sparkles size={11} />
            {pick({ zh: "为你推荐", en: "For you" })}
          </p>
          <h2 className="mt-1.5 text-[20px] tracking-tight sm:text-[23px]">
            {pick({ zh: "一份会越用越懂你的 AI 学习流", en: "An AI learning feed that learns what you need" })}
          </h2>
          <p className="mt-1 text-[11.5px] leading-relaxed text-muted/60">
            {pick({
              zh: "根据你的兴趣、学习进度与收藏实时排序；每次换一批都会探索新主题。",
              en: "Ranked by your interests, progress and saves. Each refresh explores new topics.",
            })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => setManaging((v) => !v)} className="btn btn-ghost !px-3 !py-2 text-[11px]">
            {pick({ zh: "兴趣", en: "Interests" })}
          </button>
          <button onClick={shuffle} className="btn btn-ghost !px-3 !py-2 text-[11px]">
            <RefreshCw size={12} />
            {pick({ zh: "换一批", en: "Refresh" })}
          </button>
        </div>
      </div>

      {(managing || interests.length === 0) && (
        <div className="mt-4 rounded-lg border border-line/[0.07] bg-canvas/35 p-3.5">
          <p className="text-[10.5px] text-muted/55">
            {pick({ zh: "选 3–5 个你最想学的方向，推荐会立刻变化：", en: "Pick 3–5 directions and the feed updates instantly:" })}
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {INTEREST_OPTIONS.map((tag) => {
              const on = interests.includes(tag);
              return (
                <button
                  key={tag}
                  onClick={() => toggleInterest(tag)}
                  className={`rounded-full border px-2.5 py-1 text-[10.5px] transition-colors ${
                    on ? "border-accent/40 bg-accent/10 text-accent" : "border-line/[0.1] text-muted/60 hover:text-ink"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
            {interests.length === 0 && (
              <button
                onClick={() => setInterests(["学习", "Agent", "写作"])}
                className="rounded-full border border-accent/30 px-2.5 py-1 text-[10.5px] text-accent"
              >
                {pick({ zh: "不知道，先给我基础路线", en: "Start me with the basics" })}
              </button>
            )}
          </div>
        </div>
      )}

      {!ready ? (
        <p className="mt-5 text-[11px] text-muted/45">{pick({ zh: "正在生成推荐…", en: "Building your feed..." })}</p>
      ) : items.length === 0 ? (
        <p className="mt-5 text-[11px] text-muted/45">{pick({ zh: "先选一个兴趣，推荐马上出现。", en: "Pick one interest to start." })}</p>
      ) : (
        <div className="mt-5 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <article
              key={item.id}
              className="group relative flex flex-col rounded-lg border border-line/[0.08] bg-canvas/40 p-3.5 transition-colors hover:border-accent/25"
            >
              <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.12em] text-muted/40">
                {item.kind === "resource" ? <Rss size={9} /> : <BookOpen size={9} />}
                <span>{item.source}</span>
                <span>·</span>
                <span>{item.format}</span>
                <span className="ml-auto rounded-full border border-line/[0.1] px-1.5 py-0.5 text-[8.5px] normal-case tracking-normal">
                  {levelLabel(item.level)}
                </span>
              </div>
              <Link
                href={item.href}
                onClick={() => recordView(item.id)}
                className="mt-2 line-clamp-2 text-[13px] font-medium leading-snug text-ink hover:text-accent"
              >
                {item.title}
              </Link>
              <p className="mt-1.5 line-clamp-2 text-[10.5px] leading-relaxed text-muted/55">{item.desc}</p>
              <div className="mt-auto flex items-center justify-between gap-2 pt-3">
                <span className="rounded-full bg-accent/[0.07] px-2 py-0.5 text-[9px] text-accent/90">{pick(item.reason)}</span>
                <Link
                  href={item.href}
                  onClick={() => recordView(item.id)}
                  className="inline-flex items-center gap-0.5 text-[10px] text-muted/50 transition-colors hover:text-accent"
                >
                  {pick({ zh: "去读", en: "Read" })}
                  <ArrowRight size={10} />
                </Link>
              </div>
              <button
                onClick={() => hide(item.id)}
                className="absolute right-2 top-2 grid h-5 w-5 place-items-center rounded-full text-muted/20 opacity-0 transition-opacity hover:text-accent group-hover:opacity-100"
                aria-label={pick({ zh: "不感兴趣", en: "Not interested" })}
              >
                <X size={11} />
              </button>
            </article>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between">
        <Link href="/discover" className="inline-flex items-center gap-1 text-[11px] text-accent">
          {pick({ zh: "进入个性化发现流", en: "Open the discovery feed" })}
          <ArrowRight size={11} />
        </Link>
        <span className="text-[9.5px] text-muted/35">
          {pick({ zh: "点击卡片即记录阅读行为，推荐会随之调整", en: "Clicks train the feed" })}
        </span>
      </div>
    </section>
  );
}
