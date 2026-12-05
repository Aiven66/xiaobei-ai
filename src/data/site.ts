import type { LText } from "@/lib/types";
import resourceSourceDefaults from "./resource-sources.json";

export interface NewsSource {
  id: string;
  name: string;
  type: "hn" | "rss";
  url: string;
  enabled: boolean;
}

/** 学习资源采集源：飞书知识库 / RSS / 普通网页 / X 账号或推文 */
export interface ResourceSource {
  id: string;
  name: string;
  type: "feishu" | "rss" | "web" | "x";
  url: string;
  enabled: boolean;
  /** 单源单次最多抓取条数 */
  limit?: number;
}

export interface SiteConfig {
  siteName: LText;
  tagline: LText;
  announcement: { enabled: boolean; text: LText };
  newsIntervalMinutes: number;
  newsAutoRefresh: boolean;
  showNews: boolean;
  showLeaderboard: boolean;
  featuredLessonSlugs: string[];
  sources: NewsSource[];
  resourceSources: ResourceSource[];
}

export const defaultSources: NewsSource[] = [
  {
    id: "hn",
    name: "Hacker News",
    type: "hn",
    url: "https://hn.algolia.com/api/v1/search_by_date?query=AI&tags=story&hitsPerPage=20",
    enabled: true,
  },
  {
    id: "qbitai",
    name: "量子位",
    type: "rss",
    url: "https://www.qbitai.com/feed",
    enabled: true,
  },
  {
    id: "ifanr",
    name: "爱范儿",
    type: "rss",
    url: "https://www.ifanr.com/feed",
    enabled: true,
  },
  {
    id: "googleai",
    name: "Google AI",
    type: "rss",
    url: "https://blog.google/technology/ai/rss/",
    enabled: true,
  },
];

export const defaultResourceSources: ResourceSource[] =
  resourceSourceDefaults as ResourceSource[];

export const defaultConfig: SiteConfig = {
  siteName: { zh: "小北学AI", en: "Xiaobei AI" },
  tagline: {
    zh: "只聚合真正值得学的 AI 内容",
    en: "Only the AI content truly worth learning",
  },
  announcement: {
    enabled: true,
    text: {
      zh: "已上线：60 节核心课 + 14 篇精选 · 第 8 阶段知识库精选 · 7 个实战项目",
      en: "Live: 60 core lessons + 14 curated reads, stage 8 knowledge-base picks, 7 projects",
    },
  },
  newsIntervalMinutes: 180,
  newsAutoRefresh: true,
  showNews: true,
  showLeaderboard: true,
  featuredLessonSlugs: [
    "what-is-llm",
    "five-part-framework",
    "token-and-context",
    "image-prompt-formula",
    "agent-tool-calling",
    "build-a-product",
  ],
  sources: defaultSources,
  resourceSources: defaultResourceSources,
};

export const siteMeta = {
  name: "小北学AI",
  nameEn: "Xiaobei AI",
  url: "https://xiaobei.ai",
  description: {
    zh: "小北学AI：面向普通人的 AI 学习平台。60 节核心课 + 14 篇全网精选、30 位口碑博主榜单与每日 AI 热点，不用跳转即可把 AI 真正学会。",
    en: "Xiaobei AI is an AI learning platform for everyone: 60 core lessons plus 14 curated deep reads, 30 trusted creators and daily AI news, with no redirects.",
  },
};
