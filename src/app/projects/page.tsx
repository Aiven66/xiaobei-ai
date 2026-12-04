"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Clock, ExternalLink, FolderKanban, Sparkles, Target } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useLearning } from "@/components/useLearning";
import { stageProjects } from "@/data/projects";
import { pad } from "@/lib/format";

export default function ProjectsPage() {
  const { pick, t } = useApp();
  const { projects, checks, toggleCheck, recordProject, ready } = useLearning();
  const [selected, setSelected] = useState(stageProjects[0].id);
  const project = stageProjects.find((p) => p.id === selected) ?? stageProjects[0];
  const submission = projects[project.id];
  const checked = new Set(checks[project.id] ?? []);
  const [url, setUrl] = useState(submission?.url ?? "");
  const [note, setNote] = useState(submission?.note ?? "");
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    const sub = projects[selected];
    setUrl(sub?.url ?? "");
    setNote(sub?.note ?? "");
    setJustSubmitted(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const doneCount = Object.keys(projects).length;
  const checklistDone = checked.size;
  const canSubmit = url.trim().length > 0;

  return (
    <div>
      <section className="relative overflow-hidden border-b border-line/[0.06]">
        <div className="aurora !h-[70%] !opacity-30">
          <span className="a" />
          <span className="b" />
        </div>
        <div className="container-x relative py-14 sm:py-20">
          <p className="eyebrow">
            <span className="inline-block h-1 w-1 rounded-full bg-accent" />
            {pick({ zh: "实战项目", en: "Projects" })}
          </p>
          <h1 className="mt-4 text-[30px] font-semibold tracking-tight sm:text-[44px]">
            {pick({ zh: "每个阶段，做一个能拿得出手的作品。", en: "One shippable artifact per stage." })}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            {pick({
              zh: "7 个阶段对应 7 个项目。不是课后作业，而是可以给同事、朋友或招聘方看的具体产出。完成课程只是开始，提交作品才算闭环。",
              en: "Seven stages, seven projects. Not homework, but artifacts you can show a colleague, friend or hiring manager. Finishing lessons is the start; shipping is the loop.",
            })}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] text-muted/60">
            <span className="chip !text-[10px]">
              <FolderKanban size={10} />
              {pick({ zh: `${doneCount}/7 已提交`, en: `${doneCount}/7 submitted` })}
            </span>
            <span className="chip !text-[10px]">
              <Target size={10} />
              {pick({ zh: "模板 + 验收清单", en: "Templates + checklists" })}
            </span>
            <Link href="/works" className="ml-auto inline-flex items-center gap-1 text-accent">
              {pick({ zh: "作品墙", en: "Works" })}
              <ArrowRight size={11} />
            </Link>
            <Link href="/learn" className="inline-flex items-center gap-1 text-muted/60 hover:text-accent">
              {t("learn.title")}
              <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-x py-8 sm:py-12">
        <div className="grid gap-4 lg:grid-cols-[300px_minmax(0,1fr)]">
          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <div className="flex w-full min-w-0 gap-2 overflow-x-auto pb-1 lg:block lg:overflow-hidden lg:rounded-lg lg:border lg:border-line/[0.08] lg:bg-panel/40 lg:pb-0">
              {stageProjects.map((p) => {
                const active = p.id === project.id;
                const sub = projects[p.id];
                return (
                  <button
                    key={p.id}
                    onClick={() => setSelected(p.id)}
                    className={`flex min-w-[170px] shrink-0 items-start gap-2.5 rounded-lg border border-line/[0.08] px-3.5 py-3 text-left transition-colors lg:min-w-0 lg:rounded-none lg:border-0 lg:border-b lg:border-line/[0.06] ${
                      active ? "bg-accent/[0.06]" : "hover:bg-line/[0.03]"
                    }`}
                  >
                    <span className="mono mt-0.5 text-[10px]" style={{ color: p.color }}>
                      {p.stageNum}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block text-[12px] leading-snug ${active ? "text-ink" : "text-muted/80"}`}>
                        {pick(p.title)}
                      </span>
                      <span className="mt-0.5 block text-[9.5px] text-muted/40">
                        {sub ? pick({ zh: "已提交", en: "Submitted" }) : p.duration}
                      </span>
                    </span>
                    {sub && <Check size={11} className="mt-0.5 shrink-0 text-accent2" />}
                  </button>
                );
              })}
            </div>
          </aside>

          <main className="min-w-0 rounded-lg border border-line/[0.08] bg-panel/30 p-5 sm:p-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="chip !text-[10px]" style={{ color: project.color, background: `${project.color}12` }}>
                {pick({ zh: `阶段 ${project.stageNum}`, en: `Stage ${project.stageNum}` })}
              </span>
              <span className="chip !text-[10px]">
                <Clock size={10} />
                {project.duration}
              </span>
              {submission && (
                <span className="chip !text-[10px] !text-accent2">
                  <Check size={10} />
                  {pick({ zh: "已提交", en: "Submitted" })}
                </span>
              )}
            </div>

            <h2 className="mt-4 text-[24px] leading-tight tracking-tight sm:text-[30px]">{pick(project.title)}</h2>
            <p className="mt-3 text-[13.5px] leading-relaxed text-muted/80">{pick(project.desc)}</p>

            <div className="mt-5 rounded-lg border border-accent/20 bg-accent/[0.04] px-4 py-3">
              <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                <Sparkles size={10} />
                {pick({ zh: "完成后你会得到", en: "What you'll end up with" })}
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted/80">{pick(project.outcome)}</p>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <h3 className="text-[12px] font-semibold">{pick({ zh: "怎么做", en: "Steps" })}</h3>
                <ol className="mt-3 space-y-2.5">
                  {project.steps.map((s, i) => (
                    <li key={i} className="flex gap-2.5 text-[12px] leading-relaxed text-muted/80">
                      <span className="mono mt-0.5 shrink-0 text-[10px] text-accent">{pad(i + 1)}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h3 className="text-[12px] font-semibold">
                  {pick({ zh: `验收清单 ${checklistDone}/${project.checklist.length}`, en: `Checklist ${checklistDone}/${project.checklist.length}` })}
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.checklist.map((c, i) => {
                    const on = checked.has(i);
                    return (
                      <li key={i}>
                        <button
                          onClick={() => toggleCheck(project.id, i)}
                          className="flex w-full items-start gap-2 text-left text-[12px] leading-relaxed"
                        >
                          <span
                            className={`mt-0.5 grid h-3.5 w-3.5 shrink-0 place-items-center rounded border ${
                              on ? "border-accent2 bg-accent2 text-white" : "border-line/20 text-transparent"
                            }`}
                          >
                            <Check size={8} strokeWidth={4} />
                          </span>
                          <span className={on ? "text-muted/45 line-through" : "text-muted/80"}>{c}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-6 rounded-lg border border-line/[0.08] bg-canvas/40 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted/45">
                {pick({ zh: "交付物", en: "Deliverable" })}
              </p>
              <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted/80">{project.deliverable}</p>
            </div>

            <div className="mt-6 border-t border-line/[0.08] pt-5">
              <h3 className="text-[12px] font-semibold">{pick({ zh: "提交作品", en: "Submit your work" })}</h3>
              <p className="mt-1 text-[11px] leading-relaxed text-muted/55">
                {pick({
                  zh: "提交后会计入你的学习看板。链接可以是文档、作品页、视频或网盘。",
                  en: "Submissions count toward your dashboard. Link a doc, page, video or drive file.",
                })}
              </p>
              {!ready ? null : (
                <form
                  className="mt-3 space-y-2.5"
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!canSubmit) return;
                    recordProject(project.id, url, note);
                    setJustSubmitted(true);
                  }}
                >
                  <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder={pick({ zh: "作品链接 https://…", en: "Work link https://..." })}
                    className="field !py-2.5 !text-[12px]"
                  />
                  <textarea
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={pick({ zh: "一句话复盘：做了什么、卡在哪、下次怎么改", en: "One-line review: what, where stuck, next change" })}
                    rows={3}
                    className="field !py-2.5 !text-[12px]"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <button type="submit" disabled={!canSubmit} className="btn btn-primary text-xs disabled:opacity-40">
                      {submission ? pick({ zh: "更新提交", en: "Update submission" }) : pick({ zh: "提交作品", en: "Submit" })}
                      <ArrowRight size={12} />
                    </button>
                    {submission && (
                      <a
                        href={submission.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-muted/60 hover:text-accent"
                      >
                        <ExternalLink size={11} />
                        {pick({ zh: "查看已提交作品", en: "View submitted work" })}
                      </a>
                    )}
                    {justSubmitted && (
                      <span className="text-[10.5px] text-accent2">{pick({ zh: "已记录，继续下一个项目。", en: "Saved. On to the next one." })}</span>
                    )}
                  </div>
                </form>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
