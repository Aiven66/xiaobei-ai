"use client";

import Link from "next/link";
import { ArrowRight, ExternalLink, FolderKanban, Sparkles, Users } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useLearning } from "@/components/useLearning";
import { stageProjects } from "@/data/projects";

export default function WorksPage() {
  const { pick } = useApp();
  const { projects } = useLearning();
  const works = stageProjects
    .map((p) => ({ project: p, submission: projects[p.id] }))
    .filter((w) => w.submission)
    .sort((a, b) => (b.submission?.at ?? "").localeCompare(a.submission?.at ?? ""));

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
            {pick({ zh: "作品墙", en: "Works" })}
          </p>
          <h1 className="mt-4 text-[30px] font-semibold tracking-tight sm:text-[44px]">
            {pick({ zh: "学完不是终点，作品才是。", en: "Finishing is not the end. The artifact is." })}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-[15px]">
            {pick({
              zh: "这里展示你提交的实战项目。当前为本地作品墙：数据保存在本机；公开作品与同伴互评将在接入账号体系后开放。",
              en: "Your submitted projects live here. This is a local wall for now; public works and peer feedback will open with the account system.",
            })}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-2 text-[11px] text-muted/60">
            <span className="chip !text-[10px]">
              <FolderKanban size={10} />
              {pick({ zh: `${works.length} 个作品`, en: `${works.length} works` })}
            </span>
            <span className="chip !text-[10px]">
              <Users size={10} />
              {pick({ zh: "同伴互评即将开放", en: "Peer feedback coming" })}
            </span>
            <Link href="/projects" className="ml-auto inline-flex items-center gap-1 text-accent">
              {pick({ zh: "去做项目", en: "Open projects" })}
              <ArrowRight size={11} />
            </Link>
          </div>
        </div>
      </section>

      <div className="container-x py-8 sm:py-12">
        <div className="rounded-lg border border-accent/20 bg-accent/[0.04] p-5 sm:p-6">
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
            <Sparkles size={11} />
            {pick({ zh: "本周挑战", en: "This week's challenge" })}
          </p>
          <h2 className="mt-2 text-[20px] tracking-tight">
            {pick({ zh: "用 AI 把你最重复的一件事做成一条工作流", en: "Turn your most repetitive task into an AI workflow" })}
          </h2>
          <p className="mt-1.5 text-[12.5px] leading-relaxed text-muted/70">
            {pick({
              zh: "交付物：一张前后对比图 + 一份别人能照做的 SOP。做完后到「实战项目」提交。",
              en: "Deliverable: a before/after comparison and a reusable SOP. Submit it in Projects.",
            })}
          </p>
        </div>

        {works.length === 0 ? (
          <div className="mt-8 rounded-lg border border-line/[0.08] bg-panel/35 px-6 py-12 text-center">
            <FolderKanban size={22} className="mx-auto text-muted/25" />
            <p className="mt-3 text-[13px] text-muted/70">{pick({ zh: "还没有提交作品。", en: "No works submitted yet." })}</p>
            <Link href="/projects" className="btn btn-primary mt-4 text-xs">
              {pick({ zh: "从第一个项目开始", en: "Start with the first project" })}
              <ArrowRight size={12} />
            </Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {works.map(({ project, submission }) => (
              <article key={project.id} className="rounded-lg border border-line/[0.08] bg-panel/40 p-5">
                <div className="flex items-center gap-2">
                  <span className="mono text-[10px]" style={{ color: project.color }}>
                    {project.stageNum}
                  </span>
                  <span className="chip !text-[9.5px]">{pick({ zh: "我的作品", en: "My work" })}</span>
                  <span className="ml-auto text-[9.5px] text-muted/35">
                    {submission ? new Date(submission.at).toLocaleDateString("zh-CN") : ""}
                  </span>
                </div>
                <h3 className="mt-3 text-[16px] tracking-tight">{pick(project.title)}</h3>
                {submission?.note && (
                  <p className="mt-2 line-clamp-3 text-[12px] leading-relaxed text-muted/70">{submission.note}</p>
                )}
                <div className="mt-4 flex items-center justify-between">
                  <Link href="/projects" className="text-[10.5px] text-muted/45 hover:text-accent">
                    {pick({ zh: "查看项目要求", en: "Project brief" })}
                  </Link>
                  {submission?.url && (
                    <a
                      href={submission.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[10.5px] text-accent"
                    >
                      <ExternalLink size={10} />
                      {pick({ zh: "打开作品", en: "Open" })}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
