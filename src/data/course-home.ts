import type { CourseLesson } from "./course";
import { allLessons, courseParts, courseStats } from "./course";

const part = (id: string) => {
  const p = courseParts.find((x) => x.id === id)!;
  return {
    id: p.id,
    num: p.num,
    title: p.title,
    lessonCount: p.lessonCount,
    topicCount: p.topicCount,
    color: p.color,
  };
};

export const homeTracks = [
  {
    id: "foundation",
    title: { zh: "打基础：看懂 AI", en: "Foundation: understand AI" },
    desc: {
      zh: "先建立正确认知，再学会把话说清楚。零基础也能走完的第一段路。",
      en: "Build the right mental model, then learn to ask well. A first path anyone can finish.",
    },
    parts: [part("s0"), part("s1")],
  },
  {
    id: "apply",
    title: { zh: "用起来：工作与判断", en: "Apply: work and judgment" },
    desc: {
      zh: "把 AI 用进写作、学习、办公、研究与创作，同时建立信息判断和安全边界。",
      en: "Use AI in writing, learning, office work, research and creation, with judgment and safety.",
    },
    parts: [part("s2"), part("s3")],
  },
  {
    id: "build",
    title: { zh: "造出来：Agent 与前沿", en: "Build: agents and frontier" },
    desc: {
      zh: "从 Bot 到工作流，再到 AI 编程上线，把想法做成能被人使用的作品。",
      en: "From bots to workflows to shipping with AI coding. Turn ideas into work others can use.",
    },
    parts: [part("s4"), part("s5")],
  },
];

export const homeStats = {
  lessons: courseStats.lessons,
  parts: courseStats.parts,
  topics: homeTracks.length,
};

const pickLesson = (id: string): CourseLesson => allLessons.find((l) => l.id === id)!;

export const featuredCourses: CourseLesson[] = [
  pickLesson("s0-1"),
  pickLesson("s1-2"),
  pickLesson("s2-1"),
  pickLesson("s3-3"),
  pickLesson("s4-5"),
  pickLesson("s5-1"),
];
