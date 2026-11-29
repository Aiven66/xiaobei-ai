"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, Search, Sun, Moon, UserRound, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { useApp } from "./Providers";

export function Nav() {
  const { t, pick, site, lang, user, toggleTheme, toggleLang } = useApp();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const links = [
    { href: "/learn", label: t("nav.learn") },
    { href: "/creators", label: t("nav.creators") },
    { href: "/news", label: t("nav.news") },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50">
      {site.announcement.enabled && (
        <div className="border-b border-line/[0.06] bg-panel/40">
          <div className="container-x flex h-9 items-center justify-center">
            <p className="truncate text-center text-xs font-medium text-muted">
              <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
              {pick(site.announcement.text)}
            </p>
          </div>
        </div>
      )}
      <div className="glass">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-2.5">
            <span className="transition-transform duration-500 group-hover:rotate-[10deg] group-hover:scale-105">
              <Logo size={34} />
            </span>
            <span className="font-display text-[19px] font-semibold tracking-tight">{pick(site.siteName)}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors ${
                  isActive(l.href) ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {isActive(l.href) && <span className="h-1 w-1 rounded-full bg-accent" />}
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href="/search"
              aria-label={t("nav.search")}
              className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line/5 hover:text-ink"
            >
              <Search size={17} />
            </Link>

            <button
              onClick={toggleTheme}
              aria-label={t("theme.dark")}
              className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line/5 hover:text-ink"
            >
              <Moon size={17} className="dark:hidden" />
              <Sun size={17} className="hidden dark:block" />
            </button>

            <button
              onClick={toggleLang}
              aria-label={t("lang.label")}
              className="hidden h-9 min-w-9 items-center justify-center rounded-full px-2.5 text-xs font-semibold text-muted transition-colors hover:bg-line/5 hover:text-ink sm:flex"
            >
              {lang === "zh" ? "EN" : "中"}
            </button>

            {user ? (
              <Link
                href="/account"
                className="hidden h-9 items-center gap-2 rounded-full border border-line/10 bg-panel/60 pl-1.5 pr-3 text-xs font-medium text-ink transition-colors hover:border-accent/40 sm:flex"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-accent to-accent2 text-[11px] font-bold text-white">
                  {(user.displayName || user.email).slice(0, 1).toUpperCase()}
                </span>
                {t("nav.account")}
              </Link>
            ) : (
              <Link href="/login" className="btn btn-primary hidden h-9 !px-4 !py-0 text-[13px] sm:inline-flex">
                {t("nav.login")}
              </Link>
            )}

            <button
              className="grid h-9 w-9 place-items-center rounded-full text-ink md:hidden"
              onClick={() => setOpen(true)}
              aria-label={t("nav.menu")}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-[86%] max-w-sm border-l border-line/10 bg-canvas p-5 shadow-2xl">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2 text-base font-semibold">
                <Logo size={30} />
                {pick(site.siteName)}
              </span>
              <button
                className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-line/5"
                onClick={() => setOpen(false)}
                aria-label={t("common.close")}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-medium ${
                    isActive(l.href) ? "bg-accent/10 text-ink" : "text-muted hover:bg-line/5"
                  }`}
                >
                  {l.label}
                  <ArrowRight size={16} className="opacity-40" />
                </Link>
              ))}
              <Link href="/search" className="flex items-center justify-between rounded-xl px-4 py-3 text-[15px] text-muted hover:bg-line/5">
                {t("nav.search")}
                <Search size={16} className="opacity-40" />
              </Link>
            </nav>

            <div className="hairline my-5" />

            <div className="flex items-center gap-2">
              <button onClick={toggleTheme} className="btn btn-ghost flex-1 text-xs">
                <Sun size={15} className="hidden dark:block" />
                <Moon size={15} className="dark:hidden" />
                {t("theme.dark")}
              </button>
              <button onClick={toggleLang} className="btn btn-ghost flex-1 text-xs">
                {lang === "zh" ? "English" : "中文"}
              </button>
            </div>

            <div className="mt-4">
              {user ? (
                <Link href="/account" className="btn btn-primary w-full">
                  <UserRound size={16} />
                  {t("nav.account")}
                </Link>
              ) : (
                <Link href="/login" className="btn btn-primary w-full">
                  {t("nav.login")}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
