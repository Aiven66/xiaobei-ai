import raw from "./resources.json";

export interface Resource {
  id: string;
  title: string;
  summary: string;
  source: string;
  sourceUrl: string;
  author: string;
  tags: string[];
  format: string;
  level: 1 | 2 | 3;
  chars: number;
  quality: number;
  crawledAt: string;
  publishedAt: string | null;
  cover?: string;
}

export const resources = raw as Resource[];
export const resourceMap = new Map(resources.map((r) => [r.id, r]));
export const resourceStats = {
  total: resources.length,
  sources: new Set(resources.map((r) => r.source)).size,
  chars: resources.reduce((a, r) => a + r.chars, 0),
};
