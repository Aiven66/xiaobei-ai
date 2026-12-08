"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Award, Brain, Check, Flame, FolderKanban, LogOut, RotateCcw, Sparkles } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useProgress } from "@/components/useProgress";
import { useLearning } from "@/components/useLearning";
import { useFeed } from "@/components/useFeed";
import { allLessons, courseStats, findLesson } from "@/data/course";
import { homeTracks } from "@/data/course-home";
import { resourceMap } from "@/data/resources";

export default function AccountPage() {
  const { t, pick, lang, user, userLoading, setUser, refreshUser } = useApp();
  const { done, ready } = useProgress();
  const { streak, weekMinutes, quizAvg, quizCount, projectsDone, review, favorites, notes } = useLearning();
  const { saved } = useFeed();
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const logout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      await refreshUser();
      router.push("/");
    } finally {
      setLoggingOut(false);
    }
  };

  if (userLoading && !user) {
    return (
      <div className="container-x flex min-h-[50vh] items-center justify-center text-sm text-muted">
        {t("common.loading")}
      </div>
    );
  }

  const completed = allLessons.filter((l) => done.has(l.id));
  const pct = Math.round((completed.length / courseStats.lessons) * 100);
  const nextLesson = allLessons.find((l) => !done.has(l.id));

  const allFavorites = Array.from(new Set([...favorites, ...saved]));
  const favoriteItems = allFavorites
    .map((id) => {
      const lesson = findLesson(id);
      if (lesson) {
        return { id, href: `/learn?l=${id}`, title: pick(lesson.navTitle), badge: pick({ zh: "课程", en: "Course" }), tone: "lesson" as const };
      }
      const res = resourceMap.get(id);
      if (res) {
        return {
          id,
          href: `/resources/${id}`,
          title: res.title,
          badge: res.format,
          tone: res.format === "视频" ? ("video" as const) : ("article" as const),
        };
      }
      return null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent2 text-xl font-bold text-white">
            {user ? (user.displayName || user.email).slice(0, 1).toUpperCase() : "学"}
          </span>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">
              {user ? user.displayName || t("account.title") : pick({ zh: "我的学习档案", en: "My learning profile" })}
            </h1>
            <p className="mt-0.5 text-xs text-muted">
              {user ? user.email : pick({ zh: "当前保存在本机，登录后可跨设备同步。", en: "Saved locally. Sign in to sync across devices." })}
            </p>
          </div>
        </div>
        {user ? (
          <button onClick={logout} disabled={loggingOut} className="btn btn-ghost self-start text-xs disabled:opacity-60">
            <LogOut size={14} />
            {t("auth.logout")}
          </button>
        ) : (
          <Link href="/login" className="btn btn-primary self-start text-xs">
            {t("nav.login")}
            <ArrowRight size={13} />
          </Link>
        )}
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { icon: Flame, label: pick({ zh: "连续学习", en: "Streak" }), value: `${streak}`, unit: pick({ zh: "天", en: "days" }) },
          {
            icon: Sparkles,
            label: pick({ zh: "本周学习", en: "This week" }),
            value: weekMinutes >= 60 ? `${(weekMinutes / 60).toFixed(1)}` : `${weekMinutes}`,
            unit: weekMinutes >= 60 ? pick({ zh: "小时", en: "hrs" }) : pick({ zh: "分钟", en: "min" }),
          },
          { icon: Brain, label: pick({ zh: "自测平均", en: "Quiz avg" }), value: quizCount ? `${quizAvg}` : "—", unit: quizCount ? "%" : "" },
          { icon: FolderKanban, label: pick({ zh: "项目提交", en: "Projects" }), value: `${projectsDone}`, unit: "/7" },
        ].map((s) => (
          <div key={s.label} className="rounded-lg border border-line/[0.08] bg-panel/40 p-4">
            <s.icon size={14} className="text-accent" />
            <p className="mt-2.5 text-[10px] text-muted/55">{s.label}</p>
            <p className="mt-1 font-display text-[22px] leading-none">
              {s.value}
              <span className="ml-1 text-[10px] font-normal text-muted/45">{s.unit}</span>
            </p>
          </div>
        ))}
      </div>

      <Link
        href="/certificate"
        className="mt-3 flex items-center justify-between gap-3 rounded-lg border border-line/[0.09] bg-panel/40 px-4 py-3 transition-colors hover:border-accent/25"
      >
        <span className="flex items-center gap-2 text-[12px]">
          <Award size={14} className="text-accent" />
          {pick({ zh: "结业证书", en: "Certificate" })}
          <span className="text-[10px] text-muted/45">
            {pick({ zh: "完成 36 节课 + 3 个项目解锁", en: "36 lessons + 3 projects to unlock" })}
          </span>
        </span>
        <ArrowRight size={13} className="text-muted/35" />
      </Link>

      {(allFavorites.length > 0 || Object.keys(notes).length > 0) && (
        <div className="mt-6 rounded-lg border border-line/[0.08] bg-panel/40 p-5">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold">
            <Sparkles size={13} className="text-accent" />
            {pick({ zh: `收藏与笔记 · ${allFavorites.length} / ${Object.keys(notes).length}`, en: `Favorites & notes · ${allFavorites.length} / ${Object.keys(notes).length}` })}
          </h2>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {allFavorites.length > 0 && (
              <div className="sm:col-span-2">
                <div className="flex items-center justify-between">
                  <p className="text-[10px] uppercase tracking-[0.12em] text-muted/40">
                    {pick({ zh: `我的收藏 · ${allFavorites.length}`, en: `My favorites · ${allFavorites.length}` })}
                  </p>
                  <Link href="/discover" className="text-[10px] text-muted/45 hover:text-accent">
                    {pick({ zh: "去发现更多", en: "Discover more" })}
                  </Link>
                </div>
                {favoriteItems.length > 0 ? (
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {favoriteItems.slice(0, 20).map((it) => (
                      <li key={it.id}>
                        <Link
                          href={it.href}
                          className="flex items-center gap-2 rounded border border-transparent px-1.5 py-1 text-[11.5px] text-muted/75 transition-colors hover:border-accent/20 hover:text-accent"
                        >
                          <span
                            className={`shrink-0 rounded px-1.5 py-0.5 text-[9px] leading-none ${
                              it.tone === "lesson"
                                ? "bg-accent/[0.14] text-accent"
                                : it.tone === "video"
                                  ? "bg-accent2/[0.14] text-accent2"
                                  : "bg-line/[0.08] text-muted/60"
                            }`}
                          >
                            {it.badge}
                          </span>
                          <span className="truncate">{it.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-2 text-[11px] text-muted/45">{pick({ zh: "已收藏的内容已失效", en: "Saved items are no longer available" })}</p>
                )}
              </div>
            )}
            {Object.keys(notes).length > 0 && (
              <div>
                <p className="text-[10px] uppercase tracking-[0.12em] text-muted/40">{pick({ zh: "最近笔记", en: "Recent notes" })}</p>
                <ul className="mt-2 space-y-1.5">
                  {Object.entries(notes)
                    .sort((a, b) => b[1].updatedAt.localeCompare(a[1].updatedAt))
                    .slice(0, 5)
                    .map(([id, n]) => {
                      const l = findLesson(id);
                      if (!l) return null;
                      return (
                        <li key={id}>
                          <Link href={`/learn?l=${id}`} className="block rounded border border-line/[0.06] px-2.5 py-1.5 hover:border-accent/25">
                            <span className="block truncate text-[11px] text-muted/75">{pick(l.navTitle)}</span>
                            <span className="mt-0.5 block truncate text-[10px] text-muted/40">{n.text}</span>
                          </Link>
                        </li>
                      );
                    })}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="card p-5 sm:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold">{t("account.progress")}</h2>
            <span className="text-xs text-muted">
              {completed.length} / {courseStats.lessons} · {pct}%
            </span>
          </div>
          <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-line/[0.08]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent2 transition-all duration-700"
              style={{ width: `${pct}%` }}
            />
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-3">
            {homeTracks.map((tr) => {
              const ids = new Set(tr.parts.map((p) => p.id));
              const list = allLessons.filter((l) => ids.has(l.partId));
              const c = list.filter((l) => done.has(l.id)).length;
              return (
                <div key={tr.id} className="rounded-lg border border-line/[0.08] px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {pick(tr.title)}
                  </div>
                  <div className="mt-1 text-[11px] text-muted/60">
                    {c}/{list.length}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card flex flex-col justify-between bg-gradient-to-br from-accent/[0.08] to-accent2/[0.06] p-5">
          <div>
            <p className="text-xs text-muted">{t("account.continue")}</p>
            <h3 className="mt-2 text-[15px] font-semibold leading-snug tracking-tight">
              {nextLesson ? pick(nextLesson.title) : pick({ zh: "全部课程已完成 🎉", en: "All lessons completed 🎉" })}
            </h3>
          </div>
          <Link href={nextLesson ? `/learn?l=${nextLesson.id}` : "/learn"} className="btn btn-primary mt-5 w-full text-xs">
            {nextLesson ? t("learn.continue") : t("learn.back")}
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {review.length > 0 && (
        <div className="mt-6 rounded-lg border border-accent/20 bg-accent/[0.04] p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-1.5 text-sm font-semibold">
              <RotateCcw size={13} className="text-accent" />
              {pick({ zh: `复习队列 · ${review.length}`, en: `Review queue · ${review.length}` })}
            </h2>
            <span className="text-[10px] text-muted/50">
              {pick({ zh: "自测低于 80% 的课节", en: "Lessons below 80% on self-check" })}
            </span>
          </div>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {review.slice(0, 6).map((r) => {
              const l = findLesson(r.lessonId);
              if (!l) return null;
              return (
                <li key={r.lessonId}>
                  <Link
                    href={`/learn?l=${l.id}`}
                    className="flex items-center gap-2.5 rounded-lg border border-line/[0.08] bg-canvas/40 px-3 py-2.5 text-[12px] transition-colors hover:border-accent/30"
                  >
                    <span className="min-w-0 flex-1 truncate text-muted/80">{pick(l.navTitle)}</span>
                    <span className="text-[10px] tabular-nums text-accent">
                      {r.score}/{r.total}
                    </span>
                    <ArrowRight size={11} className="shrink-0 text-muted/30" />
                  </Link>
                </li>
              );
            })}
          </ul>
          {review.length > 6 && (
            <p className="mt-2 text-[10px] text-muted/45">
              {pick({ zh: `还有 ${review.length - 6} 节待复习`, en: `${review.length - 6} more to review` })}
            </p>
          )}
        </div>
      )}

      <div className="mt-10">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold">{t("learn.completed")}</h2>
          <Link href="/projects" className="inline-flex items-center gap-1 text-[11px] text-accent">
            {pick({ zh: "实战项目", en: "Projects" })}
            <ArrowRight size={11} />
          </Link>
        </div>
        {!ready ? (
          <p className="mt-4 text-xs text-muted">{t("common.loading")}</p>
        ) : completed.length === 0 ? (
          <p className="mt-3 text-xs text-muted">
            {pick({ zh: "还没有完成的课程，从第一节开始吧。", en: "No completed lessons yet. Start with lesson one." })}
          </p>
        ) : (
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {completed.map((l) => (
              <li key={l.id}>
                <Link
                  href={`/learn?l=${l.id}`}
                  className="group flex items-center gap-3 rounded-lg border border-line/[0.08] bg-panel/40 px-4 py-3 text-sm transition-colors hover:border-accent/25"
                >
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gradient-to-br from-accent to-accent2 text-white">
                    <Check size={11} strokeWidth={4} />
                  </span>
                  <span className="min-w-0 flex-1 truncate text-[13px] text-ink/85 group-hover:text-accent">
                    {pick(l.title)}
                  </span>
                  <ArrowRight size={13} className="shrink-0 text-muted/25" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-10 text-[11px] text-muted/50">
        {user
          ? lang === "zh"
            ? "进度同时保存在本机与云端，换设备登录同一邮箱即可恢复。"
            : "Progress is stored locally and in the cloud. Sign in on any device to restore it."
          : lang === "zh"
            ? "当前学习数据保存在本机浏览器。登录后可跨设备同步，并保留自测与项目记录。"
            : "Learning data is stored in this browser. Sign in to sync across devices and keep quiz and project records."}
      </p>
    </div>
  );
}
