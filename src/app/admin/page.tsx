"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BarChart3,
  BookOpen,
  Check,
  Loader2,
  LogOut,
  Plus,
  RefreshCw,
  Rss,
  Save,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
} from "lucide-react";
import { Logo } from "@/components/Logo";
import { useApp } from "@/components/Providers";
import type { NewsSource, ResourceSource, SiteConfig } from "@/data/site";

interface Stats {
  users: number;
  news: number;
  progress: number;
  lessons: number;
  creators: number;
  resources: number;
  resourceSources: number;
}

type Phase = "checking" | "login" | "ready";

function Toggle({
  checked,
  onChange,
  label,
  desc,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  desc?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-2.5">
      <div>
        <p className="text-sm font-medium">{label}</p>
        {desc && <p className="mt-0.5 text-[11px] text-muted/70">{desc}</p>}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-10 shrink-0 rounded-full transition-colors ${
          checked ? "bg-gradient-to-r from-accent to-accent2" : "bg-line/15"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-[18px]" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

export default function AdminPage() {
  const { t, pick, lang } = useApp();
  const [phase, setPhase] = useState<Phase>("checking");
  const [cfg, setCfg] = useState<SiteConfig | null>(null);
  const [stats, setStats] = useState<Stats | null>(null);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [busy, setBusy] = useState<"login" | "save" | "refresh" | "logout" | null>(null);
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  const notify = (msg: string, ok = true) => {
    setToast({ msg, ok });
    window.setTimeout(() => setToast(null), 2600);
  };

  const load = useCallback(async () => {
    const r = await fetch("/api/admin/config", { cache: "no-store" });
    if (!r.ok) {
      setPhase("login");
      return;
    }
    const d = await r.json();
    setCfg(d.config);
    setStats(d.stats);
    setPhase("ready");
  }, []);

  useEffect(() => {
    fetch("/api/admin/me", { cache: "no-store" })
      .then((r) => (r.ok ? load() : setPhase("login")))
      .catch(() => setPhase("login"));
  }, [load]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setBusy("login");
    try {
      const r = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      if (!r.ok) {
        setLoginError(t("admin.unauthorized"));
        return;
      }
      await load();
    } catch {
      setLoginError(t("admin.error"));
    } finally {
      setBusy(null);
    }
  };

  const save = async () => {
    if (!cfg) return;
    setBusy("save");
    try {
      const r = await fetch("/api/admin/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cfg),
      });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) {
        notify(d?.error ?? t("admin.error"), false);
        return;
      }
      setCfg(d.config);
      setStats(d.stats);
      notify(t("admin.saved"));
    } catch {
      notify(t("admin.error"), false);
    } finally {
      setBusy(null);
    }
  };

  const refresh = async () => {
    setBusy("refresh");
    try {
      const r = await fetch("/api/admin/refresh", { method: "POST" });
      const d = await r.json().catch(() => ({}));
      if (!r.ok) {
        notify(d?.error ?? t("admin.error"), false);
        return;
      }
      notify(`${t("admin.refreshed")} · +${d.count ?? 0}`);
      const s = await fetch("/api/admin/config", { cache: "no-store" });
      if (s.ok) {
        const sd = await s.json();
        setStats(sd.stats);
      }
    } catch {
      notify(t("admin.error"), false);
    } finally {
      setBusy(null);
    }
  };

  const logout = async () => {
    setBusy("logout");
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setPhase("login");
      setCfg(null);
      setStats(null);
      setPassword("");
    } finally {
      setBusy(null);
    }
  };

  const patch = (p: Partial<SiteConfig>) => setCfg((c) => (c ? { ...c, ...p } : c));

  const updateSource = (index: number, p: Partial<NewsSource>) => {
    setCfg((c) => {
      if (!c) return c;
      const sources = c.sources.map((s, i) => (i === index ? { ...s, ...p } : s));
      return { ...c, sources };
    });
  };

  const addSource = () => {
    setCfg((c) => {
      if (!c) return c;
      const source: NewsSource = {
        id: `custom-${Date.now()}`,
        name: lang === "zh" ? "新信息源" : "New source",
        type: "rss",
        url: "",
        enabled: true,
      };
      return { ...c, sources: [...c.sources, source] };
    });
  };

  const removeSource = (index: number) => {
    setCfg((c) => (c ? { ...c, sources: c.sources.filter((_, i) => i !== index) } : c));
  };

  const updateResourceSource = (index: number, p: Partial<ResourceSource>) => {
    setCfg((c) => {
      if (!c) return c;
      const resourceSources = c.resourceSources.map((s, i) => (i === index ? { ...s, ...p } : s));
      return { ...c, resourceSources };
    });
  };

  const addResourceSource = () => {
    setCfg((c) => {
      if (!c) return c;
      const source: ResourceSource = {
        id: `res-${Date.now()}`,
        name: lang === "zh" ? "新学习源" : "New source",
        type: "rss",
        url: "",
        enabled: true,
        limit: 10,
      };
      return { ...c, resourceSources: [...c.resourceSources, source] };
    });
  };

  const removeResourceSource = (index: number) => {
    setCfg((c) => (c ? { ...c, resourceSources: c.resourceSources.filter((_, i) => i !== index) } : c));
  };

  if (phase === "checking") {
    return (
      <div className="container-x flex min-h-[60vh] items-center justify-center gap-2 text-sm text-muted">
        <Loader2 size={16} className="animate-spin" />
        {t("common.loading")}
      </div>
    );
  }

  if (phase === "login") {
    return (
      <div className="relative overflow-hidden">
        <div className="aurora !h-[60%] !opacity-25">
          <span className="a" />
          <span className="b" />
        </div>
        <div className="container-x relative flex min-h-[74vh] items-center justify-center py-14">
          <div className="w-full max-w-md">
            <div className="mb-7 flex flex-col items-center text-center">
              <div className="grid h-14 w-14 place-items-center rounded-2xl border border-accent/20 bg-accent/[0.08] text-accent">
                <ShieldCheck size={24} />
              </div>
              <h1 className="mt-4 text-xl font-semibold tracking-tight">{t("admin.title")}</h1>
              <p className="mt-2 text-sm text-muted">{t("admin.login")}</p>
            </div>

            <form onSubmit={login} className="card p-6">
              <label className="block text-xs font-medium text-muted">{t("admin.username")}</label>
              <input
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="field mt-2"
                placeholder="Aiven"
                autoComplete="username"
                required
              />
              <label className="mt-4 block text-xs font-medium text-muted">{t("admin.password")}</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field mt-2"
                placeholder="••••••••"
                autoComplete="current-password"
                required
              />
              {loginError && (
                <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-500">{loginError}</p>
              )}
              <button type="submit" disabled={busy === "login"} className="btn btn-primary mt-6 w-full disabled:opacity-60">
                {busy === "login" ? <Loader2 size={16} className="animate-spin" /> : <ShieldCheck size={16} />}
                {t("admin.enter")}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  if (!cfg) return null;

  const statCards = [
    { icon: BookOpen, label: t("admin.lessons"), value: stats?.lessons ?? 0 },
    { icon: BarChart3, label: pick({ zh: "学习资源", en: "Resources" }), value: stats?.resources ?? 0 },
    { icon: Users, label: pick({ zh: "注册用户", en: "Users" }), value: stats?.users ?? 0 },
    { icon: Rss, label: t("admin.newsCount"), value: stats?.news ?? 0 },
  ];

  return (
    <div className="container-x py-8 sm:py-12">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Logo size={34} />
          <div>
            <h1 className="text-lg font-semibold tracking-tight">{pick(cfg.siteName) || t("admin.title")}</h1>
            <p className="text-[11px] text-muted">{t("admin.title")}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={() => void refresh()} disabled={busy === "refresh"} className="btn btn-ghost !px-3.5 !py-2 text-xs disabled:opacity-60">
            <RefreshCw size={13} className={busy === "refresh" ? "animate-spin" : ""} />
            {t("admin.refreshNews")}
          </button>
          <button onClick={() => void save()} disabled={busy === "save"} className="btn btn-primary !px-4 !py-2 text-xs disabled:opacity-60">
            {busy === "save" ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
            {t("admin.save")}
          </button>
          <button onClick={() => void logout()} disabled={busy === "logout"} className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-line/5 hover:text-ink" aria-label={t("admin.logout")}>
            <LogOut size={16} />
          </button>
        </div>
      </div>

      <div className="mt-7 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {statCards.map((s) => (
          <div key={s.label} className="card flex items-center gap-3 p-4">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-accent/10 text-accent">
              <s.icon size={16} />
            </span>
            <div>
              <p className="text-lg font-semibold leading-none tabular-nums">{s.value}</p>
              <p className="mt-1 text-[11px] text-muted">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className="card p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Settings size={15} className="text-accent" />
            {t("admin.section.site")}
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[11px] text-muted">{t("admin.siteName")} · 中文</label>
              <input
                value={cfg.siteName.zh}
                onChange={(e) => patch({ siteName: { ...cfg.siteName, zh: e.target.value } })}
                className="field mt-1.5 !py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] text-muted">{t("admin.siteName")} · English</label>
              <input
                value={cfg.siteName.en}
                onChange={(e) => patch({ siteName: { ...cfg.siteName, en: e.target.value } })}
                className="field mt-1.5 !py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] text-muted">{t("admin.tagline")} · 中文</label>
              <input
                value={cfg.tagline.zh}
                onChange={(e) => patch({ tagline: { ...cfg.tagline, zh: e.target.value } })}
                className="field mt-1.5 !py-2.5 text-sm"
              />
            </div>
            <div>
              <label className="text-[11px] text-muted">{t("admin.tagline")} · English</label>
              <input
                value={cfg.tagline.en}
                onChange={(e) => patch({ tagline: { ...cfg.tagline, en: e.target.value } })}
                className="field mt-1.5 !py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="mt-4">
            <Toggle
              checked={cfg.announcement.enabled}
              onChange={(v) => patch({ announcement: { ...cfg.announcement, enabled: v } })}
              label={t("admin.announcementOn")}
            />
            <div className="grid gap-2 sm:grid-cols-2">
              <input
                value={cfg.announcement.text.zh}
                onChange={(e) => patch({ announcement: { ...cfg.announcement, text: { ...cfg.announcement.text, zh: e.target.value } } })}
                className="field !py-2.5 text-xs"
                placeholder={t("admin.announcement") + " · 中文"}
              />
              <input
                value={cfg.announcement.text.en}
                onChange={(e) => patch({ announcement: { ...cfg.announcement, text: { ...cfg.announcement.text, en: e.target.value } } })}
                className="field !py-2.5 text-xs"
                placeholder={t("admin.announcement") + " · English"}
              />
            </div>
          </div>

          <div className="mt-3 divide-y divide-line/[0.06]">
            <Toggle
              checked={cfg.showNews}
              onChange={(v) => patch({ showNews: v })}
              label={t("admin.showNews")}
            />
            <Toggle
              checked={cfg.showLeaderboard}
              onChange={(v) => patch({ showLeaderboard: v })}
              label={t("admin.showLeaderboard")}
            />
          </div>
        </section>

        <section className="card p-5">
          <h2 className="flex items-center gap-2 text-sm font-semibold">
            <Rss size={15} className="text-accent" />
            {t("admin.section.news")}
          </h2>

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div>
              <label className="text-[11px] text-muted">{t("admin.interval")}</label>
              <input
                type="number"
                min={5}
                max={1440}
                value={cfg.newsIntervalMinutes}
                onChange={(e) => patch({ newsIntervalMinutes: Number(e.target.value) })}
                className="field mt-1.5 !py-2.5 text-sm"
              />
            </div>
            <div className="flex items-end">
              <div className="w-full">
                <Toggle
                  checked={cfg.newsAutoRefresh}
                  onChange={(v) => patch({ newsAutoRefresh: v })}
                  label={t("admin.autoRefresh")}
                />
              </div>
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">{t("admin.sources")}</h3>
            <button onClick={addSource} className="inline-flex items-center gap-1 text-[11px] text-accent hover:underline">
              <Plus size={12} />
              {pick({ zh: "添加", en: "Add" })}
            </button>
          </div>

          <div className="mt-2 space-y-2">
            {cfg.sources.map((s, i) => (
              <div key={s.id} className="rounded-xl border border-line/[0.08] p-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => updateSource(i, { enabled: !s.enabled })}
                    className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                      s.enabled
                        ? "border-transparent bg-gradient-to-br from-accent to-accent2 text-[#06121a]"
                        : "border-line/20 text-transparent"
                    }`}
                    aria-label={t("admin.enabled")}
                  >
                    <Check size={11} strokeWidth={4} />
                  </button>
                  <input
                    value={s.name}
                    onChange={(e) => updateSource(i, { name: e.target.value })}
                    className="field !w-auto min-w-0 flex-1 !px-2.5 !py-1.5 text-xs"
                    placeholder="Name"
                  />
                  <select
                    value={s.type}
                    onChange={(e) => updateSource(i, { type: e.target.value === "hn" ? "hn" : "rss" })}
                    className="field !w-auto !px-2 !py-1.5 text-[11px]"
                  >
                    <option value="rss">RSS</option>
                    <option value="hn">HN</option>
                  </select>
                  <button
                    onClick={() => removeSource(i)}
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted/50 hover:bg-red-500/10 hover:text-red-500"
                    aria-label="remove"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
                <input
                  value={s.url}
                  onChange={(e) => updateSource(i, { url: e.target.value })}
                  className="field mt-2 !px-2.5 !py-1.5 font-mono text-[10.5px]"
                  placeholder="https://example.com/feed"
                />
              </div>
            ))}
          </div>

          <p className="mt-3 text-[10.5px] leading-relaxed text-muted/50">
            {pick({
              zh: "RSS 用于新闻站点，HN 用于 Hacker News Algolia 接口。采集频率单位为分钟，保存后生效。",
              en: "RSS for news sites, HN for the Hacker News Algolia API. Interval is in minutes and applies after saving.",
            })}
          </p>
        </section>
      </div>

      <section className="card mt-6 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-sm font-semibold">
              <Sparkles size={15} className="text-accent" />
              {pick({ zh: "学习资源采集源", en: "Learning resource sources" })}
            </h2>
            <p className="mt-1 text-[10.5px] text-muted/55">
              {pick({
                zh: `当前资源库 ${stats?.resources ?? 0} 篇 · 来自 ${stats?.resourceSources ?? 0} 个来源。保存后由采集任务读取配置。`,
                en: `${stats?.resources ?? 0} resources from ${stats?.resourceSources ?? 0} sources. The crawler reads this config after saving.`,
              })}
            </p>
          </div>
          <button onClick={addResourceSource} className="inline-flex items-center gap-1 text-[11px] text-accent hover:underline">
            <Plus size={12} />
            {pick({ zh: "添加学习源", en: "Add source" })}
          </button>
        </div>

        <div className="mt-3 grid gap-2 lg:grid-cols-2">
          {cfg.resourceSources.map((s, i) => (
            <div key={s.id} className="rounded-xl border border-line/[0.08] p-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => updateResourceSource(i, { enabled: !s.enabled })}
                  className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
                    s.enabled
                      ? "border-transparent bg-gradient-to-br from-accent to-accent2 text-[#06121a]"
                      : "border-line/20 text-transparent"
                  }`}
                  aria-label={t("admin.enabled")}
                >
                  <Check size={11} strokeWidth={4} />
                </button>
                <input
                  value={s.name}
                  onChange={(e) => updateResourceSource(i, { name: e.target.value })}
                  className="field !w-auto min-w-0 flex-1 !px-2.5 !py-1.5 text-xs"
                  placeholder="Name"
                />
                <select
                  value={s.type}
                  onChange={(e) =>
                    updateResourceSource(i, {
                      type: e.target.value as ResourceSource["type"],
                    })
                  }
                  className="field !w-auto !px-2 !py-1.5 text-[11px]"
                >
                  <option value="feishu">{pick({ zh: "飞书", en: "Feishu" })}</option>
                  <option value="rss">RSS</option>
                  <option value="web">{pick({ zh: "网页", en: "Web" })}</option>
                  <option value="x">X</option>
                </select>
                <input
                  type="number"
                  min={1}
                  max={200}
                  value={s.limit ?? 10}
                  onChange={(e) => updateResourceSource(i, { limit: Number(e.target.value) })}
                  className="field !w-16 !px-2 !py-1.5 text-center text-[11px]"
                  aria-label="limit"
                />
                <button
                  onClick={() => removeResourceSource(i)}
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-md text-muted/50 hover:bg-red-500/10 hover:text-red-500"
                  aria-label="remove"
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <input
                value={s.url}
                onChange={(e) => updateResourceSource(i, { url: e.target.value })}
                className="field mt-2 !px-2.5 !py-1.5 font-mono text-[10.5px]"
                placeholder="https://waytoagi.feishu.cn/wiki/... / https://x.com/handle"
              />
            </div>
          ))}
        </div>

        <p className="mt-3 text-[10.5px] leading-relaxed text-muted/50">
          {pick({
            zh: "采集任务：npm run crawl（可加 --skip-feishu）。飞书源需要本机 lark-cli 登录；X 源使用公开镜像读取，仅采集长文与课程类内容并自动去重、打分、打标签。",
            en: "Run npm run crawl (optionally --skip-feishu). Feishu needs local lark-cli auth; X uses a public mirror and only long-form posts are kept, then deduped, scored and tagged.",
          })}
        </p>
      </section>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line/[0.08] bg-panel/40 px-5 py-4">
        <p className="flex items-center gap-2 text-[11px] text-muted/60">
          <BarChart3 size={13} />
          {pick({
            zh: `累计学习记录 ${stats?.progress ?? 0} 条 · 课程内容为静态数据，可在代码中维护`,
            en: `${stats?.progress ?? 0} progress records · lessons are static data in code`,
          })}
        </p>
        <button onClick={() => void save()} disabled={busy === "save"} className="btn btn-primary !px-5 !py-2 text-xs disabled:opacity-60">
          {busy === "save" ? <Loader2 size={13} className="animate-spin" /> : <Save size={13} />}
          {t("admin.save")}
        </button>
      </div>

      {toast && (
        <div
          className={`fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full px-4 py-2 text-xs font-medium shadow-lg ${
            toast.ok ? "bg-ink text-canvas" : "bg-red-500 text-white"
          }`}
        >
          {toast.msg}
        </div>
      )}
    </div>
  );
}
