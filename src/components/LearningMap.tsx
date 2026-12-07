"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight, Award, BookOpen, Check, Flame, Lock, Sparkles, Target, Trophy } from "lucide-react";
import { useApp } from "./Providers";
import { useLearning, todayKey } from "./useLearning";
import { useProgress } from "./useProgress";
import type { LText } from "@/lib/types";

export interface MapLesson {
  id: string;
  title: LText;
  tag: LText;
  duration?: string;
}

export interface MapStage {
  id: string;
  num: LText;
  title: LText;
  desc: LText;
  color: string;
  outcome?: LText;
  lessons: MapLesson[];
}

const DAILY_GOAL = 15;

export function LearningMap({ stages }: { stages: MapStage[] }) {
  const { pick } = useApp();
  const { done, ready } = useProgress();
  const { streak, quizCount, quizAvg, projectsDone, favorites, notes, activity } = useLearning();

  const xp = done.size * 12 + quizCount * 6 + projectsDone * 60 + Object.keys(notes).length * 4 + favorites.length * 2;
  const level = 1 + Math.floor(xp / 300);
  const levelXp = xp % 300;
  const today = activity[todayKey()] ?? { lessons: 0, quizzes: 0, projects: 0, minutes: 0 };
  const goalPct = Math.min(1, today.minutes / DAILY_GOAL);

  const stageStates = useMemo(() => {
    let prevRatio = 1;
    return stages.map((stage, index) => {
      const total = stage.lessons.length;
      const finished = stage.lessons.filter((l) => done.has(l.id)).length;
      const unlocked = index === 0 || prevRatio >= 0.5;
      const currentId = stage.lessons.find((l) => !done.has(l.id))?.id;
      const ratio = total ? finished / total : 0;
      prevRatio = ratio;
      return { stage, finished, total, unlocked, currentId, ratio };
    });
  }, [stages, done]);

  const totalLessons = stages.reduce((s, st) => s + st.lessons.length, 0);

  const badges = [
    { id: "first", icon: Sparkles, label: pick({ zh: "第一步", en: "First step" }), ok: done.size >= 1 },
    { id: "streak3", icon: Flame, label: pick({ zh: "连续 3 天", en: "3-day streak" }), ok: streak >= 3 },
    { id: "streak7", icon: Flame, label: pick({ zh: "连续 7 天", en: "7-day streak" }), ok: streak >= 7 },
    { id: "ten", icon: BookOpen, label: pick({ zh: "完成 10 课", en: "10 lessons" }), ok: done.size >= 10 },
    { id: "thirty", icon: Trophy, label: pick({ zh: "完成 30 课", en: "30 lessons" }), ok: done.size >= 30 },
    { id: "project", icon: Target, label: pick({ zh: "提交一个项目", en: "Ship a project" }), ok: projectsDone >= 1 },
    { id: "quiz", icon: Award, label: pick({ zh: "自测 80+", en: "Quiz 80+" }), ok: quizCount >= 3 && quizAvg >= 80 },
    { id: "save5", icon: Sparkles, label: pick({ zh: "收藏 5 篇", en: "Save 5 reads" }), ok: favorites.length >= 5 },
  ];

  return (
    <div className="container-x pb-24 pt-10 sm:pt-14">
      <p className="mono flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-accent">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        {pick({ zh: "学习地图 · 一关一关走", en: "Learning map · one level at a time" })}
      </p>
      <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-[38px] leading-[1.06] tracking-[-0.02em] sm:text-[56px]">
            {pick({ zh: "把学习，走成", en: "Turn learning into" })}
            <span className="text-accent">{pick({ zh: "一条路。", en: "a journey." })}</span>
          </h1>
          <p className="mt-4 max-w-xl text-[13.5px] leading-relaxed text-muted/85">
            {pick({
              zh: `${stages.length} 个章节、${totalLessons} 个关卡。完成当前章节的 50% 解锁下一章，每读完一课都会积累 XP。`,
              en: `${stages.length} chapters, ${totalLessons} levels. Finish 50% of a chapter to unlock the next. Every lesson earns XP.`,
            })}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/discover" className="btn btn-ghost !px-4 !py-2 text-[12px]">
            {pick({ zh: "去发现内容", en: "Discover" })}
          </Link>
          <Link href="/learn" className="btn btn-primary !px-4 !py-2 text-[12px]">
            {pick({ zh: "课程目录", en: "Catalog" })}
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      <section className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line/[0.1] bg-line/[0.1] lg:grid-cols-4">
        <div className="bg-panel/70 p-5">
          <p className="mono text-[8.5px] uppercase tracking-[0.18em] text-muted/45">{pick({ zh: "等级", en: "Level" })}</p>
          <div className="mt-2 flex items-end gap-2">
            <span className="font-display text-[34px] leading-none">Lv.{level}</span>
            <span className="mono pb-1 text-[9px] text-muted/40">{levelXp}/300</span>
          </div>
          <div className="mt-3 h-1 overflow-hidden rounded-full bg-line/[0.1]">
            <div className="h-full bg-accent transition-all duration-700" style={{ width: `${(levelXp / 300) * 100}%` }} />
          </div>
        </div>

        <div className="bg-panel/70 p-5">
          <p className="mono text-[8.5px] uppercase tracking-[0.18em] text-muted/45">{pick({ zh: "总经验", en: "Total XP" })}</p>
          <div className="mt-2 font-display text-[34px] leading-none">{xp}</div>
          <p className="mono mt-3 text-[9px] text-muted/40">
            {done.size} {pick({ zh: "课", en: "lessons" })} · {projectsDone} {pick({ zh: "项目", en: "projects" })}
          </p>
        </div>

        <div className="bg-panel/70 p-5">
          <p className="mono text-[8.5px] uppercase tracking-[0.18em] text-muted/45">{pick({ zh: "连续学习", en: "Streak" })}</p>
          <div className="mt-2 flex items-end gap-2">
            <span className="font-display text-[34px] leading-none">{streak}</span>
            <Flame size={18} className={streak > 0 ? "mb-1 text-accent" : "mb-1 text-muted/25"} />
          </div>
          <p className="mono mt-3 text-[9px] text-muted/40">{pick({ zh: "天", en: "days" })}</p>
        </div>

        <div className="flex items-center gap-4 bg-panel/70 p-5">
          <div
            className="grid h-[62px] w-[62px] shrink-0 place-items-center rounded-full p-[5px]"
            style={{
              background: `conic-gradient(rgb(var(--accent)) ${goalPct * 360}deg, rgb(var(--line) / 0.12) 0deg)`,
            }}
          >
            <div className="grid h-full w-full place-items-center rounded-full bg-panel">
              <span className="mono text-[11px]">{today.minutes}</span>
            </div>
          </div>
          <div>
            <p className="mono text-[8.5px] uppercase tracking-[0.18em] text-muted/45">{pick({ zh: "今日目标", en: "Daily goal" })}</p>
            <p className="mt-1.5 text-[13px]">
              {today.minutes >= DAILY_GOAL
                ? pick({ zh: "已完成，明天见", en: "Goal reached" })
                : pick({ zh: `还差 ${DAILY_GOAL - today.minutes} 分钟`, en: `${DAILY_GOAL - today.minutes} min left` })}
            </p>
            <p className="mono mt-1 text-[9px] text-muted/40">{DAILY_GOAL} min</p>
          </div>
        </div>
      </section>

      <section className="mt-6 flex flex-wrap items-center gap-2">
        <span className="mono mr-1 text-[9px] uppercase tracking-[0.18em] text-muted/40">
          {pick({ zh: "成就", en: "Badges" })}
        </span>
        {badges.map((b) => (
          <span
            key={b.id}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] transition-colors ${
              b.ok ? "border-accent/35 bg-accent/10 text-accent" : "border-line/[0.12] text-muted/35"
            }`}
          >
            <b.icon size={11} />
            {b.label}
          </span>
        ))}
      </section>

      <div className="mt-10 space-y-4">
        {stageStates.map(({ stage, finished, total, unlocked, currentId, ratio }) => {
          const complete = finished === total;
          return (
            <section
              key={stage.id}
              className={`relative overflow-hidden rounded-lg border p-5 transition-colors sm:p-6 ${
                unlocked ? "border-line/[0.12] bg-panel/35" : "border-line/[0.07] bg-panel/20"
              }`}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full blur-3xl"
                style={{ background: `radial-gradient(circle, ${stage.color}22, transparent 70%)` }}
              />
              <div className="relative flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="mono flex items-center gap-2 text-[9px] uppercase tracking-[0.18em] text-muted/45">
                    <span style={{ color: stage.color }}>{pick(stage.num)}</span>
                    {complete && (
                      <span className="inline-flex items-center gap-1 text-accent">
                        <Trophy size={10} /> {pick({ zh: "章节通关", en: "Cleared" })}
                      </span>
                    )}
                    {!unlocked && (
                      <span className="inline-flex items-center gap-1">
                        <Lock size={9} /> {pick({ zh: "完成上一章 50% 解锁", en: "Clear 50% of previous" })}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-2 text-[21px] tracking-tight sm:text-[25px]">{pick(stage.title)}</h2>
                  <p className="mt-1 max-w-2xl text-[11.5px] leading-relaxed text-muted/60">{pick(stage.desc)}</p>
                </div>
                <div className="mono shrink-0 text-right text-[10px] text-muted/50">
                  <div className="text-[16px] text-ink">
                    {finished}
                    <span className="text-[10px] text-muted/40">/{total}</span>
                  </div>
                  <div className="mt-1">{Math.round(ratio * 100)}%</div>
                </div>
              </div>

              <div className="relative mt-4 h-[3px] overflow-hidden rounded-full bg-line/[0.09]">
                <div className="h-full transition-all duration-700" style={{ width: `${ratio * 100}%`, background: stage.color }} />
              </div>

              <div className="relative mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-6">
                {stage.lessons.map((lesson) => {
                  const isDone = done.has(lesson.id);
                  const isCurrent = unlocked && !isDone && lesson.id === currentId;
                  const isLocked = !unlocked;
                  return (
                    <Link
                      key={lesson.id}
                      href={isLocked ? "/map" : `/learn?l=${lesson.id}`}
                      aria-disabled={isLocked}
                      className={`group relative flex flex-col items-center gap-2 rounded-lg p-2 text-center transition-transform ${
                        isLocked ? "cursor-not-allowed opacity-40" : "hover:-translate-y-0.5"
                      }`}
                    >
                      <span
                        className={`relative grid h-[54px] w-[54px] place-items-center rounded-full border-2 transition-all duration-300 ${
                          isDone
                            ? "border-transparent text-[#140c07]"
                            : isCurrent
                              ? "border-accent bg-accent/10 text-accent"
                              : isLocked
                                ? "border-line/20 text-muted/40"
                                : "border-line/25 text-muted/70 group-hover:border-accent/60 group-hover:text-accent"
                        }`}
                        style={isDone ? { background: stage.color } : undefined}
                      >
                        {isDone ? <Check size={20} /> : isLocked ? <Lock size={16} /> : <BookOpen size={17} />}
                        {isCurrent && (
                          <span className="absolute -inset-[5px] animate-ping rounded-full border border-accent/40" />
                        )}
                      </span>
                      <span className={`line-clamp-2 text-[10.5px] leading-snug ${isDone ? "text-muted/55" : "text-ink/85"}`}>
                        {pick(lesson.title)}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {!ready && (
        <p className="mono mt-8 text-center text-[10px] uppercase tracking-[0.16em] text-muted/35">
          {pick({ zh: "正在载入你的进度…", en: "Loading your progress..." })}
        </p>
      )}
    </div>
  );
}
