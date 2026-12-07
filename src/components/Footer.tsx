"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { useApp } from "./Providers";

export function Footer() {
  const { t, pick, site } = useApp();
  const year = new Date().getFullYear();

  const groups = [
    {
      title: t("footer.learn"),
      links: [
        { href: "/learn", label: t("nav.learn") },
        { href: "/map", label: t("nav.map") },
        { href: "/discover", label: t("nav.discover") },
        { href: "/projects", label: t("nav.projects") },
        { href: "/account", label: t("nav.account") },
        { href: "/search", label: t("nav.search") },
      ],
    },
    {
      title: t("footer.community"),
      links: [{ href: "/creators", label: t("nav.creators") }],
    },
    {
      title: pick({ zh: "更多", en: "More" }),
      links: [
        { href: "/about", label: t("footer.about") },
        { href: "/admin", label: t("footer.admin") },
      ],
    },
  ];

  return (
    <footer className="relative mt-20 overflow-hidden border-t border-line/[0.09]">
      <div className="container-x pt-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-3">
              <Logo size={38} />
              <span className="flex flex-col">
                <span className="font-display text-[19px] leading-none tracking-tight">
                  {pick(site.siteName)}
                </span>
                <span className="mono mt-1.5 text-[8px] uppercase leading-none tracking-[0.19em] text-muted/55">
                  AI Learning Platform
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-muted/80">
              {t("footer.tagline")}
            </p>
            <Link
              href="/learn"
              className="mono mt-5 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-accent hover:underline"
            >
              {pick({ zh: "从这里开始", en: "Start here" })}
              <ArrowUpRight size={12} />
            </Link>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="mono text-[9px] uppercase tracking-[0.2em] text-muted/50">{g.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[13px] text-muted transition-colors hover:text-accent">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-2 border-t border-line/[0.08] py-5 sm:flex-row sm:items-center">
          <p className="mono text-[9.5px] uppercase tracking-[0.12em] text-muted/45">
            © {year} {pick(site.siteName)} · {t("footer.rights")}
          </p>
          <p className="mono text-[9.5px] uppercase tracking-[0.12em] text-muted/35">
            Curriculum · Xiaobei AI × WaytoAGI
          </p>
        </div>
      </div>

      <div className="pointer-events-none select-none overflow-hidden px-4 sm:px-7" aria-hidden="true">
        <p className="font-display -mb-[1.5vw] translate-y-[14%] whitespace-nowrap text-[17.5vw] leading-[0.8] tracking-[-0.035em] text-line/[0.055]">
          XIAOBEI AI
        </p>
      </div>
    </footer>
  );
}
