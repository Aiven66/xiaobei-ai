"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

/** 返回上一级：优先浏览器历史，直接打开时回退到 fallback */
export function BackLink({ fallback = "/discover", label }: { fallback?: string; label: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => {
        if (window.history.length > 1) router.back();
        else router.push(fallback);
      }}
      className="inline-flex items-center gap-1.5 text-[11px] text-muted/55 transition-colors hover:text-ink"
    >
      <ArrowLeft size={12} />
      {label}
    </button>
  );
}
