#!/usr/bin/env node
/**
 * 学习 AI 资源采集器
 *
 * 上游：飞书知识库、RSS、普通网页、X（公开镜像）
 * 下游：写入 src/data/resources.json + public/resources/<id>.json
 *
 * 用法：
 *   npm run crawl                 # 按配置抓取全部启用的源
 *   npm run crawl -- --skip-feishu
 *   npm run crawl -- --only rss,x
 *   npm run crawl -- --refresh    # 已存在的资源也重新抓取
 *   npm run crawl -- --dry        # 只打印结果，不写文件
 *
 * 配置来源：优先读取 Supabase xb_config(site).resourceSources，
 * 读不到时回退到 src/data/resource-sources.json（与后台默认值同一份）。
 */
import fs from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import Parser from "rss-parser";
import { JSDOM } from "jsdom";
import { Readability } from "@mozilla/readability";
import { ProxyAgent, setGlobalDispatcher } from "undici";

const proxy = process.env.HTTPS_PROXY || process.env.HTTP_PROXY || process.env.ALL_PROXY;
if (proxy) {
  // 本地代理常见自签/中间人证书，爬虫只读取公开内容，这里放宽校验
  setGlobalDispatcher(
    new ProxyAgent({
      uri: proxy,
      requestTls: { rejectUnauthorized: false },
      proxyTls: { rejectUnauthorized: false },
    }),
  );
}

const execFileAsync = promisify(execFile);
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const RESOURCES_JSON = path.join(ROOT, "src/data/resources.json");
const PUBLIC_DIR = path.join(ROOT, "public/resources");
const DEFAULT_SOURCES = path.join(ROOT, "src/data/resource-sources.json");

