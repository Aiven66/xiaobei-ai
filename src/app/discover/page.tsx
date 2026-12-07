import type { Metadata } from "next";
import { DiscoverClient } from "@/components/DiscoverClient";

export const metadata: Metadata = {
  title: "发现 · 个性化推荐",
  description: "根据你的兴趣、收藏与阅读行为实时排序的 AI 学习信息流，只推真正值得点开的内容。",
};

export default function DiscoverPage() {
  return <DiscoverClient />;
}
