"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Search, Sun, UserRound, X } from "lucide-react";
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
    { href: "/", label: t("nav.home") },
    { href: "/learn", label: t("nav.learn") },
    { href: "/discover", label: t("nav.discover") },
    { href: "/map", label: t("nav.map") },
    { href: "/projects", label: t("nav.projects") },
    { href: "/creators", label: t("nav.creators") },
  ];

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50">
      {site.announcement.enabled && (
        <div className="border-b border-line/[0.08] bg-canvas/90">
          <div className="container-x flex h-8 items-center justify-center">
            <p className="truncate text-center text-[10px] tracking-[0.04em] text-muted/80">
              <span className="mr-2 inline-block h-1 w-1 rounded-full bg-accent align-middle" />
              {pick(site.announcement.text)}
            </p>
          </div>
        </div>
      )}

      <div className="glass">
        <div className="container-x flex h-16 items-center justify-between gap-4">
          <Link href="/" className="group flex items-center gap-2.5">
            <Logo size={34} />
            <span className="flex flex-col">
              <span className="font-display text-[17px] leading-none tracking-tight">
                {pick(site.siteName)}
              </span>
              <span className="mono mt-1 text-[7.5px] uppercase leading-none tracking-[0.19em] text-muted/55">
                AI Learning Platform
              </span>
            </span>
          </Link>

          <nav className="hidden h-16 items-center lg:flex">
            {links.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                className={`relative flex h-16 items-center gap-1.5 px-4 text-[13px] transition-colors ${
                  isActive(l.href) ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span className="mono text-[9px] text-accent">0{i + 1}</span>
                {l.label}
                {isActive(l.href) && <span className="absolute inset-x-3 bottom-0 h-[2px] bg-accent" />}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <Link
              href="/search"
              aria-label={t("nav.search")}
              className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line/[0.06] hover:text-ink"
            >
              <Search size={16} />
            </Link>

            <button
              onClick={toggleTheme}
              aria-label={t("theme.dark")}
              className="grid h-9 w-9 place-items-center rounded-full text-muted transition-colors hover:bg-line/[0.06] hover:text-ink"
            >
              <Moon size={16} className="dark:hidden" />
              <Sun size={16} className="hidden dark:block" />
            </button>

            <button
              onClick={toggleLang}
              aria-label={t("lang.label")}
              className="mono hidden h-9 items-center justify-center rounded-full px-2 text-[10px] tracking-[0.1em] text-muted transition-colors hover:text-ink sm:flex"
            >
              {lang === "zh" ? "EN" : "中"}
            </button>

            <span className="mx-1 hidden h-4 w-px bg-line/15 lg:block" />

            {user ? (
              <Link
                href="/account"
                className="hidden h-9 items-center gap-2 rounded-full text-[12px] text-muted transition-colors hover:text-ink sm:flex"
              >
                <span className="grid h-6 w-6 place-items-center rounded-full bg-gradient-to-br from-accent to-accent2 text-[10px] font-semibold text-[#140c07]">
                  {(user.displayName || user.email).slice(0, 1).toUpperCase()}
                </span>
                {t("nav.account")}
              </Link>
            ) : (
              <Link
                href="/login"
                className="hidden h-9 items-center rounded-full px-2 text-[12px] text-muted transition-colors hover:text-ink sm:flex"
              >
                {t("nav.login")}
              </Link>
            )}

            <Link href="/learn" className="btn btn-primary hidden !px-4 !py-2 text-[12px] lg:inline-flex">
              {pick({ zh: "开始学习", en: "Start" })}
              <ArrowUpRight size={13} />
            </Link>

            <button
              className="grid h-9 w-9 place-items-center rounded-full text-ink lg:hidden"
              onClick={() => setOpen(true)}
              aria-label={t("nav.menu")}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col border-l border-line/[0.12] bg-canvas p-5">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <Logo size={30} />
                <span className="font-display text-[16px]">{pick(site.siteName)}</span>
              </span>
              <button
                className="grid h-9 w-9 place-items-center rounded-full text-muted hover:bg-line/[0.06]"
                onClick={() => setOpen(false)}
                aria-label={t("common.close")}
              >
                <X size={20} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col">
              {links.map((l, i) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className={`flex items-center gap-3 border-b border-line/[0.08] py-4 text-[15px] ${
                    isActive(l.href) ? "text-ink" : "text-muted"
                  }`}
                >
                  <span className="mono text-[10px] text-accent">0{i + 1}</span>
                  {l.label}
                  <ArrowUpRight size={14} className="ml-auto text-muted/30" />
                </Link>
              ))}
              <Link href="/search" className="flex items-center gap-3 border-b border-line/[0.08] py-4 text-[15px] text-muted">
                <span className="mono text-[10px] text-accent">{String(links.length + 1).padStart(2, "0")}</span>
                {t("nav.search")}
                <Search size={14} className="ml-auto text-muted/30" />
              </Link>
            </nav>

            <div className="mt-6 flex items-center gap-2">
              <button onClick={toggleTheme} className="btn btn-ghost flex-1 text-xs">
                <Sun size={14} className="hidden dark:block" />
                <Moon size={14} className="dark:hidden" />
                {pick({ zh: "切换主题", en: "Theme" })}
              </button>
              <button onClick={toggleLang} className="mono btn btn-ghost flex-1 text-[11px]">
                {lang === "zh" ? "English" : "中文"}
              </button>
            </div>

            <div className="mt-auto space-y-2 border-t border-line/[0.08] pt-4">
              <Link href="/learn" className="btn btn-primary w-full">
                {pick({ zh: "开始学习", en: "Start learning" })}
                <ArrowUpRight size={14} />
              </Link>
              {user ? (
                <Link href="/account" className="btn btn-ghost w-full text-xs">
                  <UserRound size={14} />
                  {t("nav.account")}
                </Link>
              ) : (
                <Link href="/login" className="btn btn-ghost w-full text-xs">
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
