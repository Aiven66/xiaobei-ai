import {
  defaultConfig,
  defaultResourceSources,
  type ResourceSource,
  type SiteConfig,
  type NewsSource,
} from "@/data/site";
import { supabaseAdmin, TABLES } from "./db";

const CONFIG_KEY = "site";

export async function getConfig(): Promise<SiteConfig> {
  try {
    const { data } = await supabaseAdmin
      .from(TABLES.config)
      .select("value")
      .eq("key", CONFIG_KEY)
      .maybeSingle();
    if (!data?.value) return defaultConfig;
    return mergeConfig(data.value as Partial<SiteConfig>);
  } catch {
    return defaultConfig;
  }
}

export async function saveConfig(next: Partial<SiteConfig>): Promise<SiteConfig> {
  const merged = mergeConfig(next);
  const { error } = await supabaseAdmin
    .from(TABLES.config)
    .upsert({ key: CONFIG_KEY, value: merged, updated_at: new Date().toISOString() });
  if (error) throw new Error(error.message);
  return merged;
}

function mergeConfig(partial: Partial<SiteConfig>): SiteConfig {
  return {
    ...defaultConfig,
    ...partial,
    siteName: { ...defaultConfig.siteName, ...(partial.siteName ?? {}) },
    tagline: { ...defaultConfig.tagline, ...(partial.tagline ?? {}) },
    announcement: {
      ...defaultConfig.announcement,
      ...(partial.announcement ?? {}),
      text: {
        ...defaultConfig.announcement.text,
        ...(partial.announcement?.text ?? {}),
      },
    },
    sources: normalizeSources(partial.sources),
    resourceSources: normalizeResourceSources(partial.resourceSources),
  };
}

function normalizeResourceSources(sources?: ResourceSource[]): ResourceSource[] {
  if (!Array.isArray(sources) || sources.length === 0) return defaultResourceSources;
  const clean = sources
    .filter((s) => s && typeof s.id === "string" && typeof s.url === "string")
    .map((s) => ({
      id: s.id,
      name: s.name ?? s.id,
      type: (["feishu", "rss", "web", "x"] as const).includes(s.type) ? s.type : "rss",
      url: s.url,
      enabled: s.enabled !== false,
      limit: Math.min(200, Math.max(1, Number(s.limit) || 10)),
    }));
  return clean.length > 0 ? clean : defaultResourceSources;
}

function normalizeSources(sources?: NewsSource[]): NewsSource[] {
  if (!Array.isArray(sources) || sources.length === 0) return defaultConfig.sources;
  return sources
    .filter((s) => s && typeof s.id === "string" && typeof s.url === "string")
    .map((s) => ({
      id: s.id,
      name: s.name ?? s.id,
      type: s.type === "hn" ? "hn" : "rss",
      url: s.url,
      enabled: s.enabled !== false,
    }));
}
