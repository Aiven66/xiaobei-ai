"use client";

import Link from "next/link";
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
        { href: "/account", label: t("nav.account") },
        { href: "/search", label: t("nav.search") },
      ],
    },
    {
      title: t("footer.community"),
      links: [
        { href: "/creators", label: t("nav.creators") },
        { href: "/news", label: t("nav.news") },
      ],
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
    <footer className="relative mt-24 border-t border-line/[0.08]">
      <div className="container-x py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div>
            <Link href="/" className="flex items-center gap-2.5">
              <Logo size={34} />
              <span className="text-[17px] font-semibold tracking-tight">{pick(site.siteName)}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">{t("footer.tagline")}</p>
            <p className="mt-5 text-xs text-muted/70">{pick(site.tagline)}</p>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted/80">{g.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-muted transition-colors hover:text-ink">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="hairline my-10" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-muted/70 sm:flex-row">
          <p>
            © {year} {pick(site.siteName)}. {t("footer.rights")}
          </p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
            {pick({ zh: "内容持续更新中", en: "Content updated continuously" })}
          </p>
        </div>
      </div>
    </footer>
  );
}
