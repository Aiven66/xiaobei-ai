"use client";

import { useEffect, useMemo, useState } from "react";
import { Brain, Check, RotateCcw, X } from "lucide-react";
import type { LText } from "@/lib/types";
import { useApp } from "./Providers";
import { useLearning } from "./useLearning";

export function LessonQuiz({ lessonId, keyPoints }: { lessonId: string; keyPoints: LText[] }) {
  const { pick } = useApp();
  const { quiz, recordQuiz } = useLearning();
  const existing = quiz[lessonId];
  const [phase, setPhase] = useState<"prompt" | "rate" | "done">(existing ? "done" : "prompt");
  const [ratings, setRatings] = useState<Record<number, "yes" | "no">>({});

  useEffect(() => {
    setPhase(quiz[lessonId] ? "done" : "prompt");
    setRatings({});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const missed = useMemo(
    () => keyPoints.map((_, i) => i).filter((i) => ratings[i] === "no"),
    [keyPoints, ratings],
  );
  const allRated = keyPoints.length > 0 && keyPoints.every((_, i) => ratings[i]);

  if (!keyPoints.length) return null;

  const start = () => {
    setRatings({});
    setPhase("rate");
  };

  const submit = () => {
    if (!allRated) return;
    const score = keyPoints.length - missed.length;
    recordQuiz(lessonId, score, keyPoints.length, missed);
    setPhase("done");
  };

  const score = existing ? existing.score : keyPoints.length - missed.length;
  const total = existing ? existing.total : keyPoints.length;

  return (
    <section className="mt-8 rounded-lg border border-accent/20 bg-accent/[0.04] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            <Brain size={12} />
            {pick({ zh: "课后自测 · 主动回忆", en: "Self-check · active recall" })}
          </p>
          <h2 className="mt-2 text-[18px] tracking-tight">
            {pick({ zh: "合上正文，你能说出这 3 个要点吗？", en: "Can you recall these 3 points without the text?" })}
          </h2>
        </div>
        {phase === "done" && existing && (
          <span className="rounded-full border border-accent/25 px-3 py-1 text-[11px] text-accent">
            {existing.score}/{existing.total} · {Math.round((existing.score / Math.max(1, existing.total)) * 100)}%
          </span>
        )}
      </div>

      {phase === "prompt" && (
        <>
          <p className="mt-3 text-[13px] leading-relaxed text-muted/80">
            {pick({
              zh: "先别往下翻。用自己的话复述本节最重要的三个判断，想好后展开对照。",
              en: "Don't scroll back. Restate the three most important judgments in your own words, then reveal.",
            })}
          </p>
          <button onClick={start} className="btn btn-primary mt-4 text-xs">
            {pick({ zh: "开始自测", en: "Start self-check" })}
          </button>
        </>
      )}

      {phase === "rate" && (
        <>
          <p className="mt-3 text-[12px] leading-relaxed text-muted/65">
            {pick({
              zh: "逐条对照：刚才说到了就点“记住了”，没说到或说不清就点“没记住”。",
              en: "For each point, mark remembered if you said it, missed if you could not.",
            })}
          </p>
          <ul className="mt-4 space-y-2.5">
            {keyPoints.map((k, i) => (
              <li key={i} className="rounded-lg border border-line/[0.08] bg-panel/45 p-3.5">
                <div className="flex gap-2.5">
                  <span className="mono mt-0.5 shrink-0 text-[10px] text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <p className="flex-1 text-[12.5px] leading-relaxed text-muted/85">{pick(k)}</p>
                </div>
                <div className="mt-2.5 flex gap-2 pl-7">
                  <button
                    onClick={() => setRatings((r) => ({ ...r, [i]: "yes" }))}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] transition-colors ${
                      ratings[i] === "yes"
                        ? "border-accent2/40 bg-accent2/10 text-accent2"
                        : "border-line/[0.12] text-muted/60 hover:text-ink"
                    }`}
                  >
                    <Check size={10} />
                    {pick({ zh: "记住了", en: "Remembered" })}
                  </button>
                  <button
                    onClick={() => setRatings((r) => ({ ...r, [i]: "no" }))}
                    className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[10.5px] transition-colors ${
                      ratings[i] === "no"
                        ? "border-accent/40 bg-accent/10 text-accent"
                        : "border-line/[0.12] text-muted/60 hover:text-ink"
                    }`}
                  >
                    <X size={10} />
                    {pick({ zh: "没记住", en: "Missed" })}
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <button
            onClick={submit}
            disabled={!allRated}
            className="btn btn-primary mt-4 text-xs disabled:cursor-not-allowed disabled:opacity-40"
          >
            {pick({ zh: "提交自测", en: "Submit" })}
          </button>
        </>
      )}

      {phase === "done" && (
        <div className="mt-3">
          <p className="text-[13px] leading-relaxed text-muted/80">
            {score / Math.max(1, total) >= 0.8
              ? pick({
                  zh: `这节掌握得不错（${score}/${total}）。下一节可以继续推进。`,
                  en: `Solid recall (${score}/${total}). You can move on.`,
                })
              : pick({
                  zh: `还有 ${total - score} 个要点没记牢，已加入复习队列。建议 24 小时后再自测一次。`,
                  en: `${total - score} points need review and are queued. Retry within 24 hours.`,
                })}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <button onClick={start} className="btn btn-ghost text-xs">
              <RotateCcw size={12} />
              {pick({ zh: "重新自测", en: "Retry" })}
            </button>
            {existing && existing.missed.length > 0 && (
              <span className="inline-flex items-center rounded-full border border-accent/25 px-3 py-1.5 text-[10.5px] text-accent">
                {pick({ zh: `复习 ${existing.missed.length} 个要点`, en: `${existing.missed.length} to review` })}
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
