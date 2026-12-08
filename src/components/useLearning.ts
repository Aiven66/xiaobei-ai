"use client";

import { useCallback, useEffect, useState } from "react";
import type { PlanGoal } from "@/data/plan";

const KEY = "xb-learning";
const EVENT = "xb-learning-change";

export interface QuizResult {
  lessonId: string;
  score: number;
  total: number;
  missed: number[];
  at: string;
}

export interface ProjectSubmission {
  projectId: string;
  url: string;
  note: string;
  at: string;
}

export interface LessonNote {
  text: string;
  updatedAt: string;
}

export interface LessonHighlight {
  id: string;
  text: string;
  at: string;
}

interface DayActivity {
  lessons: number;
  quizzes: number;
  projects: number;
  minutes: number;
}

export interface LearningState {
  version: 1;
  activity: Record<string, DayActivity>;
  quiz: Record<string, QuizResult>;
  projects: Record<string, ProjectSubmission>;
  checks: Record<string, number[]>;
  notes: Record<string, LessonNote>;
  highlights: Record<string, LessonHighlight[]>;
  favorites: string[];
  plan: { goal: PlanGoal; startedAt: string } | null;
}

const emptyState = (): LearningState => ({
  version: 1,
  activity: {},
  quiz: {},
  projects: {},
  checks: {},
  notes: {},
  highlights: {},
  favorites: [],
  plan: null,
});

export function todayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function load(): LearningState {
  if (typeof window === "undefined") return emptyState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as Partial<LearningState>;
    return {
      ...emptyState(),
      ...parsed,
      activity: parsed.activity ?? {},
      quiz: parsed.quiz ?? {},
      projects: parsed.projects ?? {},
      checks: parsed.checks ?? {},
      notes: parsed.notes ?? {},
      highlights: parsed.highlights ?? {},
      favorites: parsed.favorites ?? [],
      plan: parsed.plan ?? null,
    };
  } catch {
    return emptyState();
  }
}

function persist(next: LearningState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(EVENT));
  } catch {
    /* ignore */
  }
}

const lessonKind = (id: string) => (/^(s\d+-|c-)/.test(id) ? "lesson" : "resource");

let cloudSynced = false;

/** 登录后把云端收藏与本地合并，并把本地独有的收藏补传上去 */
async function syncCloudFavorites() {
  try {
    const r = await fetch("/api/favorites");
    if (!r.ok) return;
    const data = (await r.json()) as { items?: string[] };
    const remote = data.items ?? [];
    const local = load();
    const merged = Array.from(new Set([...local.favorites, ...remote]));
    if (merged.length !== local.favorites.length) persist({ ...local, favorites: merged });

    const onlyLocal = local.favorites.filter((id) => !remote.includes(id));
    await Promise.all(
      onlyLocal.map((itemId) =>
        fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ itemId, kind: lessonKind(itemId), action: "add" }),
        }).catch(() => undefined),
      ),
    );
  } catch {
    /* 未登录或网络异常时静默失败 */
  }
}

function addActivity(
  activity: Record<string, DayActivity>,
  patch: Partial<DayActivity>,
): Record<string, DayActivity> {
  const key = todayKey();
  const current = activity[key] ?? { lessons: 0, quizzes: 0, projects: 0, minutes: 0 };
  return {
    ...activity,
    [key]: {
      lessons: current.lessons + (patch.lessons ?? 0),
      quizzes: current.quizzes + (patch.quizzes ?? 0),
      projects: current.projects + (patch.projects ?? 0),
      minutes: current.minutes + (patch.minutes ?? 0),
    },
  };
}