const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36 XiaobeiCrawler/1.0";
const MAX_CHARS = 30000;
const today = new Date().toISOString().slice(0, 10);

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const only = opt("only", "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const skipFeishu = flag("skip-feishu");
const refresh = flag("refresh");
const dry = flag("dry");

/* ----------------------------- 基础工具 ----------------------------- */

async function loadEnv() {
  try {
    const raw = await fs.readFile(path.join(ROOT, ".env.local"), "utf8");
    for (const line of raw.split("\n")) {
      const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
      if (!m) continue;
      const key = m[1];
      if (process.env[key]) continue;
      process.env[key] = m[2].replace(/^["']|["']$/g, "");
    }
  } catch {
    /* no .env.local */
  }
}

async function getText(url, timeout = 20000) {
  const res = await fetch(url, {
    headers: {
      "user-agent": UA,
      accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
      "accept-language": "zh-CN,zh;q=0.9,en;q=0.8",
    },
    redirect: "follow",
    signal: AbortSignal.timeout(timeout),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

function extractArticle(html, url) {
  const dom = new JSDOM(html, { url });
  const article = new Readability(dom.window.document).parse();
  if (!article?.textContent) return null;
  return {
    title: (article.title || "").trim(),
    text: normalizeText(article.textContent),
    excerpt: (article.excerpt || "").trim(),
  };
}

function normalizeText(text) {
  return text
    .replace(/\r\n?/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function plain(text) {
  return text
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function sha1(text) {
  return crypto.createHash("sha1").update(text).digest("hex").slice(0, 12);
}

const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getJson(url, timeout = 20000) {
  let lastError;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const data = JSON.parse(await getText(url, timeout));
      if (data && typeof data.code === "number" && data.code !== 200) {
        throw new Error(`API ${data.code}`);
      }
      return data;
    } catch (e) {
      lastError = e;
      await sleep(700 * (attempt + 1));
    }
  }
  throw lastError;
}

/* ----------------------------- 打分 / 标签 ----------------------------- */

const TAG_RULES = [
  ["Agent", ["agent", "智能体", "mcp", "tool use", "工具调用", "autogpt", "工作流"]],
  ["AI 编程", ["编程", "代码", "coding", "cursor", "copilot", "vibe coding", "全栈", "开发", "github"]],
  ["提示词", ["prompt", "提示词", "提示工程", "system prompt"]],
  ["图像", ["绘画", "midjourney", "stable diffusion", "图像", "设计", "海报", "niji", "文生图", "banana"]],
  ["视频", ["视频", "sora", "可灵", "runway", "veo", "剪辑", "动画", "数字人"]],
  ["写作", ["写作", "文案", "文章", "notebooklm", "内容创作", "公众号"]],
  ["模型", ["gpt", "claude", "gemini", "llm", "deepseek", "qwen", "模型", "推理", "开源模型", "多模态"]],
  ["企业", ["企业", "商业", "营销", "增长", "团队", "客服", "降本", "私域"]],
  ["学习", ["教程", "入门", "指南", "课程", "从零", "保姆级", "学习", "手把手"]],
  ["音频", ["音频", "语音", "音乐", "tts", "播客", "配音"]],
  ["产品", ["产品", "工具", "创业", "落地", "案例", "复盘"]],
];

function deriveTags(title, content) {
  const text = `${title}\n${content}`.toLowerCase();
  const scored = TAG_RULES.map(([tag, words]) => {
    let hits = 0;
    for (const w of words) {
      const i = text.indexOf(w);
      if (i >= 0) hits += 1 + (title.toLowerCase().includes(w) ? 2 : 0);
    }
    return { tag, hits };
  })
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits);
  if (scored.length === 0) return ["学习"];
  return scored.slice(0, 3).map((x) => x.tag);
}

function deriveFormat(title, content, sourceUrl) {
  const t = `${title} ${content.slice(0, 400)}`;
  if (/arxiv|paper|论文/i.test(t) || /arxiv\.org/.test(sourceUrl)) return "论文";
  if (/实测|案例|复盘|case study/i.test(t)) return "案例";
  if (/教程|指南|从零|保姆级|tutorial|guide|how to/i.test(t)) return "教程";
  if (content.length > 8000) return "长文";
  return "文章";
}

function deriveLevel(title, content) {
  const t = `${title} ${content.slice(0, 1200)}`;
  if (/源码|架构|原理|论文|训练|微调|benchmark|实现/i.test(t)) return 3;
  if (/进阶|深入|实战|部署|工作流|agent|mcp/i.test(t)) return 2;
  return 1;
}

function qualityScore(title, content, sourceName, boost = 0) {
  const chars = content.length;
  let score = 42 + boost;
  score += Math.min(24, chars / 700);
  score += Math.min(10, (content.match(/^#{1,4}\s/gm) || []).length * 1.2);
  score += Math.min(8, (content.match(/```/g) || []).length);
  const lower = `${title} ${content}`.toLowerCase();
  const keywordHits = TAG_RULES.flatMap(([, words]) => words).filter((w) => lower.includes(w)).length;
  score += Math.min(10, keywordHits * 0.6);
  if (/waytoagi|通往/i.test(sourceName)) score += 8;
  if (/openai|anthropic|google|hugging|deepmind|meta/i.test(sourceName)) score += 6;
  if (/karpathy|simon willison|lilian weng/i.test(sourceName)) score += 6;
  if (chars < 600) score -= 18;
  return clamp(Math.round(score), 30, 98);
}

const AI_CORE = [
  "ai",
  "人工智能",
  "大模型",
  "llm",
  "gpt",
  "claude",
  "gemini",
  "deepseek",
  "qwen",
  "agent",
  "智能体",
  "prompt",
  "提示词",
  "aigc",
  "midjourney",
  "stable diffusion",
  "comfyui",
  "sora",
  "diffusion",
  "machine learning",
  "机器学习",
  "深度学习",
  "transformer",
  "openai",
  "anthropic",
  "豆包",
  "kimi",
  "通义",
  "文心",
  "copilot",
  "cursor",
  "rag",
  "mcp",
  "微调",
  "embedding",
  "多模态",
  "神经网络",
];

function aiKeywordHits(title, content) {
  const text = `${title}\n${content}`.toLowerCase();
  let hits = 0;
  for (const w of AI_CORE) if (text.includes(w)) hits += 1;
  return hits;
}

function titleHasAi(title) {
  const t = title.toLowerCase();
  return AI_CORE.some((w) => t.includes(w));
}

/** 只保留真正值得学的长内容，过滤发布日志、融资快讯、短推文 */
function isLearningWorthy(item) {
  const hits = aiKeywordHits(item.title, item._content);
  const titleHit = titleHasAi(item.title);

  if (item._type === "x") {
    if (item.chars < 800 || hits < 2 || item.quality < 46) return false;
    return !/join me|register|webinar|conference|acquired|hiring|launch event/i.test(item.title);
  }

  // 视频与知乎条目正文天然较短：标题相关性达标即可，质量分另行控制
  if (item._type === "bilibili") {
    return item.chars >= 80 && (titleHit || hits >= 2) && item.quality >= 52;
  }
  if (item._type === "zhihu") {
    return item.chars >= 120 && (titleHit || hits >= 2) && item.quality >= 50;
  }
  if (item._type === "youtube") {
    return item.chars >= 20 && (titleHit || hits >= 1);
  }
  if (item._type === "wechat") {
    return item.chars >= 600 && (titleHit || hits >= 2);
  }

  if (item.chars < 900) return false;
  if (hits < 2) return false;
  if (!titleHit && hits < 10) return false; // 标题不相关时要求正文有足够 AI 密度
  if (item.quality < 58) return false;
  if (item.format === "文章" && item.chars < 3000) return false;
  if (/^(release|changelog)\b/i.test(item.title)) return false;
  if (/品牌\s*VI|活动备份|往期回看|融资|大会|峰会|榜单|招聘|直播预告|报名|发布会|开源周报/i.test(item.title)) {
    return false;
  }
  return true;
}

function buildResource({ id, title, content, source, sourceUrl, author, publishedAt, type, boost = 0, format, cover }) {
  const body = normalizeText(content).slice(0, MAX_CHARS);
  const safeTitle = plain(title).slice(0, 120) || "未命名资源";
  return {
    id,
    title: safeTitle,
    summary: plain(body).slice(0, 160),
    source,
    sourceUrl,
    author: author || source,
    tags: deriveTags(safeTitle, body),
    format: format || deriveFormat(safeTitle, body, sourceUrl),
    level: deriveLevel(safeTitle, body),
    chars: body.length,
    quality: qualityScore(safeTitle, body, source, boost),
    crawledAt: today,
    publishedAt: publishedAt || null,
    ...(cover ? { cover } : {}),
    _type: type,
    _content: body,
  };
}

/* ----------------------------- 飞书适配器 ----------------------------- */

function feishuToken(url) {
  const m = url.match(/\/(?:wiki|docx|docs)\/([A-Za-z0-9]{16,40})/);
  return m ? m[1] : null;
}

function feishuLinks(markdown) {
  const out = new Map();
  const tagRe = /<(?:cite|sub-page|bookmark)\b[^>]*>/g;
  for (const m of markdown.matchAll(tagRe)) {
    const tag = m[0];
    const id = tag.match(/(?:doc-id|wiki-token|token)="([A-Za-z0-9]{16,40})"/)?.[1];
    if (!id) continue;
    const type = tag.match(/file-type="([a-z]+)"/i)?.[1] || "wiki";
    out.set(id, { type, url: "" });
  }
  const re = /https?:\/\/[A-Za-z0-9.-]+\.(?:feishu\.cn|larksuite\.com)\/(wiki|docx|docs)\/([A-Za-z0-9]{16,40})/g;
  for (const m of markdown.matchAll(re)) out.set(m[2], { type: m[1], url: m[0] });
  return out;
}

function longestString(value) {
  let best = "";
  const walk = (v) => {
    if (typeof v === "string") {
      if (v.length > best.length) best = v;
    } else if (Array.isArray(v)) {
      v.forEach(walk);
    } else if (v && typeof v === "object") {
      Object.values(v).forEach(walk);
    }
  };
  walk(value);
  return best;
}

function parseLarkOutput(stdout) {
  const clean = stdout.replace(/\x1b\[[0-9;]*m/g, "").trim();
  try {
    const json = JSON.parse(clean);
    const text = longestString(json);
    if (text.length > 200) return text;
  } catch {
    /* plain markdown */
  }
  return clean;
}

async function larkFetchDoc(token) {
  const bin = process.env.LARK_CLI || "lark-cli";
  const { stdout } = await execFileAsync(
    bin,
    ["docs", "+fetch", "--doc", token, "--as", "bot", "--doc-format", "markdown", "--scope", "full"],
    { maxBuffer: 64 * 1024 * 1024, timeout: 90000 },
  );
  return parseLarkOutput(stdout);
}

function feishuTitle(markdown, fallback) {
  const tag = markdown.match(/<title>([^<]+)<\/title>/);
  if (tag) return plain(tag[1]).slice(0, 110) || fallback;
  const h = markdown.match(/^#\s+(.+)$/m);
  if (h) return plain(h[1]).slice(0, 110) || fallback;
  const first = markdown
    .split("\n")
    .map((l) => l.trim())
    .find((l) => l && !l.startsWith("!") && !l.startsWith("["));
  return plain(first || fallback).slice(0, 110) || fallback;
}

async function crawlFeishu(source, existingUrls) {
  const rootToken = feishuToken(source.url);
  if (!rootToken) throw new Error("无法解析飞书文档 token");

  const rootMd = await larkFetchDoc(rootToken);
  if (rootMd.length < 200) throw new Error("飞书文档内容为空或读取失败");

  const limit = source.limit ?? 20;
  const links = [...feishuLinks(rootMd).entries()].filter(([t]) => t !== rootToken);
  const host = new URL(source.url).host;
  const docs = [{ token: rootToken, markdown: rootMd, url: source.url }];

  for (const [token, meta] of links.slice(0, limit)) {
    if (docs.length >= limit + 1) break;
    const pathType = meta.type === "docx" || meta.type === "docs" ? "docx" : "wiki";
    const sourceUrl = meta.url || `https://${host}/${pathType}/${token}`;
    if (!refresh && existingUrls.has(sourceUrl)) continue;
    try {
      const markdown = await larkFetchDoc(token);
      if (markdown.length < 300) continue;
      docs.push({ token, markdown, url: sourceUrl });
      await new Promise((r) => setTimeout(r, 300));
    } catch (e) {
      console.warn(`  ! 飞书子文档 ${token} 失败：${e.message}`);
    }
  }

  return docs
    .filter((d) => d.markdown.length >= 300)
    .map((d) => {
      const title = feishuTitle(d.markdown, d.token);
      return buildResource({
        id: d.token === rootToken ? `fs-${rootToken}` : `fs-${d.token}`,
        title,
        content: d.markdown,
        source: source.name,
        sourceUrl: d.url,
        author: source.name,
        publishedAt: null,
      });
    });
}

/* ----------------------------- RSS 适配器 ----------------------------- */

async function crawlRss(source, existingUrls) {
  const parser = new Parser();
  const xml = await getText(source.url, 25000);
  const feed = await parser.parseString(xml);
  const items = (feed.items || []).slice(0, source.limit ?? 10);
  const out = [];

  for (const item of items) {
    const link = item.link || item.guid || "";
    if (!link || (!refresh && existingUrls.has(link))) continue;

    let title = item.title || "";
    let content = "";
    let publishedAt = item.isoDate ? item.isoDate.slice(0, 10) : null;

    try {
      const html = await getText(link, 20000);
      const article = extractArticle(html, link);
      if (article?.text) {
        title = article.title || title;
        content = article.text;
      }
    } catch (e) {
      // 原文抓取失败时退回 RSS 摘要
    }

    if (content.length < 600) {
      content = plain(item["content:encoded"] || item.content || item.contentSnippet || "");
    }
    if (content.length < 500) continue;

    out.push(
      buildResource({
        id: `web-${sha1(link)}`,
        title,
        content,
        source: source.name,
        sourceUrl: link,
        author: feed.title || source.name,
        publishedAt,
      }),
    );
    await new Promise((r) => setTimeout(r, 120));
  }

  return out;
}

/* ----------------------------- 网页适配器 ----------------------------- */

async function crawlWeb(source, existingUrls) {
  if (!refresh && existingUrls.has(source.url)) return [];
  const html = await getText(source.url, 25000);
  const article = extractArticle(html, source.url);
  if (!article?.text || article.text.length < 500) throw new Error("正文提取失败或内容过短");
  return [
    buildResource({
      id: `web-${sha1(source.url)}`,
      title: article.title || source.name,
      content: article.text,
      source: source.name,
      sourceUrl: source.url,
      author: source.name,
      publishedAt: null,
    }),
  ];
}

/* ----------------------------- X 适配器 ----------------------------- */

async function crawlX(source, existingUrls) {
  const api = process.env.FX_API || "https://api.fxtwitter.com";
  const statusMatch = source.url.match(/status\/(\d+)/);
  const handle =
    (source.url.match(/x\.com\/([A-Za-z0-9_]{1,30})/) || [])[1] ||
    (source.url.match(/twitter\.com\/([A-Za-z0-9_]{1,30})/) || [])[1];

  let tweets = [];

  if (statusMatch) {
    const user = handle || "i";
    const data = await getJson(`${api}/${user}/status/${statusMatch[1]}`, 20000);
    if (data.tweet) tweets = [data.tweet];
  } else if (handle) {
    const data = await getJson(`${api}/2/profile/${handle}/statuses`, 25000);
    tweets = Array.isArray(data.results) ? data.results : [];
  } else {
    throw new Error("无法解析 X 账号或推文地址");
  }

  const out = [];
  for (const tw of tweets) {
    if (out.length >= (source.limit ?? 8)) break;
    const text = (tw.text || "").trim();
    if (text.length < 260) continue; // 只要长文/课程类内容
    if (text.startsWith("@")) continue; // 跳过纯回复
    const url = tw.url || `https://x.com/${handle}/status/${tw.id}`;
    if (!refresh && existingUrls.has(url)) continue;
    const author = tw.author?.name ? `${tw.author.name} (@${tw.author.screen_name})` : source.name;
    const created = tw.created_at ? new Date(tw.created_at) : null;
    const publishedAt = created && !Number.isNaN(created.getTime()) ? created.toISOString().slice(0, 10) : null;
    const content = `# ${source.name}\n\n> ${author} · ${publishedAt ?? ""}\n\n${text}\n\n[查看原帖](${url})`;
    const firstLine = text.split("\n")[0];
    const firstSentence = (firstLine.match(/^.{0,90}?[.!?。！？]/) || [firstLine])[0];

    out.push(
      buildResource({
        id: `x-${tw.id || sha1(url)}`,
        title: (() => {
          let t = plain(firstSentence)
            .slice(0, 80)
            .replace(/[:：\s]+$/, "");
          // 首句太短（如「提示词：」）时，改用正文其他部分提炼标题
          if (t.replace(/[^\u4e00-\u9fa5a-zA-Z0-9]/g, "").length < 8) {
            const rest = text.split("\n").slice(1).join(" ").trim() || text;
            t = plain(rest).slice(0, 52).replace(/[:：\s]+$/, "");
          }
          return t || source.name;
        })(),
        content,
        source: source.name,
        sourceUrl: url,
        author,
        publishedAt,
        type: "x",
        boost: tw.is_note_tweet ? 8 : 0,
      }),
    );
  }
  return out;
}

/* ----------------------------- B 站适配器 ----------------------------- */

function stripHtml(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, "")
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, k) => ({ amp: "&", lt: "<", gt: ">", quot: '"', "#39": "'", nbsp: " " })[k] || " ")
    .trim();
}

function durationSeconds(text) {
  const parts = String(text || "")
    .split(":")
    .map((n) => Number(n))
    .filter((n) => Number.isFinite(n));
  if (parts.length === 0) return 0;
  return parts.length === 3 ? parts[0] * 3600 + parts[1] * 60 + parts[2] : parts[0] * 60 + parts[1];
}

function fmtDate(unix) {
  if (!unix) return null;
  return new Date(unix * 1000).toISOString().slice(0, 10);
}

function formatPlay(n) {
  if (!n) return "0";
  if (n >= 10000) return `${(n / 10000).toFixed(n >= 100000 ? 0 : 1)} 万`;
  return String(n);
}

function playBoost(play, fav = 0) {
  const p = Math.min(16, Math.round(Math.log10(Math.max(1, play)) * 3));
  const f = Math.min(10, Math.round(Math.log10(Math.max(1, fav)) * 2));
  return p + f;
}

async function biliHeaders(cookie) {
  return {
    "user-agent": UA,
    accept: "application/json, text/plain, */*",
    referer: "https://www.bilibili.com/",
    ...(cookie ? { cookie } : {}),
  };
}

async function biliCookie() {
  if (process.env.BILI_COOKIE) return process.env.BILI_COOKIE;
  try {
    const data = await getJson("https://api.bilibili.com/x/frontend/finger/spi", 15000);
    const b3 = data?.data?.b_3;
    return b3 ? `buvid3=${b3}` : "";
  } catch {
    return "";
  }
}

async function getBiliJson(url, cookie) {
  const res = await fetch(url, {
    headers: await biliHeaders(cookie),
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (data?.code !== 0) throw new Error(`API ${data?.code} ${data?.message || ""}`);
  return data;
}

/**
 * B 站视频源：按关键词搜索公开视频接口，保留 8 分钟以上、播放量达标的学习向视频。
 * url 可写多个关键词，用逗号分隔，例如「AI教程,AI编程,大模型入门」。
 */
async function crawlBilibili(source, existingUrls) {
  const keywords = String(source.url || "")
    .split(/[,，]/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (!keywords.length) throw new Error("未配置 B 站搜索关键词");

  let cookie = await biliCookie();
  const limit = source.limit ?? 10;
  const out = [];
  const authorCount = new Map();
  const SPAM_TITLE = /(白嫖|存下吧|一键三连|速成|三天|七天|搬运|录播|直播回放|切片|绝版|速看|宝妈|副业)/;

  for (const [idx, keyword] of keywords.entries()) {
    if (out.length >= limit) break;
    // 每 6 个关键词换一次 buvid 并停顿，降低 412 风控
    if (idx > 0 && idx % 6 === 0) {
      cookie = await biliCookie();
      await sleep(6000);
    }
    // order=stow 按收藏排序；duration 交替 30–60 分钟 / 10–30 分钟
    const dur = idx % 2 === 0 ? 3 : 2;
    const url = `https://api.bilibili.com/x/web-interface/search/type?search_type=video&keyword=${encodeURIComponent(
      keyword,
    )}&page=1&order=stow&duration=${dur}`;
    let data;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        data = await getBiliJson(url, cookie);
        break;
      } catch (e) {
        if (attempt === 2) console.warn(`  ! 关键词「${keyword}」搜索失败：${e.message}`);
        else await sleep(3000 + attempt * 2000);
      }
    }
    if (!data) continue;
    const list = data?.data?.result ?? [];
    for (const v of list) {
      if (out.length >= limit) break;
      if (!v?.bvid) continue;
      const sourceUrl = `https://www.bilibili.com/video/${v.bvid}`;
      if (!refresh && existingUrls.has(sourceUrl)) continue;
      const title = stripHtml(v.title);
      if (SPAM_TITLE.test(title)) continue;
      const seconds = durationSeconds(v.duration);
      if (seconds < 480 || seconds > 4200) continue; // 8–70 分钟
      if ((v.play ?? 0) < 10000) continue;
      if ((v.favorites ?? 0) < 500) continue;
      const author = String(v.author || "");
      if ((authorCount.get(author) ?? 0) >= 2) continue;
      const desc = plain(stripHtml(v.description || ""));
      if (!titleHasAi(title) && aiKeywordHits(title, desc) < 2) continue;

      authorCount.set(author, (authorCount.get(author) ?? 0) + 1);
      const publishedAt = fmtDate(v.pubdate);
      const content = [
        `# ${title}`,
        "",
        `> ${author} · ${publishedAt ?? ""} · ${formatPlay(v.play)} 次播放 · ${v.duration}`,
        "",
        desc || "（该视频暂无文字简介，可直接在站内播放器观看。）",
        "",
        `[在 B 站观看原视频](${sourceUrl})`,
      ].join("\n");

      out.push(
        buildResource({
          id: `bili-${v.bvid}`,
          title,
          content,
          source: source.name,
          sourceUrl,
          author,
          publishedAt,
          type: "bilibili",
          format: "视频",
          boost: playBoost(v.play, v.favorites) + 12,
          cover: v.pic ? `https:${String(v.pic).replace(/^http:/, "")}` : undefined,
        }),
      );
      await sleep(120);
    }
    await sleep(2500);
  }
  return out;
}

/* ----------------------------- 知乎适配器 ----------------------------- */

async function jinaFetch(url) {
  const key = process.env.JINA_API_KEY;
  const res = await fetch(`https://r.jina.ai/${url}`, {
    headers: {
      "user-agent": UA,
      ...(key ? { authorization: `Bearer ${key}` } : {}),
      "x-respond-with": "markdown",
    },
    signal: AbortSignal.timeout(40000),
  });
  if (!res.ok) throw new Error(`jina HTTP ${res.status}`);
  const text = await res.text();
  if (text.length < 200 || /AuthenticationRequiredError|bad IP reputation/i.test(text.slice(0, 300))) {
    throw new Error("jina 需要 API Key 或当前 IP 被限流");
  }
  return normalizeText(text);
}

/**
 * 知乎源：
 * - url 以 / 开头 → 走 RSSHub 路由（RSSHUB_BASE 可换实例），例如「/zhihu/hotlist」
 * - url 是完整 http 链接 → 视为 RSS 地址
 * - 其他 → 当作关键词，用 Bing 站内搜索 RSS 兜底（site:zhihu.com）
 * 配置 JINA_API_KEY 后会尝试补抓全文，否则保留搜索摘要并跳转原文。
 */
async function crawlZhihu(source, existingUrls) {
  const raw = String(source.url || "").trim();
  if (!raw) throw new Error("未配置知乎来源");

  const mirrors = (process.env.RSSHUB_BASE || process.env.RSSHUB_MIRRORS || "https://rsshub.ktachibana.party,https://rsshub.app")
    .split(",")
    .map((s) => s.trim().replace(/\/$/, ""))
    .filter(Boolean);

  const isRoute = raw.startsWith("/");
  const urls = isRoute ? mirrors.map((base) => `${base}${raw}`) : [/^https?:\/\//.test(raw) ? raw : `https://www.bing.com/search?q=${encodeURIComponent(`site:zhihu.com ${raw}`)}&format=RSS`];

  let feed = null;
  let lastError;
  for (const feedUrl of urls) {
    try {
      const xml = await getText(feedUrl, 25000);
      if (!/<item[\s>]/.test(xml)) throw new Error("返回内容不是 RSS");
      feed = await new Parser().parseString(xml);
      break;
    } catch (e) {
      lastError = e;
    }
  }
  if (!feed) throw new Error(`RSS 获取失败：${lastError?.message || "无可用实例"}`);

  const items = (feed.items || []).slice(0, source.limit ?? 8);
  const out = [];

  for (const item of items) {
    const link = item.link || item.guid || "";
    if (!link || !/zhihu\.com/.test(link)) continue;
    if (!refresh && existingUrls.has(link)) continue;

    let content = "";
    let usedJina = false;
    if (process.env.JINA_API_KEY) {
      try {
        content = await jinaFetch(link);
        usedJina = content.length > 400;
      } catch (e) {
        console.warn(`  ! 知乎全文抓取失败，改用摘要：${e.message}`);
      }
    }
    if (!content) {
      content = plain(stripHtml(item["content:encoded"] || item.content || item.contentSnippet || ""));
      if (content.length > 0) {
        content = `${content}\n\n> 受知乎访问限制，这里保留搜索摘要；点击下方链接阅读全文。`;
      }
    }
    if (content.length < 160) continue;

    const title = plain(stripHtml(item.title || ""));
    if (!title) continue;

    const publishedAt = item.isoDate ? item.isoDate.slice(0, 10) : null;
    out.push(
      buildResource({
        id: `zh-${sha1(link)}`,
        title,
        content: `${content}\n\n[在知乎阅读全文](${link})`,
        source: source.name,
        sourceUrl: link,
        author: plain(stripHtml(item.creator || "")) || "知乎",
        publishedAt,
        type: "zhihu",
        format: "文章",
        boost: usedJina ? 8 : 0,
      }),
    );
    await sleep(200);
  }
  return out;
}

/* ----------------------------- YouTube 适配器 ----------------------------- */

async function resolveYoutubeChannel(url) {
  if (/^UC[\w-]{22}$/.test(url)) return url;
  const fetchHtml = async (u) => {
    const res = await fetch(u, {
      headers: {
        "user-agent": UA,
        "accept-language": "en-US,en;q=0.9",
        cookie: "CONSENT=YES+1; SOCS=CAI",
      },
      signal: AbortSignal.timeout(30000),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.text();
  };
  const pick = (html) => {
    const m = html.match(/(?:"channelId"|"externalId")":"(UC[\w-]{22})"/) || html.match(/channel\/(UC[\w-]{22})/);
    return m?.[1];
  };
  const html = await fetchHtml(url);
  let id = pick(html);
  if (!id) {
    const about = await fetchHtml(`${url.replace(/\/$/, "")}/about`).catch(() => "");
    id = pick(about);
  }
  if (!id) throw new Error("未找到 channelId");
  return id;
}

/**
 * YouTube 源：RSS 无播放量，按频道最新视频入库，正文为视频描述。
 * url 可配置多个频道（@handle 或 channel_id），逗号分隔。
 */
async function crawlYoutube(source, existingUrls) {
  const channels = String(source.url || "")
    .split(/[,，]/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (!channels.length) throw new Error("未配置 YouTube 频道");

  const limit = source.limit ?? 12;
  const per = Math.max(2, Math.ceil(limit / channels.length));
  const out = [];

  for (const channel of channels) {
    if (out.length >= limit) break;
    try {
      const id = await resolveYoutubeChannel(channel);
      const xml = await getText(`https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, 30000);
      const feed = await new Parser().parseString(xml);
      const channelName = plain(feed.title || source.name);
      for (const it of (feed.items || []).slice(0, per)) {
        if (out.length >= limit) break;
        const link = it.link || "";
        if (!link || (!refresh && existingUrls.has(link))) continue;
        const rawTitle = plain(it.title || "");
        let title = rawTitle.split(/\s*[|｜]\s*/)[0].trim();
        // 部分频道标题尾部堆砌 SEO 关键词（频道名/标签），从第一个品牌词处截断
        const junk = title.search(/\b(deeplearningai|deeplearning\.ai|aiagents|aiage|oracle)\b/i);
        if (junk > 20) title = title.slice(0, junk).trim();
        const desc = plain(it.contentSnippet || it.summary || "");
        if (!titleHasAi(title) && aiKeywordHits(title, desc) < 1) continue;
        const vid = String(it.id || "").replace("yt:video:", "");
        if (!vid) continue;
        const publishedAt = it.isoDate ? it.isoDate.slice(0, 10) : null;
        out.push(
          buildResource({
            id: `yt-${vid}`,
            title,
            content: [
              `# ${title}`,
              "",
              `> ${channelName} · ${publishedAt ?? ""}`,
              "",
              desc || "（该视频暂无文字描述，可直接在播放器中观看。）",
              "",
              `[在 YouTube 观看](${link})`,
            ].join("\n"),
            source: source.name,
            sourceUrl: link,
            author: channelName,
            publishedAt,
            type: "youtube",
            format: "视频",
            boost: 10,
            cover: `https://i.ytimg.com/vi/${vid}/hqdefault.jpg`,
          }),
        );
      }
      await sleep(300);
    } catch (e) {
      console.warn(`  ! YouTube 频道「${channel}」失败：${e.message}`);
    }
  }
  return out;
}

/* ----------------------------- 微信公众号适配器 ----------------------------- */

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

/**
 * 微信公众号：无公开列表接口，source.url 配置文章链接列表（逗号分隔），逐篇抓正文。
 */
async function crawlWechat(source, existingUrls) {
  const urls = String(source.url || "")
    .split(/[,，\s]+/)
    .filter((u) => /mp\.weixin\.qq\.com\/s\//.test(u));
  const limit = source.limit ?? 10;
  const out = [];

  for (const url of urls) {
    if (out.length >= limit) break;
    if (!refresh && existingUrls.has(url)) continue;
    try {
      const html = await getText(url, 40000);
      const m = html.match(/id="js_content"[^>]*>([\s\S]*?)(?:<script|<\/div>\s*<div)/);
      if (!m) continue;
      let body = m[1]
        .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/g, "")
        .replace(/<br\s*\/?>|<\/p>|<\/section>|<\/h\d>/g, "\n\n")
        .replace(/<[^>]+>/g, "");
      body = decodeEntities(body).replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
      if (body.length < 800) continue;
      const title = decodeEntities((html.match(/property="og:title" content="([^"]+)"/) || [])[1] || "未命名文章").trim();
      const author = decodeEntities((html.match(/property="og:article:author" content="([^"]+)"/) || [])[1] || "微信公众号");
      const ct = (html.match(/var ct = "(\d+)"/) || [])[1];
      const publishedAt = ct ? new Date(Number(ct) * 1000).toISOString().slice(0, 10) : null;
      out.push(
        buildResource({
          id: `wx-${sha1(url).slice(0, 12)}`,
          title,
          content: `# ${title}\n\n> ${author} · ${publishedAt ?? ""}\n\n${body.slice(0, 20000)}\n\n[阅读原文](${url})`,
          source: source.name,
          sourceUrl: url,
          author,
          publishedAt,
          type: "wechat",
          format: "图文",
          boost: 6,
        }),
      );
      await sleep(800);
    } catch (e) {
      console.warn(`  ! 微信文章失败 ${url.slice(-14)}：${e.message}`);
    }
  }
  return out;
}

/* ----------------------------- 配置 / 主流程 ----------------------------- */

async function loadSources() {
  const fallback = JSON.parse(await fs.readFile(DEFAULT_SOURCES, "utf8"));
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return fallback;

  try {
    const res = await fetch(`${url}/rest/v1/xb_config?key=eq.site&select=value`, {
      headers: { apikey: key, authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) return fallback;
    const rows = await res.json();
    const value = rows?.[0]?.value;
    if (value?.resourceSources?.length) return value.resourceSources;
  } catch (e) {
    console.warn(`  ! 读取后台配置失败，使用本地默认源：${e.message}`);
  }
  return fallback;
}

async function readExisting() {
  try {
    return JSON.parse(await fs.readFile(RESOURCES_JSON, "utf8"));
  } catch {
    return [];
  }
}

async function main() {
  await loadEnv();
  const sources = (await loadSources()).filter(
    (s) => s.enabled !== false && (!only.length || only.includes(s.type)),
  );
  const existing = await readExisting();
  const existingUrls = new Set(existing.map((r) => r.sourceUrl));
  const existingIds = new Set(existing.map((r) => r.id));

  console.log(`\n学习资源采集 · ${sources.length} 个源 · 已有 ${existing.length} 篇\n`);

  const collected = [];
  const failures = [];

  for (const source of sources) {
    if (source.type === "feishu" && (skipFeishu || process.env.LARK_CLI === "none")) continue;
    console.log(`→ [${source.type}] ${source.name}`);
    try {
      let items = [];
      if (source.type === "feishu") items = await crawlFeishu(source, existingUrls);
      else if (source.type === "rss") items = await crawlRss(source, existingUrls);
      else if (source.type === "web") items = await crawlWeb(source, existingUrls);
      else if (source.type === "x") items = await crawlX(source, existingUrls);
      else if (source.type === "bilibili") items = await crawlBilibili(source, existingUrls);
      else if (source.type === "zhihu") items = await crawlZhihu(source, existingUrls);
      else if (source.type === "youtube") items = await crawlYoutube(source, existingUrls);
      else if (source.type === "wechat") items = await crawlWechat(source, existingUrls);
      else throw new Error(`未知类型 ${source.type}`);

      const before = items.length;
      items = items.filter((r) => !existingIds.has(r.id) && isLearningWorthy(r));
      const dropped = before - items.length;
      collected.push(...items);
      console.log(`  ✓ ${items.length} 篇${dropped ? `（过滤 ${dropped} 条低质/短内容）` : ""}`);
    } catch (e) {
      failures.push(`${source.name}: ${e.message}`);
      console.log(`  ✗ ${e.message}`);
    }
  }

  // 合并去重：id / sourceUrl / 标题
  const byUrl = new Map(existing.map((r) => [r.sourceUrl, r]));
  const byTitle = new Map(existing.map((r) => [plain(r.title), r]));
  const added = [];

  for (const item of collected) {
    const titleKey = plain(item.title);
    if (byUrl.has(item.sourceUrl) || byTitle.has(titleKey)) continue;
    byUrl.set(item.sourceUrl, item);
    byTitle.set(titleKey, item);
    added.push(item);
  }

  const merged = [...existing, ...added].sort(
    (a, b) => b.quality - a.quality || String(b.crawledAt).localeCompare(String(a.crawledAt)),
  );
  const clean = merged.map(({ _content, _type, ...rest }) => rest);

  console.log(`\n新增 ${added.length} 篇 · 资源库共 ${clean.length} 篇`);
  if (failures.length) console.log(`失败 ${failures.length} 个源：\n  - ${failures.join("\n  - ")}`);

  if (dry) {
    console.log("\n[dry] 未写文件。新增：");
    added.forEach((r) => console.log(`  · ${r.title} (${r.chars} 字, q${r.quality})`));
    return;
  }

  await fs.writeFile(RESOURCES_JSON, `${JSON.stringify(clean, null, 2)}\n`);
  await fs.mkdir(PUBLIC_DIR, { recursive: true });

  for (const item of added) {
    const payload = {
      id: item.id,
      title: item.title,
      content: item._content,
      sourceUrl: item.sourceUrl,
    };
    await fs.writeFile(path.join(PUBLIC_DIR, `${item.id}.json`), `${JSON.stringify(payload, null, 2)}\n`);
  }

  console.log(`已写入 ${RESOURCES_JSON}`);
  console.log(`已写入 ${added.length} 个正文文件 → ${PUBLIC_DIR}\n`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
