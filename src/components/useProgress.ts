"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "xb-progress";

export function useProgress() {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [ready, setReady] = useState(false);
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    let local: string[] = [];
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) local = parsed.filter((x) => typeof x === "string");
      }
    } catch {
      /* ignore */
    }
    setDone(new Set(local));

    fetch("/api/progress", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.items)) {
          setLogged(true);
          const merged = new Set<string>([...local, ...d.items]);
          setDone(merged);
          try {
            localStorage.setItem(KEY, JSON.stringify([...merged]));
          } catch {
            /* ignore */
          }
        }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const toggle = useCallback(async (slug: string) => {
    const next = new Set(done);
    const nowDone = !next.has(slug);
    if (nowDone) next.add(slug);
    else next.delete(slug);
    setDone(next);
    try {
      localStorage.setItem(KEY, JSON.stringify([...next]));
    } catch {
      /* ignore */
    }
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug, done: nowDone }),
      });
    } catch {
      /* offline: keep local */
    }
  }, [done]);

  return { done, toggle, ready, logged };
}

export function readLocalProgress(): string[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return [];
  }
}
