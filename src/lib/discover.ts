import { lessonItems, resourceItems, type FeedBase } from "./recommend";

export interface DiscoverProfile {
  interests: string[];
  saved: string[];
  hidden: string[];
  seen: string[];
  level: 1 | 2 | 3;
  seed: number;
}

export interface DiscoverItem extends FeedBase {
  readMinutes: number;
  reason: { zh: string; en: string };
}

function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h % 10000) / 10000;
}

function daysSince(date?: string): number {
  if (!date) return 365;
  const t = new Date(date).getTime();
  if (Number.isNaN(t)) return 365;
  return Math.max(0, (Date.now() - t) / 86_400_000);
}

const zhRatio = (s: string) => {
  const compact = s.replace(/\s/g, "");
  if (!compact) return 0;
  return (compact.match(/[\u4e00-\u9fa5]/g) || []).length / compact.length;
};

// 以中文学习内容为主：英文占比过高的资源不进入推荐流
const isMostlyChinese = (i: FeedBase) => i.kind === "lesson" || zhRatio(`${i.title}${i.desc}`) >= 0.2;

const channelKey = (i: FeedBase): string =>
  i.id.startsWith("x-")
    ? "x"
    : i.id.startsWith("bili-")
      ? "bili"
      : i.id.startsWith("yt-")
        ? "yt"
        : i.id.startsWith("zh-")
          ? "zhihu"
          : i.id.startsWith("wx-")
            ? "wechat"
            : i.kind === "lesson"
              ? "lesson"
              : "blog";

export function discoverPool(): FeedBase[] {
  return [...lessonItems(), ...resourceItems()];
}

/**
 * 个性化信息流推荐：
 * 兴趣亲和 + 收藏学习 + 难度匹配 + 质量 + 新鲜度 + 探索位，
 * 选排阶段加入「同标签/同来源/同类型」的多样性约束。
 */
