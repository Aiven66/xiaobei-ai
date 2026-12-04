import type { LText } from "@/lib/types";

export type PlanGoal = "foundation" | "work" | "creator";

export const planGoals: { id: PlanGoal; title: LText; desc: LText }[] = [
  {
    id: "foundation",
    title: { zh: "从零打基础", en: "Start from zero" },
    desc: {
      zh: "先建立正确的地图，再学 Prompt 和模型原理。",
      en: "Build the right map first, then learn prompting and model fundamentals.",
    },
  },
  {
    id: "work",
    title: { zh: "工作提效", en: "Boost my work" },
    desc: {
      zh: "优先学文档、表格、搜索和自动化，尽快省下时间。",
      en: "Prioritize documents, sheets, search and automation to save time fast.",
    },
  },
  {
    id: "creator",
    title: { zh: "做出作品", en: "Ship an artifact" },
    desc: {
      zh: "围绕图像、视频、Agent 和作品发布，直接奔着产出。",
      en: "Focus on image, video, agents and publishing toward a deliverable.",
    },
  },
];

export const planByGoal: Record<PlanGoal, string[]> = {
  foundation: ["s0-1", "s0-3", "s0-4", "s1-1", "s1-2", "s2-1", "s3-1"],
  work: ["s1-2", "s1-4", "s2-1", "s2-2", "s4-1", "s6-9", "s6-2"],
  creator: ["s3-1", "s4-3", "s5-1", "s6-5", "s6-7", "s6-10", "s6-12"],
};

export const planGoalMap = new Map(planGoals.map((g) => [g.id, g]));
