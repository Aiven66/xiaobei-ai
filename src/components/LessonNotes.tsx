"use client";

import { useEffect, useState } from "react";
import { Check, Highlighter, Star, StickyNote, Trash2 } from "lucide-react";
import { useApp } from "./Providers";
import { useLearning } from "./useLearning";

export function LessonNotes({ lessonId }: { lessonId: string }) {
  const { pick } = useApp();
  const { notes, highlights, favorites, saveNote, toggleFavorite, addHighlight, removeHighlight } = useLearning();
  const [text, setText] = useState("");
  const [saved, setSaved] = useState(false);
  const [hint, setHint] = useState("");

  useEffect(() => {
    setText(notes[lessonId]?.text ?? "");
    setSaved(false);
    setHint("");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lessonId]);

  const list = highlights[lessonId] ?? [];
  const favorite = favorites.includes(lessonId);

  const save = () => {
    saveNote(lessonId, text);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const capture = () => {
    const selected = window.getSelection()?.toString() ?? "";
    if (selected.trim().length < 4) {
      setHint(pick({ zh: "先在正文中选中一段文字，再点这里。", en: "Select some text in the article first." }));
      return;
    }
    addHighlight(lessonId, selected);
    setHint(pick({ zh: "已保存到摘录。", en: "Saved to highlights." }));
    window.getSelection()?.removeAllRanges();
    window.setTimeout(() => setHint(""), 1800);
  };

  return (
    <section className="mt-6 rounded-lg border border-line/[0.09] bg-panel/40 p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted/50">
            <StickyNote size={11} />
            {pick({ zh: "我的笔记", en: "My notes" })}
          </p>
          <h2 className="mt-1.5 text-[16px] tracking-tight">
            {pick({ zh: "把这一节变成你自己的话", en: "Turn this lesson into your own words" })}
          </h2>
        </div>
        <button
          onClick={() => toggleFavorite(lessonId)}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] transition-colors ${
            favorite ? "border-accent/35 bg-accent/10 text-accent" : "border-line/[0.12] text-muted/65 hover:text-ink"
          }`}
        >
          <Star size={12} fill={favorite ? "currentColor" : "none"} />
          {favorite ? pick({ zh: "已收藏", en: "Favorited" }) : pick({ zh: "收藏这一节", en: "Favorite" })}
        </button>
      </div>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder={pick({
          zh: "写下你的理解、疑问，或准备怎么用。比如：这一节最重要的判断是…",
          en: "Write your understanding, questions, or how you will use it...",
        })}
        className="field mt-4 !py-3 !text-[12.5px] !leading-relaxed"
      />
      <div className="mt-2 flex flex-wrap items-center gap-2">
        <button onClick={save} className="btn btn-primary text-xs">
          <Check size={12} />
          {pick({ zh: "保存笔记", en: "Save note" })}
        </button>
        <button
          onMouseDown={(e) => e.preventDefault()}
          onClick={capture}
          className="btn btn-ghost text-xs"
        >
          <Highlighter size={12} />
          {pick({ zh: "保存选中文字", en: "Save selection" })}
        </button>
        {saved && <span className="text-[10.5px] text-accent2">{pick({ zh: "已保存", en: "Saved" })}</span>}
        {hint && <span className="text-[10.5px] text-muted/55">{hint}</span>}
        {notes[lessonId] && !saved && (
          <span className="ml-auto text-[9.5px] text-muted/35">
            {pick({ zh: "上次保存", en: "Last saved" })}{" "}
            {new Date(notes[lessonId].updatedAt).toLocaleDateString("zh-CN")}
          </span>
        )}
      </div>

      {list.length > 0 && (
        <div className="mt-5 border-t border-line/[0.07] pt-4">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted/45">
            {pick({ zh: `摘录 ${list.length}`, en: `Highlights ${list.length}` })}
          </p>
          <ul className="mt-2 space-y-2">
            {list.map((h) => (
              <li key={h.id} className="group flex items-start gap-2 rounded-lg border border-line/[0.07] bg-canvas/35 px-3 py-2">
                <span className="mt-0.5 h-3 w-0.5 shrink-0 rounded-full bg-accent/60" />
                <p className="flex-1 text-[12px] leading-relaxed text-muted/80">{h.text}</p>
                <button
                  onClick={() => removeHighlight(lessonId, h.id)}
                  className="shrink-0 text-muted/25 opacity-0 transition-opacity hover:text-accent group-hover:opacity-100"
                  aria-label={pick({ zh: "删除摘录", en: "Delete highlight" })}
                >
                  <Trash2 size={12} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