export function useLearning() {
  const [state, setState] = useState<LearningState>(emptyState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setState(load());
    setReady(true);
    const sync = () => setState(load());
    window.addEventListener(EVENT, sync);
    window.addEventListener("storage", sync);
    if (!cloudSynced) {
      cloudSynced = true;
      void syncCloudFavorites().then(() => setState(load()));
    }
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const mutate = useCallback((fn: (s: LearningState) => LearningState) => {
    setState((prev) => {
      const next = fn(prev);
      persist(next);
      return next;
    });
  }, []);

  const recordLesson = useCallback(() => {
    mutate((s) => ({
      ...s,
      activity: addActivity(s.activity, { lessons: 1, minutes: 10 }),
    }));
  }, [mutate]);

  const recordQuiz = useCallback(
    (lessonId: string, score: number, total: number, missed: number[]) => {
      mutate((s) => ({
        ...s,
        quiz: {
          ...s.quiz,
          [lessonId]: { lessonId, score, total, missed, at: new Date().toISOString() },
        },
        activity: addActivity(s.activity, { quizzes: 1, minutes: 5 }),
      }));
    },
    [mutate],
  );

  const recordProject = useCallback(
    (projectId: string, url: string, note: string) => {
      mutate((s) => ({
        ...s,
        projects: {
          ...s.projects,
          [projectId]: { projectId, url: url.trim(), note: note.trim(), at: new Date().toISOString() },
        },
        activity: addActivity(s.activity, { projects: 1, minutes: 30 }),
      }));
    },
    [mutate],
  );

  const toggleCheck = useCallback(
    (projectId: string, index: number) => {
      mutate((s) => {
        const current = new Set(s.checks[projectId] ?? []);
        if (current.has(index)) current.delete(index);
        else current.add(index);
        return { ...s, checks: { ...s.checks, [projectId]: [...current].sort((a, b) => a - b) } };
      });
    },
    [mutate],
  );

  const savePlan = useCallback(
    (goal: PlanGoal) => {
      mutate((s) => ({ ...s, plan: { goal, startedAt: new Date().toISOString() } }));
    },
    [mutate],
  );

  const resetPlan = useCallback(() => {
    mutate((s) => ({ ...s, plan: null }));
  }, [mutate]);

  const saveNote = useCallback(
    (lessonId: string, text: string) => {
      mutate((s) => {
        const next = { ...s.notes };
        if (text.trim()) next[lessonId] = { text: text.trim(), updatedAt: new Date().toISOString() };
        else delete next[lessonId];
        return { ...s, notes: next };
      });
    },
    [mutate],
  );

  const toggleFavorite = useCallback(
    (lessonId: string) => {
      const willRemove = load().favorites.includes(lessonId);
      mutate((s) => ({
        ...s,
        favorites: s.favorites.includes(lessonId)
          ? s.favorites.filter((id) => id !== lessonId)
          : [...s.favorites, lessonId],
      }));
      void fetch("/api/favorites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          itemId: lessonId,
          kind: lessonKind(lessonId),
          action: willRemove ? "remove" : "add",
        }),
      }).catch(() => undefined);
    },
    [mutate],
  );

  const addHighlight = useCallback(
    (lessonId: string, text: string) => {
      const clean = text.replace(/\s+/g, " ").trim();
      if (clean.length < 4) return;
      mutate((s) => {
        const list = s.highlights[lessonId] ?? [];
        if (list.some((h) => h.text === clean)) return s;
        return {
          ...s,
          highlights: {
            ...s.highlights,
            [lessonId]: [
              { id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, text: clean, at: new Date().toISOString() },
              ...list,
            ].slice(0, 30),
          },
        };
      });
    },
    [mutate],
  );

  const removeHighlight = useCallback(
    (lessonId: string, id: string) => {
      mutate((s) => ({
        ...s,
        highlights: { ...s.highlights, [lessonId]: (s.highlights[lessonId] ?? []).filter((h) => h.id !== id) },
      }));
    },
    [mutate],
  );

  const dates = Object.keys(state.activity).sort().reverse();
  let streak = 0;
  if (dates.length) {
    const today = new Date();
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);
    let cursor = dates[0] === todayKey(today) ? today : dates[0] === todayKey(yesterday) ? yesterday : null;
    while (cursor) {
      if (!state.activity[todayKey(cursor)]) break;
      streak += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
  }

  const weekKeys = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    return todayKey(d);
  });
  const weekMinutes = weekKeys.reduce((sum, k) => sum + (state.activity[k]?.minutes ?? 0), 0);

  const quizList = Object.values(state.quiz);
  const quizAvg = quizList.length
    ? Math.round((quizList.reduce((sum, q) => sum + q.score / Math.max(1, q.total), 0) / quizList.length) * 100)
    : 0;
  const review = quizList
    .filter((q) => q.score / Math.max(1, q.total) < 0.8)
    .sort((a, b) => b.at.localeCompare(a.at));

  return {
    ...state,
    ready,
    streak,
    weekMinutes,
    quizAvg,
    quizCount: quizList.length,
    projectsDone: Object.keys(state.projects).length,
    favoritesDone: state.favorites.length,
    notesDone: Object.keys(state.notes).length,
    review,
    recordLesson,
    recordQuiz,
    recordProject,
    toggleCheck,
    savePlan,
    resetPlan,
    saveNote,
    toggleFavorite,
    addHighlight,
    removeHighlight,
  };
}
