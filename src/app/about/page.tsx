"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Users } from "lucide-react";
import { useApp } from "@/components/Providers";
import { courseStats } from "@/data/course";
import { creators } from "@/data/creators";

export default function AboutPage() {
  const { t, pick, site } = useApp();

  return (
    <div className="container-x py-14 sm:py-20">
      <div className="mx-auto max-w-2xl">
        <p className="eyebrow">
          <span className="inline-block h-1 w-1 rounded-full bg-accent" />
          {t("footer.about")}
        </p>
        <h1 className="mt-4 text-[30px] font-semibold tracking-tight sm:text-[42px]">
          {pick({ zh: "关于「小北学AI」", en: "About Xiaobei AI" })}
        </h1>
        <p className="mt-5 text-[15px] leading-relaxed text-muted">
          {pick({
            zh: "小北学AI 是一个为普通人设计的 AI 学习信息聚合平台。我们不追求内容数量，而是把真正值得学的课程、真正值得跟的博主、每天真正重要的热点筛选出来，组织成一条能走完的学习路线。",
            en: "Xiaobei AI is an AI learning hub built for ordinary learners. Instead of maximizing content volume, we curate lessons worth studying, creators worth following and news that actually matters, then organize them into a roadmap you can finish.",
          })}
        </p>

        <div className="mt-8 grid grid-cols-3 gap-3">
          {[
            { icon: BookOpen, v: courseStats.lessons, l: t("hero.stat.lessons") },
            { icon: Layers, v: courseStats.parts, l: t("hero.stat.stages") },
            { icon: Users, v: creators.length, l: t("hero.stat.creators") },
          ].map((s) => (
            <div key={s.l} className="card p-4 text-center">
              <s.icon size={16} className="mx-auto text-accent" />
              <div className="mt-2 text-xl font-semibold">{s.v}</div>
              <div className="mt-0.5 text-[11px] text-muted">{s.l}</div>
            </div>
          ))}
        </div>

        <div className="prose-lesson mt-10">
          <h3>{pick({ zh: "内容从哪来", en: "Where the content comes from" })}</h3>
          <p>
            {pick({
              zh: "课程框架来自「小北学AI知识库」与「通往 AGI 之路（WaytoAGI）」，我们参考布鲁姆分类法重新梳理成 8 个阶段、60 篇核心课；另从知乎、X（推特）与一线工程博客中筛出 14 篇全网精选，逐篇核对后重写为站内精读。第 8 阶段来自两份知识库 2026 年 11–12 月的最新子页面，覆盖 AI 担当、Agent 架构、AI 编程、写作、视频与学习方法。每篇都经过重写与结构化，包含方法、模板、检查清单和练习，打开即可读完；原始出处只放在文末，供核对与延伸。口碑博主与每日热点则来自 B 站、X（推特）、知乎及公开信息源。",
              en: "The curriculum is distilled from the Xiaobei AI and WaytoAGI knowledge bases into eight stages and 60 core lessons; a further 14 pieces are selected from Zhihu, X and first-party engineering blogs, verified and rewritten in-platform. Stage 8 comes from the knowledge bases' latest 2026 subpages, covering the AI person at work, agent architecture, AI coding, writing, video and learning methods. Each article is structured with methods, templates, checklists and practice; original sources sit at the end for verification and further reading. Creator picks and daily news come from Bilibili, X, Zhihu and public sources.",
            })}
          </p>

          <h3>{pick({ zh: "我们怎么筛选", en: "How we filter" })}</h3>
          <p>
            {pick({
              zh: "课程必须能解决一个具体问题，博主必须长期稳定输出且内容可验证。榜单不看粉丝量，也不接受付费上榜。每日热点只聚合公开信息源，保留原标题与原文链接。",
              en: "Every lesson must solve a concrete problem. Creators must publish consistently with verifiable substance. The leaderboard ignores follower counts and paid placement. Daily news only aggregates public sources with original links.",
            })}
          </p>

          <h3>{pick({ zh: "接下来", en: "What's next" })}</h3>
          <p>
            {pick({
              zh: "MVP 之后，我们会加入平台自营视频课程、学习打卡、收藏与笔记、以及个性化学习路径推荐。如果你发现内容错误或有更好的资源推荐，欢迎反馈。",
              en: "After the MVP we will add in-house video courses, streaks, bookmarks and notes, plus personalized learning paths. If you spot an error or know a better resource, we would love your feedback.",
            })}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/learn" className="btn btn-primary">
            {t("hero.cta.start")}
            <ArrowRight size={15} />
          </Link>
          <Link href="/creators" className="btn btn-ghost">
            {t("home.creator.cta")}
          </Link>
        </div>

        <p className="mt-10 text-[11px] text-muted/50">
          {pick(site.tagline)}
        </p>
      </div>
    </div>
  );
}
