"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ArrowRight, Eye, EyeOff, Loader2 } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useApp } from "@/components/Providers";

export default function RegisterPage() {
  const { t, pick, refreshUser } = useApp();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setError(t("auth.error.email"));
      return;
    }
    if (password.length < 8) {
      setError(t("auth.error.password"));
      return;
    }
    setLoading(true);
    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName: name.trim() || undefined }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(data?.error ?? pick({ zh: "注册失败，请稍后再试", en: "Sign up failed, try again" }));
        return;
      }
      await refreshUser();
      router.push("/learn");
      router.refresh();
    } catch {
      setError(pick({ zh: "网络异常，请稍后再试", en: "Network error, try again" }));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative overflow-hidden">
      <div className="aurora !h-[60%] !opacity-25">
        <span className="b" />
        <span className="c" />
      </div>
      <div className="container-x relative flex min-h-[72vh] items-center justify-center py-14">
        <div className="w-full max-w-md">
          <div className="mb-7 flex flex-col items-center text-center">
            <Logo size={48} />
            <h1 className="mt-4 text-2xl font-semibold tracking-tight">{t("auth.register.title")}</h1>
            <p className="mt-2 text-sm text-muted">{t("auth.register.desc")}</p>
          </div>

          <form onSubmit={submit} className="card p-6 sm:p-7">
            <label className="block text-xs font-medium text-muted">{t("auth.name")}</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field mt-2"
              placeholder={pick({ zh: "小北同学", en: "Your name" })}
              autoComplete="nickname"
              maxLength={24}
            />

            <label className="mt-4 block text-xs font-medium text-muted">{t("auth.email")}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field mt-2"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            <label className="mt-4 block text-xs font-medium text-muted">{t("auth.password")}</label>
            <div className="relative mt-2">
              <input
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="field !pr-11"
                placeholder={pick({ zh: "至少 8 位", en: "At least 8 characters" })}
                autoComplete="new-password"
                required
              />
              <button
                type="button"
                onClick={() => setShow((v) => !v)}
                className="absolute right-3 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-muted/60 hover:text-ink"
                aria-label={show ? "hide" : "show"}
              >
                {show ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </div>

            {error && <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-500">{error}</p>}

            <button type="submit" disabled={loading} className="btn btn-primary mt-6 w-full disabled:opacity-60">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
              {loading ? t("auth.loading") : t("auth.register")}
            </button>

            <p className="mt-5 text-center text-xs text-muted">
              {t("auth.toLogin")}?{" "}
              <Link href="/login" className="font-medium text-accent hover:underline">
                {t("auth.login")}
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
