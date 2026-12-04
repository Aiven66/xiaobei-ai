"use client";

import { ArrowRight, CalendarDays, RotateCcw, Sparkles } from "lucide-react";
import { useApp } from "./Providers";
import { useLearning } from "./useLearning";
import { findLesson } from "@/data/course";
import { planByGoal, planGoalMap, planGoals, type PlanGoal } from "@/data/plan";

export function StudyPlanCard({ onStart, done }: { onStart: (id: string) => void; done: Set<string> }) {
  const { pick } = useApp();
  const { plan, savePlan, resetPlan } = useLearning();

  if (!plan) {
    return (
      <section className="mt-8 rounded-lg border border-line/[0.09] bg-panel/40 p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-2xl">
            <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
              <CalendarDays size={11} />
              {pick({ zh: "今天学什么", en: "What to learn today" })}
            </p>
            <h2 className="mt-2 text-[20px] tracking-tight sm:text-[23px]">
              {pick({ zh: "选一个目标，生成你的 7 天计划", en: "Pick a goal, get a 7-day plan" })}
            </h2>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted/70">
              {pick({
                zh: "不用先想清楚所有事。选一个最接近你现在需求的目标，我们每天只推一节。",
                en: "You don't need the whole plan. Pick the closest goal and we will recommend one lesson a day.",
              })}
            </p>
          </div>
        </div>
        <div className="mt-4 grid gap-2 sm:grid-cols-3">
          {planGoals.map((g) => (
            <button
              key={g.id}
              onClick={() => savePlan(g.id)}
              className="rounded-lg border border-line/[0.09] bg-canvas/40 p-3.5 text-left transition-colors hover:border-accent/30 hover:bg-accent/[0.03]"
            >
              <span className="flex items-center gap-1.5 text-[12.5px] font-medium">
                <Sparkles size={11} className="text-accent" />
                {pick(g.title)}
              </span>
              <span className="mt-1 block text-[10.5px] leading-relaxed text-muted/55">{pick(g.desc)}</span>
              <span className="mt-2 inline-flex items-center gap-1 text-[10px] text-accent">
                {pick({ zh: "选这个", en: "Choose" })}
                <ArrowRight size={10} />
              </span>
            </button>
          ))}
        </div>
      </section>
    );
  }

  const goal = planGoalMap.get(plan.goal as PlanGoal);
  const ids = planByGoal[plan.goal as PlanGoal] ?? [];
  const elapsed = Math.floor((Date.now() - new Date(plan.startedAt).getTime()) / 86_400_000);
  const day = Math.min(6, Math.max(0, elapsed));
  const pending = ids.find((id) => !done.has(id));
  const targetId = pending ?? ids[ids.length - 1];
  const lesson = targetId ? findLesson(targetId) : null;
  const completed = ids.filter((id) => done.has(id)).length;

  return (
    <section className="mt-8 rounded-lg border border-accent/20 bg-gradient-to-br from-accent/[0.06] to-accent2/[0.03] p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            <CalendarDays size={11} />
            {pick({ zh: `第 ${day + 1} 天 / 7 · ${goal ? pick(goal.title) : ""}`, en: `Day ${day + 1} of 7 · ${goal ? pick(goal.title) : ""}` })}
          </p>
          <h2 className="mt-2 text-[20px] leading-snug tracking-tight sm:text-[23px]">
            {lesson ? pick(lesson.title) : pick({ zh: "今天的课程", en: "Today's lesson" })}
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted/70">
            {lesson ? pick(lesson.desc) : pick({ zh: "从第一节开始。", en: "Start with the first lesson." })}
          </p>
        </div>
        {lesson && (
          <button onClick={() => onStart(lesson.id)} className="btn btn-primary shrink-0 text-xs">
            {completed === ids.length ? pick({ zh: "再复习一遍", en: "Review" }) : pick({ zh: "开始今天这一节", en: "Start today's lesson" })}
            <ArrowRight size={13} />
          </button>
        )}
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        {ids.map((id, i) => {
          const l = findLesson(id);
          const isDone = done.has(id);
          return (
            <button
              key={id}
              onClick={() => l && onStart(id)}
              title={l ? pick(l.navTitle) : id}
              className={`flex h-6 min-w-6 items-center justify-center rounded-full border px-2 text-[9.5px] tabular-nums transition-colors ${
                isDone
                  ? "border-accent2/40 bg-accent2/15 text-accent2"
                  : i === day && pending
                    ? "border-accent/50 bg-accent/10 text-accent"
                    : "border-line/[0.12] text-muted/50 hover:text-ink"
              }`}
            >
              {isDone ? "✓" : String(i + 1).padStart(2, "0")}
            </button>
          );
        })}
        <span className="ml-1 text-[10px] text-muted/45">
          {completed}/{ids.length}
        </span>
        <button
          onClick={resetPlan}
          className="ml-auto inline-flex items-center gap-1 text-[10px] text-muted/45 transition-colors hover:text-accent"
        >
          <RotateCcw size={10} />
          {pick({ zh: "换一个目标", en: "Change goal" })}
        </button>
      </div>
    </section>
  );
}
