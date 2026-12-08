"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Loader2, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useApp } from "@/components/Providers";

export default function RegisterPage() {
  const { t, pick, refreshUser } = useApp();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [countdown, setCountdown] = useState(0);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

  const sendCode = async () => {
    setError("");
    if (!emailOk) {
      setError(pick({ zh: "请输入有效的邮箱地址", en: "Enter a valid email" }));
      return;
    }
    setSending(true);
    try {
      const r = await fetch("/api/auth/send-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, purpose: "register" }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(data?.error ?? pick({ zh: "验证码发送失败", en: "Failed to send code" }));
        return;
      }
      setSent(true);
      setCountdown(data?.resendIn ?? 60);
    } catch {
      setError(pick({ zh: "网络异常，请稍后再试", en: "Network error, try again" }));
    } finally {
      setSending(false);
    }
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!emailOk) {
      setError(t("auth.error.email"));
      return;
    }
    if (!/^\d{6}$/.test(code)) {
      setError(pick({ zh: "请输入 6 位邮箱验证码", en: "Enter the 6-digit code" }));
      return;
    }
    setLoading(true);
    try {
      const r = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, code, displayName: name.trim() || undefined }),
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
            <p className="mt-2 text-sm text-muted">
              {pick({ zh: "用邮箱验证码注册，30 秒完成。", en: "Sign up with an email code in 30 seconds." })}
            </p>
          </div>

          <form onSubmit={submit} className="card p-6 sm:p-7">
            <label className="block text-xs font-medium text-muted">
              {pick({ zh: "邮箱", en: "Email" })}
            </label>
            <div className="mt-2 flex gap-2">
              <div className="relative min-w-0 flex-1">
                <Mail size={14} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted/40" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="field !pl-9"
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                />
              </div>
              <button
                type="button"
                onClick={sendCode}
                disabled={sending || countdown > 0 || !emailOk}
                className="btn shrink-0 !px-3.5 !py-2.5 text-[12px] disabled:opacity-50"
              >
                {sending ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : countdown > 0 ? (
                  `${countdown}s`
                ) : sent ? (
                  pick({ zh: "重新发送", en: "Resend" })
                ) : (
                  pick({ zh: "获取验证码", en: "Send code" })
                )}
              </button>
            </div>

            <label className="mt-4 block text-xs font-medium text-muted">
              {pick({ zh: "验证码", en: "Verification code" })}
            </label>
            <input
              value={code}
              onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              className="field mt-2 tracking-[0.3em]"
              placeholder="6 位数字"
              inputMode="numeric"
              autoComplete="one-time-code"
              required
            />
            <p className="mt-2 text-[11px] text-muted/70">
              {sent
                ? pick({ zh: `验证码已发送至 ${email}，10 分钟内有效。`, en: `Code sent to ${email}, valid for 10 minutes.` })
                : pick({ zh: "点击「获取验证码」，我们会向你的邮箱发送 6 位验证码。", en: "Click “Send code” and we’ll email you a 6-digit code." })}
            </p>

            <label className="mt-4 block text-xs font-medium text-muted">
              {pick({ zh: "昵称（可选）", en: "Display name (optional)" })}
            </label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="field mt-2"
              placeholder={pick({ zh: "小北同学", en: "Your name" })}
              autoComplete="nickname"
              maxLength={24}
            />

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
