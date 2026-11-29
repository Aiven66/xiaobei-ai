"use client";

import Link from "next/link";
import { ArrowRight, BookOpen, Layers, Users } from "lucide-react";
import { useApp } from "@/components/Providers";
import { lessons } from "@/data/curriculum";
import { stages } from "@/data/stages";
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
            { icon: BookOpen, v: lessons.length, l: t("hero.stat.lessons") },
            { icon: Layers, v: stages.length, l: t("hero.stat.stages") },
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
              zh: "课程内容参考并提炼自公开的优质知识库与一线从业者的公开分享，包括飞书开放知识库、B 站优质课程、X（推特）与知乎的高质量长文。我们只做提炼、重组与结构化，不整段搬运，并在每节课程中给出延伸学习入口。",
              en: "Lessons are distilled from public knowledge bases and first-hand practitioner sharing, including open Feishu wikis, high-quality Bilibili courses, X threads and Zhihu long-form posts. We restructure and synthesize rather than copy, and link out for deeper study.",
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
