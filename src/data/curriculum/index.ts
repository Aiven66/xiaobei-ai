import type { Lesson, Stage } from "@/lib/types";
import { stages } from "@/data/stages";
import { startLessons } from "./start";
import { promptLessons } from "./prompt";
import { foundationLessons } from "./foundations";
import { visualLessons } from "./visual";
import { toolLessons } from "./tools";
import { createLessons } from "./create";

export const lessons: Lesson[] = [
  ...startLessons,
  ...promptLessons,
  ...foundationLessons,
  ...visualLessons,
  ...toolLessons,
  ...createLessons,
];

export const lessonsBySlug = new Map(lessons.map((l) => [l.slug, l]));

export function lessonsOfStage(stageSlug: string) {
  return lessons.filter((l) => l.stage === stageSlug);
}

export function stageOfLesson(lesson: Lesson): Stage {
  return stages.find((s) => s.slug === lesson.stage) ?? stages[0];
}

export function neighbors(slug: string) {
  const i = lessons.findIndex((l) => l.slug === slug);
  return {
    prev: i > 0 ? lessons[i - 1] : null,
    next: i >= 0 && i < lessons.length - 1 ? lessons[i + 1] : null,
  };
}

export function searchLessons(q: string, lang: "zh" | "en") {
  const kw = q.trim().toLowerCase();
  if (!kw) return [];
  return lessons.filter((l) => {
    const hay = [
      l.title[lang],
      l.title.zh,
      l.title.en,
      l.summary[lang],
      ...l.tags,
      ...l.takeaways.map((t) => t[lang]),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(kw);
  });
}

export { stages };