export function discoverFeed(profile: DiscoverProfile, n = 60): DiscoverItem[] {
  const pool = discoverPool().filter(isMostlyChinese);
  const byId = new Map(pool.map((i) => [i.id, i]));
  const hidden = new Set(profile.hidden);
  const seen = new Set(profile.seen);
  const interests = new Set(profile.interests);

  // 从收藏内容里学习兴趣：收藏过的标签权重更高
  const savedTags = new Map<string, number>();
  const savedSources = new Map<string, number>();
  const savedChannels = new Map<string, number>();
  let savedVideo = 0;
  let savedMinutes = 0;
  for (const id of profile.saved) {
    const item = byId.get(id);
    if (!item) continue;
    item.tags.forEach((t) => savedTags.set(t, (savedTags.get(t) ?? 0) + 1));
    savedSources.set(item.source, (savedSources.get(item.source) ?? 0) + 1);
    savedChannels.set(channelKey(item), (savedChannels.get(channelKey(item)) ?? 0) + 1);
    savedMinutes += Math.max(2, Math.ceil(item.chars / 500));
    if (item.format === "视频" || item.id.startsWith("bili-")) savedVideo += 1;
  }
  const avgSavedMinutes = profile.saved.length ? savedMinutes / profile.saved.length : 0;
  const savedVideoRatio = profile.saved.length ? savedVideo / profile.saved.length : 0.4;

  // 负反馈：用户点过「不感兴趣」的内容，其标签也要降权
  const hiddenTags = new Map<string, number>();
  for (const id of profile.hidden) {
    byId.get(id)?.tags.forEach((t) => hiddenTags.set(t, (hiddenTags.get(t) ?? 0) + 1));
  }

  const scored = pool
    .filter((i) => !hidden.has(i.id))
    .map((item) => {
      const direct = item.tags.filter((t) => interests.has(t));
      const affinity = Math.min(0.55, direct.length * 0.3);
      const learned = Math.min(0.25, item.tags.reduce((s, t) => s + Math.min(2, savedTags.get(t) ?? 0) * 0.08, 0));
      const levelFit = 1 - Math.abs(item.level - profile.level) / 2;
      const quality = item.quality / 100;
      // 内容更新速度快：21 天半衰，新收录的优质内容能更快冒头
      const fresh = item.crawledAt ? Math.exp(-daysSince(item.crawledAt) / 21) : 0.4;
      const explore = hash(item.id + ":" + profile.seed);
      const seenPenalty = seen.has(item.id) ? 0.38 : 0;
      // 来源亲和：收藏过同一来源的内容，偏好微调
      const sourceFit = Math.min(0.06, (savedSources.get(item.source) ?? 0) * 0.03);
      // 渠道亲和：常收藏 X / B 站 / 公众号等某类渠道时，同类内容加权
      const channelFit = Math.min(0.05, (savedChannels.get(channelKey(item)) ?? 0) * 0.025);
      // 长度偏好：与已收藏内容的平均阅读时长接近时略加
      const readMin = Math.max(2, Math.ceil(item.chars / 500));
      const lenFit =
        avgSavedMinutes > 0
          ? 1 - Math.min(1, Math.abs(readMin - avgSavedMinutes) / Math.max(8, avgSavedMinutes))
          : 0.5;
      const score =
        0.29 * affinity +
        0.12 * learned +
        0.13 * levelFit +
        0.18 * quality +
        0.12 * fresh +
        0.16 * explore +
        sourceFit +
        channelFit +
        (profile.saved.length >= 3 ? 0.04 * lenFit : 0) -
        seenPenalty;
      return { item, score, direct };
    })
    .sort((a, b) => b.score - a.score);

  const picked: { item: FeedBase; direct: string[]; score: number }[] = [];
  const recentTags: string[] = [];
  const recentSources: string[] = [];
  const recentAuthors: string[] = [];
  const recentVideo: boolean[] = [];
  const recentTagSets: Set<string>[] = [];

  const jaccard = (a: string[], b: Set<string>) => {
    if (!a.length || !b.size) return 0;
    const setA = new Set(a);
    let inter = 0;
    setA.forEach((t) => { if (b.has(t)) inter += 1; });
    return inter / (setA.size + b.size - inter);
  };

  while (picked.length < n && scored.length) {
    const isExploreSlot = picked.length > 0 && picked.length % 9 === 4;
    const videoRatio = recentVideo.length ? recentVideo.filter(Boolean).length / recentVideo.length : 0.5;
    let best = 0;
    let bestScore = -Infinity;
    for (let i = 0; i < Math.min(scored.length, isExploreSlot ? 40 : 90); i++) {
      const cand = scored[i];
      const item = cand.item;
      const video = item.format === "视频" || item.id.startsWith("bili-");
      const primary = item.tags[0] ?? "其他";
      let adjusted = cand.score;

      // 多样性约束
      if (recentTags.slice(-3).includes(primary)) adjusted -= 0.28;
      if (recentSources.slice(-2).includes(item.source)) adjusted -= 0.12;
      if (recentAuthors.slice(-6).includes(item.author ?? item.source)) adjusted -= 0.16;
      // 标签集合相似度（MMR）：与最近两条高度相似的内容降权
      const sim = Math.max(0, ...recentTagSets.slice(-2).map((s) => jaccard(item.tags, s)));
      if (sim > 0.4) adjusted -= 0.22 * sim;
      // 图文 / 视频配比：视频池偏少，低于 40% 时优先补视频
      if (video && videoRatio < 0.4) adjusted += 0.08;
      if (!video && videoRatio > 0.65) adjusted += 0.05;
      // 形态偏好：按收藏结构微调（爱看视频的人更多推视频）
      if (savedVideo > 0) {
        if (video && savedVideoRatio > 0.55) adjusted += 0.04;
        if (!video && savedVideoRatio < 0.25) adjusted += 0.03;
      }
      // 负反馈标签：点过不感兴趣的同类内容降权
      const negHits = item.tags.filter((t) => hiddenTags.has(t)).length;
      if (negHits) adjusted -= Math.min(0.18, negHits * 0.06);
      // 新品窗口与低质兜底
      if (daysSince(item.crawledAt) < 7) adjusted += 0.05;
      if (item.quality < 58 && !video) adjusted -= 0.12;
      // 冷启动：无兴趣时更看重质量与热度
      if (!interests.size && !savedTags.size && item.quality >= 80) adjusted += 0.04;

      if (adjusted > bestScore) {
        bestScore = adjusted;
        best = i;
      }
    }
    const chosen = scored.splice(best, 1)[0];
    picked.push(chosen);
    const item = chosen.item;
    recentTags.push(item.tags[0] ?? "其他");
    recentSources.push(item.source);
    recentAuthors.push(item.author ?? item.source);
    recentVideo.push(item.format === "视频" || item.id.startsWith("bili-"));
    recentTagSets.push(new Set(item.tags));
    [recentTags, recentSources, recentAuthors, recentVideo, recentTagSets].forEach((arr) => {
      if (arr.length > 12) arr.shift();
    });
  }

  return picked.map(({ item, direct, score }) => {
    const matches = direct.length ? direct : item.tags.filter((t) => (savedTags.get(t) ?? 0) > 0);
    const days = daysSince(item.crawledAt);
    const reason =
      matches.length > 0
        ? { zh: `因为你关注「${matches[0]}」`, en: `Because you follow ${matches[0]}` }
        : days < 7 && item.kind === "resource"
          ? { zh: "本周新收录，正热", en: "Added this week" }
          : item.kind === "lesson"
            ? { zh: "站内精读，十分钟能读完", en: "A 10-minute in-platform read" }
            : item.format === "视频"
              ? { zh: "B 站高赞课程，跟着练一遍", en: "Popular Bilibili course" }
              : item.quality >= 78
              ? { zh: "高口碑长文，值得精读", en: "Highly rated long read" }
              : score > 0.4
                ? { zh: "和你的学习轨迹相似", en: "Similar to what you read" }
                : { zh: "换个方向看看", en: "Explore a new direction" };
    return {
      ...item,
      readMinutes: Math.max(3, Math.round(item.chars / 420)),
      reason,
    };
  });
}

export function discoverStats() {
  const pool = discoverPool().filter(isMostlyChinese);
  return {
    total: pool.length,
    lessons: pool.filter((i) => i.kind === "lesson").length,
    resources: pool.filter((i) => i.kind === "resource").length,
    sources: new Set(pool.map((i) => i.source)).size,
  };
}
