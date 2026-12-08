import { allLessons, partMap } from "@/data/course";
import { resources, type Resource } from "@/data/resources";

export interface FeedProfile {
  interests: string[];
  level: 1 | 2 | 3;
  seen: string[];
  saved: string[];
  completed: string[];
  recentTags: string[];
}

export interface FeedItem {
  id: string;
  kind: "lesson" | "resource";
  title: string;
  desc: string;
  tags: string[];
  level: 1 | 2 | 3;
  quality: number;
  source: string;
  href: string;
  format: string;
  chars: number;
  crawledAt?: string;
  cover?: string;
  author?: string;
  reason: { zh: string; en: string };
}

type FeedBase = Omit<FeedItem, "reason">;

export type { FeedBase };

const TAG_RULES: [string, string[]][] = [
  ["Agent", ["agent", "智能体", "harness", "编排", "mcp"]],
  ["AI 编程", ["编程", "codex", "claude code", "trae", "cursor", "vibe coding", "vibe"]],
  ["视频", ["视频", "seedance", "veo", "flow", "niji", "magi", "镜头"]],
  ["图像", ["图像", "midjourney", "mj", "绘画", "海报", "风格码"]],
  ["写作", ["写作", "notebooklm", "长文", "文案", "prompt", "提示词"]],
  ["模型", ["模型", "minimax", "deepseek", "gemini", "glm", "step", "llm", "大模型"]],
  ["企业", ["企业", "商业", "成本", "产品经理", "落地", "roi"]],
  ["学习", ["学习", "教程", "路线", "新手", "保姆级", "入门"]],
  ["音频", ["音频", "语音", "声音", "suno", "音效"]],
  ["论文", ["论文", "arxiv", "paper"]],
  ["产品", ["产品", "应用", "壁垒", "需求"]],
];

export const INTEREST_OPTIONS = [
  "Agent",
  "AI 编程",
  "提示词",
  "图像",
  "视频",
  "写作",
  "模型",
  "企业",
  "学习",
  "音频",
  "产品",
];

function deriveTags(text: string): string[] {
  const s = text.toLowerCase();
  const out: string[] = [];
  for (const [tag, keys] of TAG_RULES) {
    if (keys.some((k) => s.includes(k))) out.push(tag);
  }
  return out.slice(0, 4);
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h % 10000) / 10000;
}

function levelOf(partId: string): 1 | 2 | 3 {
  if (partId === "s0" || partId === "s1") return 1;
  if (partId === "s2" || partId === "s3") return 2;
  return 3;
}

export function lessonItems(): FeedBase[] {
  return allLessons.map((l) => {
    const part = partMap.get(l.partId);
    const hay = [
      l.title.zh,
      l.desc.zh,
      l.tag.zh,
      part?.title.zh ?? "",
      ...(l.keyPoints ?? []).map((k) => k.zh),
      ...(l.tags ?? []).map((t) => t.zh),
    ].join(" ");
    return {
      id: l.id,
      kind: "lesson",
      title: l.title.zh,
      desc: l.desc.zh,
      tags: (l.tags ?? []).map((t) => t.zh).length ? (l.tags ?? []).map((t) => t.zh) : deriveTags(hay),
      level: part?.id === "curated" ? 2 : levelOf(l.partId),
      quality: l.partId === "curated" ? 92 : part?.id === "s7" ? 88 : 85,
      source: "小北学AI",
      href: `/learn?l=${l.id}`,
      format: "站内精读",
      chars: 1200,
    };
  });
}

export function resourceItems(): FeedBase[] {
  return resources.map((r: Resource) => ({
    id: r.id,
    kind: "resource",
    title: r.title,
    desc: r.summary,
    tags: r.tags,
    level: r.level,
    quality: r.quality,
    source: r.source,
    href: `/resources/${r.id}`,
    format: r.format,
    chars: r.chars,
    crawledAt: r.crawledAt,
    cover: r.cover,
    author: r.author,
  }));
}

export function recommendFeed(profile: FeedProfile, n = 6, seed = 1): FeedItem[] {
  const items = [...lessonItems(), ...resourceItems()];
  const interests = new Set(profile.interests);
  const recent = new Set(profile.recentTags);
  const seen = new Set(profile.seen);
  const saved = new Set(profile.saved);

  const scored = items
    .map((item) => {
      const matches = item.tags.filter((t) => interests.has(t));
      const tagScore = matches.length ? Math.min(1, matches.length / 1.5) : 0;
      const recentScore = item.tags.some((t) => recent.has(t)) ? 1 : 0;
      const levelFit = 1 - Math.abs(item.level - profile.level) / 2;
      const quality = item.quality / 100;
      const freshness = item.crawledAt
        ? Math.exp(-Math.max(0, (Date.now() - new Date(item.crawledAt).getTime()) / 86_400_000) / 120)
        : 0.55;
      const explore = hash(item.id + seed);
      const seenPenalty = seen.has(item.id) ? 0.55 : 0;
      const savedBoost = saved.has(item.id) ? 0.18 : 0;
      const score =
        0.32 * tagScore +
        0.12 * recentScore +
        0.16 * levelFit +
        0.16 * quality +
        0.08 * freshness +
        0.16 * explore +
        savedBoost -
        seenPenalty;
      return { item, score, matches };
    })
    .sort((a, b) => b.score - a.score);

  const picked: { item: FeedBase; matches: string[] }[] = [];
  while (picked.length < n && scored.length) {
    let best = 0;
    let bestScore = -Infinity;
    for (let i = 0; i < scored.length; i++) {
      const cand = scored[i];
      const primary = cand.item.tags[0];
      const dup = picked.some((p) => p.item.tags[0] === primary);
      const sameKind = picked.filter((p) => p.item.kind === cand.item.kind).length >= Math.ceil(n * 0.7) && cand.item.kind === picked[0]?.item.kind;
      const adjusted = cand.score - (dup ? 0.28 : 0) - (sameKind ? 0.12 : 0);
      if (adjusted > bestScore) {
        bestScore = adjusted;
        best = i;
      }
    }
    picked.push(scored.splice(best, 1)[0]);
  }

  return picked.map(({ item, matches }) => {
    const reason =
      matches.length > 0
        ? { zh: `因为你关注「${matches[0]}」`, en: `Because you follow ${matches[0]}` }
        : item.level === 1
          ? { zh: "适合入门，先建立地图", en: "Good starting point" }
          : item.quality >= 75
            ? { zh: "高口碑长文，值得精读", en: "Highly rated long read" }
            : { zh: "编辑精选，覆盖一个关键主题", en: "Editor's pick on a key topic" };
    return { ...item, reason };
  });
}

export function relatedResources(id: string, n = 3): Resource[] {
  const base = resources.find((r) => r.id === id);
  if (!base) return resources.slice(0, n);
  const tags = new Set(base.tags);
  return resources
    .filter((r) => r.id !== id)
    .map((r) => ({ r, score: r.tags.filter((t) => tags.has(t)).length * 2 + r.quality / 100 }))
    .sort((a, b) => b.score - a.score)
    .slice(0, n)
    .map((x) => x.r);
}
