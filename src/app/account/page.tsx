"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Check, LogOut, Sparkles } from "lucide-react";
import { useApp } from "@/components/Providers";
import { useProgress } from "@/components/useProgress";
import { allLessons, courseStats } from "@/data/course";
import { homeTracks } from "@/data/course-home";

export default function AccountPage() {
  const { t, pick, lang, user, userLoading, setUser, refreshUser } = useApp();
  const { done, ready } = useProgress();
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

  if (!user) {
    return (
      <div className="container-x flex min-h-[62vh] flex-col items-center justify-center py-16 text-center">
        <Sparkles size={24} className="text-accent" />
        <h1 className="mt-4 text-2xl font-semibold tracking-tight">{t("account.title")}</h1>
        <p className="mt-2 max-w-sm text-sm text-muted">{t("account.desc")}</p>
        <div className="mt-6 flex gap-3">
          <Link href="/login" className="btn btn-primary">
            {t("nav.login")}
            <ArrowRight size={15} />
          </Link>
          <Link href="/register" className="btn btn-ghost">
            {t("auth.register")}
          </Link>
        </div>
      </div>
    );
  }

  const completed = allLessons.filter((l) => done.has(l.id));
  const pct = Math.round((completed.length / courseStats.lessons) * 100);
  const nextLesson = allLessons.find((l) => !done.has(l.id));

  return (
    <div className="container-x py-12 sm:py-16">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-accent to-accent2 text-xl font-bold text-white">
            {(user.displayName || user.email).slice(0, 1).toUpperCase()}
          </span>
          <div>
            <h1 className="text-xl font-semibold tracking-tight">{user.displayName || t("account.title")}</h1>
            <p className="mt-0.5 text-xs text-muted">{user.email}</p>
          </div>
        </div>
        <button onClick={logout} disabled={loggingOut} className="btn btn-ghost self-start text-xs disabled:opacity-60">
          <LogOut size={14} />
          {t("auth.logout")}
        </button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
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

      <div className="mt-10">
        <h2 className="text-sm font-semibold">{t("learn.completed")}</h2>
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
        {lang === "zh"
          ? "进度同时保存在本机与云端，换设备登录同一邮箱即可恢复。"
          : "Progress is stored locally and in the cloud. Sign in on any device to restore it."}
      </p>
    </div>
  );
}
