export type Lang = "zh" | "en";

export interface LText {
  zh: string;
  en: string;
}

export interface LessonSection {
  h: LText;
  p?: LText;
  list?: LText[];
}

export interface Lesson {
  slug: string;
  stage: string;
  title: LText;
  summary: LText;
  minutes: number;
  level: "beginner" | "advanced";
  type: "article" | "video";
  tags: string[];
  takeaways: LText[];
  sections: LessonSection[];
  video?: { label: LText; url: string };
  resources?: { label: LText; url: string }[];
}

export interface Stage {
  slug: string;
  order: number;
  title: LText;
  subtitle: LText;
  desc: LText;
  glyph: string;
  accent: string;
  outcomes: LText[];
}

export type Platform = "bilibili" | "x" | "zhihu";

export interface Creator {
  id: string;
  name: string;
  platform: Platform;
  handle: string;
  url: string;
  followers: string;
  tags: string[];
  reason: LText;
  tier: "S" | "A";
  color: string;
  score: number;
}

export interface NewsItem {
  id: string;
  title: string;
  url: string;
  source: string;
  summary?: string;
  publishedAt: string;
  lang?: "zh" | "en";
}
