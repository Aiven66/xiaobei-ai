"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Award, Check, Lock, Printer } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useProgress } from "@/components/useProgress";
import { useLearning } from "@/components/useLearning";

const LESSON_TARGET = 36;
const PROJECT_TARGET = 3;

export default function CertificatePage() {
  const { pick, user, userLoading } = useApp();
  const { done, ready } = useProgress();
  const { projectsDone, quizAvg } = useLearning();
  const [name, setName] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("xb-cert-name");
    if (saved) setName(saved);
    else if (user?.displayName) setName(user.displayName);
  }, [user]);

  const lessonCount = done.size;
  const lessonPct = Math.min(100, Math.round((lessonCount / LESSON_TARGET) * 100));
  const projectPct = Math.min(100, Math.round((projectsDone / PROJECT_TARGET) * 100));
  const eligible = lessonCount >= LESSON_TARGET && projectsDone >= PROJECT_TARGET;

  const code = useMemo(() => {
    const raw = `${name || "learner"}-${lessonCount}-${projectsDone}-${new Date().getFullYear()}`;
    let hash = 0;
    for (let i = 0; i < raw.length; i++) hash = (hash * 31 + raw.charCodeAt(i)) >>> 0;
    return `XB-${hash.toString(36).toUpperCase().padStart(6, "0").slice(0, 6)}`;
  }, [name, lessonCount, projectsDone]);

  const updateName = (v: string) => {
    setName(v);
    try {
      localStorage.setItem("xb-cert-name", v);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="container-x py-10 sm:py-14">
      <style>{`
        @media print {
          body * { visibility: hidden !important; }
          .cert-sheet, .cert-sheet * { visibility: visible !important; }
          .cert-sheet { position: absolute; left: 0; top: 0; width: 100%; border: none !important; box-shadow: none !important; }
          .no-print { display: none !important; }
          @page { size: A4 landscape; margin: 12mm; }
        }
      `}</style>

      <div className="no-print flex flex-wrap items-center justify-between gap-3">
        <Link href="/account" className="inline-flex items-center gap-1.5 text-[11px] text-muted/60 hover:text-ink">
          <ArrowLeft size={12} />
          {pick({ zh: "返回学习档案", en: "Back to profile" })}
        </Link>
        <p className="text-[10px] uppercase tracking-[0.16em] text-muted/40">
          {pick({ zh: "结业证书", en: "Certificate" })}
        </p>
      </div>

      <div className="no-print mx-auto mt-6 max-w-2xl">
        <h1 className="text-[26px] font-semibold tracking-tight sm:text-[32px]">
          {pick({ zh: "把完成的学习，变成一份可分享的证明。", en: "Turn completed learning into something shareable." })}
        </h1>
        <p className="mt-2 text-[12.5px] leading-relaxed text-muted/70">
          {pick({
            zh: `完成 ${LESSON_TARGET} 节课 + ${PROJECT_TARGET} 个实战项目后解锁。证书只基于你的真实学习记录，不靠付费购买。`,
            en: `Unlocks after ${LESSON_TARGET} lessons and ${PROJECT_TARGET} projects. It reflects real records, not a purchase.`,
          })}
        </p>
      </div>

      {!eligible && (
        <div className="no-print mx-auto mt-6 max-w-2xl rounded-lg border border-line/[0.09] bg-panel/40 p-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-muted/65">{pick({ zh: "课程进度", en: "Lessons" })}</span>
                <span className="tabular-nums text-muted/45">
                  {lessonCount}/{LESSON_TARGET}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line/10">
                <div className="h-full rounded-full bg-accent transition-all" style={{ width: `${lessonPct}%` }} />
              </div>
            </div>
            <div>
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-muted/65">{pick({ zh: "项目进度", en: "Projects" })}</span>
                <span className="tabular-nums text-muted/45">
                  {projectsDone}/{PROJECT_TARGET}
                </span>
              </div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line/10">
                <div className="h-full rounded-full bg-accent2 transition-all" style={{ width: `${projectPct}%` }} />
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link href="/learn" className="btn btn-primary text-xs">
              {pick({ zh: "继续学习", en: "Keep learning" })}
              <ArrowRight size={12} />
            </Link>
            <Link href="/projects" className="btn btn-ghost text-xs">
              {pick({ zh: "去做项目", en: "Open projects" })}
            </Link>
            <span className="inline-flex items-center gap-1.5 text-[10px] text-muted/45">
              <Lock size={11} />
              {pick({ zh: "还差一点", en: "Almost there" })}
            </span>
          </div>
        </div>
      )}

      {eligible && (
        <>
          <div className="no-print mx-auto mt-6 flex max-w-2xl flex-wrap items-center gap-2">
            <input
              value={name}
              onChange={(e) => updateName(e.target.value)}
              placeholder={pick({ zh: "证书姓名", en: "Name on certificate" })}
              className="field !w-auto !min-w-[220px] !py-2 !text-[12px]"
            />
            <button onClick={() => window.print()} className="btn btn-primary text-xs">
              <Printer size={12} />
              {pick({ zh: "打印 / 保存 PDF", en: "Print / Save PDF" })}
            </button>
            <Link href="/account" className="btn btn-ghost text-xs">
              {pick({ zh: "学习档案", en: "Profile" })}
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="cert-wrap mt-8 overflow-x-auto pb-3">
            <div className="cert-sheet relative mx-auto flex min-h-[520px] w-[900px] max-w-full flex-col justify-between overflow-hidden rounded-lg border-[12px] border-double border-accent/25 bg-[#F7F3E9] p-10 text-[#1C1A17] shadow-xl sm:p-14">
              <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border-[28px] border-accent/10" />
              <div className="pointer-events-none absolute -bottom-28 -left-28 h-80 w-80 rounded-full border-[28px] border-accent2/10" />

              <div className="relative flex items-start justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.28em] text-[#8A6A45]">Xiaobei AI · Learning Certificate</p>
                  <p className="mt-2 font-display text-[15px] text-[#3A3228]">小北学AI</p>
                </div>
                <div className="grid h-16 w-16 place-items-center rounded-full border border-accent/40 text-accent">
                  <Award size={28} />
                </div>
              </div>

              <div className="relative mt-10 text-center">
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#8A6A45]">{pick({ zh: "结业证书", en: "Certificate of Completion" })}</p>
                <h2 className="mt-5 font-display text-[34px] tracking-tight sm:text-[42px]">{name || pick({ zh: "AI 学习者", en: "AI Learner" })}</h2>
                <p className="mx-auto mt-5 max-w-[560px] text-[13px] leading-relaxed text-[#5A5044]">
                  {pick({
                    zh: `已完成小北学AI「学习闭环」的 ${lessonCount} 节课程与 ${projectsDone} 个实战项目，具备 AI 基础认知、提示词、知识库、Agent、内容创作与工作流落地的完整实践。`,
                    en: `Has completed ${lessonCount} lessons and ${projectsDone} projects in the Xiaobei AI learning loop, covering AI fundamentals, prompting, knowledge bases, agents, content creation and workflow delivery.`,
                  })}
                </p>
              </div>

              <div className="relative mt-10 grid grid-cols-3 gap-4 border-t border-[#1C1A17]/10 pt-5 text-center">
                <div>
                  <p className="font-display text-[24px]">{lessonCount}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#8A6A45]">{pick({ zh: "完成课程", en: "Lessons" })}</p>
                </div>
                <div>
                  <p className="font-display text-[24px]">{projectsDone}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#8A6A45]">{pick({ zh: "实战项目", en: "Projects" })}</p>
                </div>
                <div>
                  <p className="font-display text-[24px]">{quizAvg || "—"}{quizAvg ? "%" : ""}</p>
                  <p className="mt-1 text-[9px] uppercase tracking-[0.16em] text-[#8A6A45]">{pick({ zh: "自测平均", en: "Quiz avg" })}</p>
                </div>
              </div>

              <div className="relative mt-6 flex items-end justify-between text-[10px] text-[#6A5E4E]">
                <div>
                  <p>{new Date().toLocaleDateString("zh-CN")}</p>
                  <p className="mt-1 uppercase tracking-[0.16em]">Date</p>
                </div>
                <div className="text-center">
                  <p className="inline-flex items-center gap-1 rounded-full border border-[#1C1A17]/15 px-3 py-1">
                    <Check size={10} />
                    {pick({ zh: "真实学习记录", en: "Verified learning record" })}
                  </p>
                </div>
                <div className="text-right">
                  <p className="mono">{code}</p>
                  <p className="mt-1 uppercase tracking-[0.16em]">Certificate ID</p>
                </div>
              </div>
            </div>
          </div>
          <p className="no-print mx-auto mt-3 max-w-2xl text-center text-[10px] text-muted/40">
            {pick({
              zh: "证书由本机学习记录生成。登录后课程进度可跨设备恢复；项目、自测与笔记当前保存在本机。",
              en: "Generated from local learning records. Lesson progress syncs after sign-in; projects, quizzes and notes are stored locally.",
            })}
          </p>
        </>
      )}

      {!ready && userLoading && (
        <p className="no-print mt-8 text-center text-xs text-muted/50">{pick({ zh: "正在读取学习记录…", en: "Loading records..." })}</p>
      )}
    </div>
  );
}
