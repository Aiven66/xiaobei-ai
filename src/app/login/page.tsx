"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, Eye, EyeOff, Loader2, Mail } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useApp } from "@/components/Providers";

type Method = "code" | "password";

export default function LoginPage() {
  const { t, pick, refreshUser } = useApp();
  const router = useRouter();
  const [method, setMethod] = useState<Method>("code");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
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
        body: JSON.stringify({ email, purpose: "login" }),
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
    if (method === "password" && password.length < 8) {
      setError(t("auth.error.password"));
      return;
    }
    if (method === "code" && !/^\d{6}$/.test(code)) {
      setError(pick({ zh: "请输入 6 位邮箱验证码", en: "Enter the 6-digit code" }));
      return;
    }

    setLoading(true);
    try {
      const r = await fetch(method === "code" ? "/api/auth/login-code" : "/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(method === "code" ? { email, code } : { email, password }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(data?.error ?? pick({ zh: "登录失败，请检查邮箱或验证码", en: "Sign in failed" }));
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
        <span className="a" />
        <span className="b" />
      </div>
      <div className="container-x relative flex min-h-[72vh] items-center justify-center py-14">
        <div className="w-full max-w-md">
          <div className="mb-7 flex flex-col items-center text-center">
            <Logo size={48} />
            <h1 className="mt-4 text-2xl font-semibold tracking-tight">{t("auth.login.title")}</h1>
            <p className="mt-2 text-sm text-muted">{t("auth.login.desc")}</p>
          </div>

          <form onSubmit={submit} className="card p-6 sm:p-7">
            <div className="mb-5 flex rounded-full border border-line/[0.12] p-0.5">
              {([
                { id: "code", zh: "验证码登录", en: "Email code" },
                { id: "password", zh: "密码登录", en: "Password" },
              ] as const).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => { setMethod(m.id); setError(""); }}
                  className={`flex-1 rounded-full py-1.5 text-[12px] transition-colors ${
                    method === m.id ? "bg-ink/10 font-medium text-ink" : "text-muted/60 hover:text-ink"
                  }`}
                >
                  {pick({ zh: m.zh, en: m.en })}
                </button>
              ))}
            </div>

            <label className="block text-xs font-medium text-muted">{t("auth.email")}</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field mt-2"
              placeholder="you@example.com"
              autoComplete="email"
              required
            />

            {method === "code" ? (
              <>
                <label className="mt-4 block text-xs font-medium text-muted">
                  {pick({ zh: "验证码", en: "Verification code" })}
                </label>
                <div className="mt-2 flex gap-2">
                  <input
                    value={code}
                    onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                    className="field min-w-0 flex-1 tracking-[0.3em]"
                    placeholder="6 位数字"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    required
                  />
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
                <p className="mt-2 flex items-center gap-1 text-[11px] text-muted/70">
                  <Mail size={11} />
                  {sent
                    ? pick({ zh: `验证码已发送至 ${email}`, en: `Code sent to ${email}` })
                    : pick({ zh: "免密码登录，验证码 10 分钟内有效。", en: "No password needed. Code valid for 10 minutes." })}
                </p>
              </>
            ) : (
              <>
                <label className="mt-4 block text-xs font-medium text-muted">{t("auth.password")}</label>
                <div className="relative mt-2">
                  <input
                    type={show ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="field !pr-11"
                    placeholder="••••••••"
                    autoComplete="current-password"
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
              </>
            )}

            {error && <p className="mt-4 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-500">{error}</p>}

            <button type="submit" disabled={loading} className="btn btn-primary mt-6 w-full disabled:opacity-60">
              {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowRight size={16} />}
              {loading ? t("auth.loading") : t("auth.login")}
            </button>

            <p className="mt-5 text-center text-xs text-muted">
              {t("auth.toRegister")}?{" "}
              <Link href="/register" className="font-medium text-accent hover:underline">
                {t("auth.register")}
              </Link>
            </p>
          </form>

          <p className="mt-6 text-center text-[11px] text-muted/50">
            {pick({
              zh: "无需注册也可以学习，登录仅用于云端同步进度。",
              en: "Learning needs no account. Sign in only to sync progress.",
            })}
          </p>
        </div>
      </div>
    </div>
  );
}
