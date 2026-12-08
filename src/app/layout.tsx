import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { siteMeta } from "@/data/site";
import { PWA } from "@/components/PWA";

export const metadata: Metadata = {
  title: {
    default: `${siteMeta.name} · 面向普通人的 AI 学习平台`,
    template: `%s · ${siteMeta.name}`,
  },
  description: siteMeta.description.zh,
  keywords: [
    "学AI",
    "AI学习",
    "人工智能入门",
    "大模型",
    "提示词",
    "AI课程",
    "小北学AI",
  ],
  authors: [{ name: siteMeta.name }],
  openGraph: {
    title: `${siteMeta.name} · 面向普通人的 AI 学习平台`,
    description: siteMeta.description.zh,
    type: "website",
    locale: "zh_CN",
    siteName: siteMeta.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteMeta.name} · 面向普通人的 AI 学习平台`,
    description: siteMeta.description.zh,
  },
  icons: {
    icon: "/favicon-v2.png",
    apple: "/icon-192.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "小北学AI",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F2EFE8" },
    { media: "(prefers-color-scheme: dark)", color: "#0A0B0C" },
  ],
};

const bootScript = `(function(){try{var t=localStorage.getItem("xb-theme");var l=localStorage.getItem("xb-lang");var d=t?t==="dark":true;document.documentElement.classList.toggle("dark",d);document.documentElement.dataset.lang=l||"zh";document.documentElement.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body className="antialiased">
        <Providers>
          <Nav />
          <main className="min-h-[70vh]">{children}</main>
          <Footer />
          <PWA />
        </Providers>
      </body>
    </html>
  );
}
