import type { Metadata } from "next";
import { courseParts } from "@/data/course";
import { LearningMap, type MapStage } from "@/components/LearningMap";

export const metadata: Metadata = {
  title: "学习地图",
  description: "把 AI 学习走成一条路：章节关卡、XP 等级、连续打卡与成就徽章。",
};

export default function MapPage() {
  const stages: MapStage[] = courseParts.map((part) => ({
    id: part.id,
    num: part.num,
    title: part.title,
    desc: part.desc,
    color: part.color,
    outcome: part.outcome,
    lessons: part.topics.flatMap((t) => t.lessons).map((lesson) => ({
      id: lesson.id,
      title: lesson.navTitle ?? lesson.title,
      tag: lesson.tag,
      duration: lesson.duration,
    })),
  }));

  return <LearningMap stages={stages} />;
}
