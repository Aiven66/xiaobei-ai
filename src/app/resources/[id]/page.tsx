"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Bookmark, Check, Rss } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useFeed } from "@/components/useFeed";
import { LessonContent } from "@/components/LessonContent";
import { BackLink } from "@/components/BackLink";
import { relatedResources } from "@/lib/recommend";
import { resourceMap } from "@/data/resources";

/** 把无换行的长段落按句子切分，提升长文可读性 */
function readable(raw: string): string {
  const cleaned = raw
    .replace(/^\[(阅读原文|查看原文|在 YouTube 观看|查看原帖|查看原文出处)\][^\n]*$/gm, "")
    .trim();
  return cleaned
    .split(/\n{2,}/)
    .map((block) => {
      const t = block.trim();
      if (t.length <= 260 || /^(#|>|\||-|\*|\d+\.|!\[|```)/.test(t)) return t;
      const sentences = t.replace(/\s+/g, " ").match(/[^.!?。！？]+[.!?。！？]+/g) || [t];
      const sep = /[\u4e00-\u9fa5]/.test(t) ? "" : " ";
      const out: string[] = [];
      for (let i = 0; i < sentences.length; i += 3) {
        out.push(sentences.slice(i, i + 3).join(sep).trim());
      }
      return out.join("\n\n");
    })
    .join("\n\n");
}

export default function ResourceDetailPage() {
  const params = useParams<{ id: string }>();
  const id = typeof params?.id === "string" ? params.id : "";
  const { pick } = useApp();
  const { recordView, toggleSave, saved } = useFeed();
  const meta = resourceMap.get(id);
  const [content, setContent] = useState("");
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!id) return;
    recordView(id);
    let cancelled = false;
    fetch(`/resources/${id}.json`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("not found"))))
      .then((d: { content?: string }) => {
        if (!cancelled) setContent(d.content ?? "");
      })
      .catch(() => {
        if (!cancelled) setError(true);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!meta) {
    return (
      <div className="container-x py-20 text-center">
        <p className="text-sm text-muted">{pick({ zh: "这篇资源不存在。", en: "Resource not found." })}</p>
        <Link href="/resources" className="btn btn-ghost mt-4 text-xs">
          {pick({ zh: "返回资源流", en: "Back to feed" })}
        </Link>
      </div>
    );
  }

  const isSaved = saved.includes(meta.id);
  const related = relatedResources(meta.id, 3);
  const bvid = meta.id.startsWith("bili-") ? meta.id.slice(5) : "";
  const ytId = meta.id.startsWith("yt-") ? meta.id.slice(3) : "";

  return (
    <div className="container-x py-8 sm:py-12">
      <BackLink label={pick({ zh: "返回上一级", en: "Back" })} />

      <div className="mt-5 flex flex-wrap items-center gap-2 text-[9.5px] uppercase tracking-[0.14em] text-muted/40">
        <Rss size={10} />
        <span>{meta.source}</span>
        <span>·</span>
        <span>{meta.format}</span>
        <span>·</span>
        <span>{meta.level === 1 ? pick({ zh: "入门", en: "Starter" }) : meta.level === 2 ? pick({ zh: "进阶", en: "Intermediate" }) : pick({ zh: "深度", en: "Deep" })}</span>
        <span className="ml-auto normal-case tracking-normal">
          {Math.max(1, Math.round(meta.chars / 400))} min · {pick({ zh: "质量", en: "Quality" })} {meta.quality}
        </span>
      </div>

      <h1 className="mt-3 max-w-3xl text-[26px] font-semibold leading-tight tracking-tight sm:text-[36px]">{meta.title}</h1>
      <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-muted/70">{meta.summary}</p>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          onClick={() => toggleSave(meta.id)}
          className={`btn text-xs ${isSaved ? "btn-primary" : "btn-ghost"}`}
        >
          {isSaved ? <Check size={12} /> : <Bookmark size={12} />}
          {isSaved ? pick({ zh: "已收藏", en: "Saved" }) : pick({ zh: "收藏", en: "Save" })}
        </button>
        <a href={meta.sourceUrl} target="_blank" rel="noreferrer" className="btn btn-ghost text-xs">
          <ArrowUpRight size={12} />
          {pick({ zh: "查看原文出处", en: "Original source" })}
        </a>
        <div className="flex flex-wrap gap-1.5">
          {meta.tags.map((t) => (
            <span key={t} className="rounded-full bg-line/[0.06] px-2 py-0.5 text-[9.5px] text-muted/55">
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_260px]">
        <article className="min-w-0 rounded-lg border border-line/[0.08] bg-panel/30 p-5 sm:p-8">
          {bvid && (
            <div className="mb-6 overflow-hidden rounded-lg border border-line/[0.1] bg-black">
              <div className="relative aspect-video">
                <iframe
                  src={`https://player.bilibili.com/player.html?bvid=${bvid}&autoplay=0&danmaku=1&high_quality=1`}
                  title={meta.title}
                  className="absolute inset-0 h-full w-full"
                  allowFullScreen
                  scrolling="no"
                  frameBorder="0"
                />
              </div>
            </div>
          )}
          {ytId && (
            <div className="mb-6 rounded-lg border border-line/[0.1] bg-panel/40 p-5">
              <p className="mono text-[9px] uppercase tracking-[0.16em] text-muted/50">YouTube</p>
              <p className="mt-2 text-[13px] leading-relaxed text-muted/80">
                该视频托管在 YouTube，站内不嵌入播放器，避免网络受限时加载失败。
              </p>
              <a
                href={meta.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-3 !px-4 !py-2 text-[12px]"
              >
                在 YouTube 观看
              </a>
            </div>
          )}
          {error ? (
            <p className="text-sm text-muted">{pick({ zh: "正文加载失败，请查看原文。", en: "Could not load the article. Please open the original." })}</p>
          ) : content ? (
            <div className="max-w-[70ch]">
              <LessonContent content={readable(content)} tocLabel={pick({ zh: "本篇目录", en: "In this article" })} />
            </div>
          ) : (
            <p className="text-sm text-muted/45">{pick({ zh: "正在加载正文…", en: "Loading..." })}</p>
          )}
          <div className="mt-10 border-t border-line/[0.07] pt-4 text-[10.5px] text-muted/40">
            {pick({ zh: "内容抓取自公开知识库，已在文内保留出处；版权归原作者所有。", en: "Crawled from a public knowledge base with attribution; rights belong to the original author." })}
            <a href={meta.sourceUrl} target="_blank" rel="noreferrer" className="ml-1 text-accent">
              {pick({ zh: "查看原文", en: "Open original" })}
            </a>
          </div>
        </article>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted/40">
            {pick({ zh: "相关资源", en: "Related" })}
          </p>
          <div className="mt-3 space-y-2">
            {related.map((r) => (
              <Link
                key={r.id}
                href={`/resources/${r.id}`}
                onClick={() => recordView(r.id)}
                className="block rounded-lg border border-line/[0.08] bg-panel/35 p-3 transition-colors hover:border-accent/25"
              >
                <p className="line-clamp-2 text-[11.5px] leading-snug text-muted/80">{r.title}</p>
                <p className="mt-1 text-[9.5px] text-muted/40">
                  {r.format} · {r.tags[0]}
                </p>
              </Link>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
}
