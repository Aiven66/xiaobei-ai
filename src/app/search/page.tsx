"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, BookOpen, Search as SearchIcon, Users, X } from "lucide-react";
import { useApp } from "@/components/Providers";
import { searchLessons } from "@/data/curriculum";
import { stages } from "@/data/stages";
import { creators, platformMeta } from "@/data/creators";

const suggestions = ["提示词", "RAG", "Agent", "AI 绘画", "大模型", "自动化"];

export default function SearchPage() {
  const { t, pick, lang } = useApp();
  const [q, setQ] = useState("");

  const keyword = q.trim();

  const lessonResults = useMemo(
    () => (keyword ? searchLessons(keyword, lang).slice(0, 20) : []),
    [keyword, lang],
  );

  const creatorResults = useMemo(() => {
    if (!keyword) return [];
    const kw = keyword.toLowerCase();
    return creators.filter((c) => {
      const hay = [c.name, c.handle, ...c.tags, c.reason.zh, c.reason.en].join(" ").toLowerCase();
      return hay.includes(kw);
    });
  }, [keyword]);

  return (
    <div className="container-x py-14 sm:py-20">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow justify-center">
          <span className="inline-block h-1 w-1 rounded-full bg-accent" />
          {t("nav.search")}
        </p>
        <h1 className="mt-4 text-[30px] font-semibold tracking-tight sm:text-[40px]">{t("search.title")}</h1>

        <div className="relative mt-7">
          <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted/50" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={t("search.placeholder")}
            className="field !rounded-2xl !py-4 !pl-12 !pr-11 text-[15px] shadow-sm"
            autoFocus
          />
          {q && (
            <button
              onClick={() => setQ("")}
              className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted/60 hover:bg-line/[0.08] hover:text-ink"
              aria-label={t("common.close")}
            >
              <X size={14} />
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="text-[11px] text-muted/50">{t("search.hint")}</span>
          {suggestions.map((s) => (
            <button
              key={s}
              onClick={() => setQ(s)}
              className="rounded-full border border-line/[0.08] px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-accent/30 hover:text-ink"
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {keyword && lessonResults.length === 0 && creatorResults.length === 0 && (
        <p className="mt-16 text-center text-sm text-muted">{t("search.empty")}</p>
      )}

      {lessonResults.length > 0 && (
        <section className="mx-auto mt-14 max-w-3xl">
          <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            <BookOpen size={13} />
            {t("search.lessons")}
            <span className="text-muted/40">{lessonResults.length}</span>
          </h2>
          <div className="mt-4 space-y-2">
            {lessonResults.map((l) => {
              const stage = stages.find((s) => s.slug === l.stage);
              return (
                <Link
                  key={l.slug}
                  href={`/learn/${l.slug}`}
                  className="group flex items-center gap-3 rounded-xl border border-line/[0.08] bg-panel/45 px-4 py-3.5 transition-all hover:border-accent/25 hover:bg-panel/70"
                >
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-[10px] font-semibold"
                    style={{ color: stage?.accent, background: `${stage?.accent}12` }}
                  >
                    {stage ? pick(stage.title).slice(0, 2) : ""}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3 className="truncate text-sm font-medium tracking-tight group-hover:text-accent">
                      {pick(l.title)}
                    </h3>
                    <p className="mt-0.5 truncate text-[11.5px] text-muted/60">{pick(l.summary)}</p>
                  </div>
                  <span className="hidden shrink-0 text-[11px] text-muted/45 sm:block">
                    {l.minutes} {t("learn.minutes")}
                  </span>
                  <ArrowRight size={14} className="shrink-0 text-muted/25 transition-all group-hover:translate-x-0.5 group-hover:text-accent" />
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {creatorResults.length > 0 && (
        <section className="mx-auto mt-12 max-w-3xl">
          <h2 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            <Users size={13} />
            {t("search.creators")}
            <span className="text-muted/40">{creatorResults.length}</span>
          </h2>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {creatorResults.map((c) => (
              <a
                key={c.id}
                href={c.url}
                target="_blank"
                rel="noreferrer"
                className="group flex items-start gap-3 rounded-xl border border-line/[0.08] bg-panel/45 px-4 py-3.5 transition-all hover:border-accent/25 hover:bg-panel/70"
              >
                <span
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold"
                  style={{ background: `${c.color}16`, color: c.color }}
                >
                  {c.name.slice(0, 1)}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-medium tracking-tight group-hover:text-accent">{c.name}</h3>
                  <p className="mt-0.5 truncate text-[11px] text-muted/60">
                    {pick(platformMeta[c.platform].label)} · {c.tags.join(" / ")}
                  </p>
                </div>
                <span className="shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-bold" style={{ color: c.color, background: `${c.color}14` }}>
                  {c.tier}
                </span>
              </a>
            ))}
          </div>
        </section>
      )}

      {!keyword && (
        <div className="mx-auto mt-16 max-w-xl rounded-2xl border border-line/[0.08] bg-panel/35 px-6 py-10 text-center">
          <p className="text-xs leading-relaxed text-muted/60">
            {pick({
              zh: "搜索覆盖全部课程标题、摘要、标签与口碑博主信息。",
              en: "Search covers every lesson title, summary, tag and creator profile.",
            })}
          </p>
        </div>
      )}
    </div>
  );
}
