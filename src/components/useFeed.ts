"use client";

import { useCallback, useEffect, useState } from "react";

const KEY = "xb-feed";
const EVENT = "xb-feed-change";

interface FeedState {
  version: 1;
  interests: string[];
  seen: string[];
  saved: string[];
  hidden: string[];
  seed: number;
}

const empty = (): FeedState => ({ version: 1, interests: [], seen: [], saved: [], hidden: [], seed: 1 });

function load(): FeedState {
  if (typeof window === "undefined") return empty();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const p = JSON.parse(raw) as Partial<FeedState>;
    return {
      ...empty(),
      ...p,
      interests: p.interests ?? [],
      seen: p.seen ?? [],
      saved: p.saved ?? [],
      hidden: p.hidden ?? [],
      seed: p.seed ?? 1,
    };
  } catch {
    return empty();
  }
}

function persist(state: FeedState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* ignore */
  }
}

export function useFeed() {
  const [state, setState] = useState<FeedState>(empty);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(load());
    setReady(true);
    const sync = () => setState(load());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const mutate = useCallback((fn: (s: FeedState) => FeedState) => {
    setState((prev) => {
      const next = fn(prev);
      persist(next);
      return next;
    });
  }, []);

  const toggleInterest = useCallback(
    (tag: string) => {
      mutate((s) => {
        const has = s.interests.includes(tag);
        const interests = has ? s.interests.filter((t) => t !== tag) : [...s.interests, tag].slice(-6);
        return { ...s, interests };
      });
    },
    [mutate],
  );

  const setInterests = useCallback(
    (interests: string[]) => mutate((s) => ({ ...s, interests: interests.slice(0, 6) })),
    [mutate],
  );

  const recordView = useCallback(
    (id: string) => {
      mutate((s) => (s.seen.includes(id) ? s : { ...s, seen: [id, ...s.seen].slice(0, 200) }));
    },
    [mutate],
  );

  const toggleSave = useCallback(
    (id: string) => {
      mutate((s) => ({
        ...s,
        saved: s.saved.includes(id) ? s.saved.filter((x) => x !== id) : [id, ...s.saved].slice(0, 200),
      }));
    },
    [mutate],
  );

  const hide = useCallback(
    (id: string) => {
      mutate((s) => ({
        ...s,
        hidden: [id, ...s.hidden.filter((x) => x !== id)].slice(0, 300),
      }));
    },
    [mutate],
  );

  const shuffle = useCallback(() => {
    mutate((s) => ({ ...s, seed: s.seed + 1 }));
  }, [mutate]);

  return {
    ...state,
    ready,
    toggleInterest,
    setInterests,
    recordView,
    toggleSave,
    hide,
    shuffle,
  };
}
