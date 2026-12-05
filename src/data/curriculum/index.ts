import { part0 } from "./part0";
import { part1 } from "./part1";
import { part2 } from "./part2";
import { part3 } from "./part3";
import { part4 } from "./part4";
import { part5 } from "./part5";
import { extra0 } from "./extra0";
import { extra1 } from "./extra1";
import { extra2 } from "./extra2";
import { extra3 } from "./extra3";
import { extra4 } from "./extra4";
import { extra5 } from "./extra5";
import { resource } from "./resource";
import { kb2 } from "./kb2";
import { curatedItems } from "../curated";

const base: Record<string, string> = {
  ...part0,
  ...part1,
  ...part2,
  ...part3,
  ...part4,
  ...part5,
};

const extras: Record<string, string> = {
  ...extra0,
  ...extra1,
  ...extra2,
  ...extra3,
  ...extra4,
  ...extra5,
};

/** 把深度补充插到「本节小结」之前，保持文章结构完整 */
function compose(text: string, extra?: string) {
  if (!extra) return text.trim();
  const marker = "## 本节小结";
  const idx = text.lastIndexOf(marker);
  if (idx === -1) return `${text.trim()}\n\n${extra.trim()}`;
  return `${text.slice(0, idx).trimEnd()}\n\n${extra.trim()}\n\n${text.slice(idx).trim()}`;
}

/** 平台内课程正文：按课时 id 索引的 Markdown 文本 */
export const lessonContent: Record<string, string> = {
  ...Object.fromEntries(
    Object.entries(base).map(([id, text]) => [id, compose(text, extras[id])]),
  ),
  ...resource,
  ...kb2,
  ...Object.fromEntries(
    curatedItems.map((i) => [
      i.id,
      i.content.trim().replace(/^## 为什么值得读/, "## 它解决什么问题"),
    ]),
  ),
};

export function getLessonContent(id: string): string | null {
  const text = lessonContent[id];
  return text ? text.trim() : null;
}

const stripMarkdown = (text: string) =>
  text
    .replace(/~~~[\s\S]*?~~~/g, " ")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[>*_`|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/** 仅统计正文中的中英文内容，用于阅读时长与总字数展示 */
export const contentStats = (() => {
  const ids = Object.keys(lessonContent);
  let chars = 0;
  let minutes = 0;
  for (const id of ids) {
    const plain = stripMarkdown(lessonContent[id]);
    const cjk = (plain.match(/[\u4e00-\u9fa5]/g) ?? []).length;
    // 中文按 300 字/分钟，英文单词按 200 词/分钟粗算
    const words = plain.replace(/[\u4e00-\u9fa5]/g, " ").split(/\s+/).filter(Boolean).length;
    chars += cjk;
    minutes += cjk / 300 + words / 200;
  }
  return {
    articles: ids.length,
    chars,
    minutes: Math.max(1, Math.round(minutes)),
    avgMinutes: ids.length ? Math.max(1, Math.round(minutes / ids.length)) : 0,
  };
})();

/** 供搜索使用的纯文本（去掉 Markdown 标记） */
export function lessonPlainText(id: string): string {
  const text = lessonContent[id];
  return text ? stripMarkdown(text) : "";
}
