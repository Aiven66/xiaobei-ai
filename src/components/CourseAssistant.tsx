"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MessageCircle, Send, Sparkles, X } from "lucide-react";
import type { CourseLesson } from "@/data/course";
import { rankCourse } from "@/data/course";
import { useApp } from "./Providers";

const SUGGESTIONS = [
  { zh: "从哪开始学？", en: "Where should I start?" },
  { zh: "RAG 是什么？", en: "What is RAG?" },
  { zh: "怎么写出好 Prompt？", en: "How do I write a good prompt?" },
];

export function CourseAssistant() {
  const { pick, lang } = useApp();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [asked, setAsked] = useState("");
  const [results, setResults] = useState<{ lesson: CourseLesson; snippet: string }[]>([]);

  const ask = (text: string) => {
    const query = text.trim();
    if (!query) return;
    setQ(query);
    setAsked(query);
    const normalized = /开始|入门|零基础/.test(query) ? "学习路径" : query;
    setResults(rankCourse(normalized, lang).slice(0, 3));
  };

  return (
    <>
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-canvas/95 px-4 py-2.5 text-[12px] font-medium text-ink shadow-lg backdrop-blur transition-colors hover:border-accent/60"
        aria-label={pick({ zh: "问课程助教", en: "Ask the course assistant" })}
      >
        <MessageCircle size={15} className="text-accent" />
        {pick({ zh: "问助教", en: "Ask" })}
      </button>

      {open && (
        <div className="fixed bottom-20 right-4 z-40 flex max-h-[70vh] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-xl border border-line/[0.12] bg-canvas shadow-2xl">
          <div className="flex items-start justify-between gap-2 border-b border-line/[0.08] px-4 py-3">
            <div>
              <p className="flex items-center gap-1.5 text-[12px] font-semibold">
                <Sparkles size={12} className="text-accent" />
                {pick({ zh: "课程助教 Beta", en: "Course assistant Beta" })}
              </p>
              <p className="mt-1 text-[10px] leading-relaxed text-muted/55">
                {pick({
                  zh: "只检索站内 62 篇课程，不联网、不编造。",
                  en: "Searches the 62 in-platform lessons only. No web, no making things up.",
                })}
              </p>
            </div>
            <button onClick={() => setOpen(false)} className="text-muted/50 hover:text-ink" aria-label="Close">
              <X size={15} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-3">
            {!asked ? (
              <div className="space-y-1.5">
                <p className="text-[10.5px] text-muted/55">
                  {pick({ zh: "可以这样问：", en: "Try asking:" })}
                </p>
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s.en}
                    onClick={() => ask(pick(s))}
                    className="block w-full rounded-lg border border-line/[0.08] px-3 py-2 text-left text-[11.5px] text-muted/80 transition-colors hover:border-accent/25 hover:text-ink"
                  >
                    {pick(s)}
                  </button>
                ))}
              </div>
            ) : (
              <div>
                <p className="mb-2 text-[10.5px] text-muted/50">
                  {pick({ zh: `关于「${asked}」`, en: `About "${asked}"` })}
                </p>
                {results.length === 0 ? (
                  <p className="rounded-lg border border-line/[0.08] px-3 py-3 text-[11.5px] leading-relaxed text-muted/70">
                    {pick({
                      zh: "课程里没有直接讲到。换个关键词，或去搜索页查全文。",
                      en: "The lessons do not cover this directly. Try another keyword or full-text search.",
                    })}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {results.map(({ lesson: l, snippet }) => (
                      <Link
                        key={l.id}
                        href={`/learn?l=${l.id}`}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg border border-line/[0.08] p-3 transition-colors hover:border-accent/25"
                      >
                        <p className="flex items-start gap-1.5 text-[12px] font-medium leading-snug">
                          <span className="min-w-0 flex-1">{pick(l.title)}</span>
                          <ArrowUpRight size={11} className="mt-0.5 shrink-0 text-muted/30" />
                        </p>
                        <p className="mt-1 line-clamp-2 text-[10.5px] leading-relaxed text-muted/60">{snippet}</p>
                      </Link>
                    ))}
                  </div>
                )}
                <p className="mt-3 text-[9.5px] leading-relaxed text-muted/40">
                  {pick({
                    zh: "助教只做课程检索，不替代判断。关键结论请回到正文核对。",
                    en: "This is retrieval, not judgment. Verify key claims in the lesson.",
                  })}
                </p>
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(q);
            }}
            className="flex items-center gap-2 border-t border-line/[0.08] px-3 py-2.5"
          >
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder={pick({ zh: "问一个课程内的问题…", en: "Ask about the lessons..." })}
              className="field !py-2 !text-[11.5px]"
            />
            <button type="submit" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-white" aria-label="Send">
              <Send size={13} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
