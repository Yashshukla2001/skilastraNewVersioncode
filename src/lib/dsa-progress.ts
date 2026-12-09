"use client";

import { useMemo, useSyncExternalStore } from "react";

/**
 * Progress on the free DSA sheet: solved, starred and personal notes. It lives in this
 * browser only (localStorage), with an in-memory copy so the sheet still works when
 * storage is blocked. The sheet and the route map both read it, so ticking a problem
 * updates both.
 */

const KEY = "skilastra-dsa-sheet-v1";
const EVENT = "skilastra-dsa-progress";

export interface Progress {
  done: Set<string>;
  star: Set<string>;
  notes: Record<string, string>;
}

let cache: string | null = null;

function read(): string {
  if (cache != null) return cache;
  try {
    cache = localStorage.getItem(KEY) ?? "";
  } catch {
    cache = "";
  }
  return cache;
}

function parse(raw: string): Progress {
  try {
    const v = raw ? JSON.parse(raw) : {};
    return {
      done: new Set(Array.isArray(v.done) ? v.done : []),
      star: new Set(Array.isArray(v.star) ? v.star : []),
      notes: v.notes && typeof v.notes === "object" ? v.notes : {},
    };
  } catch {
    return { done: new Set(), star: new Set(), notes: {} };
  }
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    cache = e.newValue ?? "";
    cb();
  };
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function saveProgress(p: Progress) {
  const raw = JSON.stringify({ done: [...p.done], star: [...p.star], notes: p.notes });
  cache = raw;
  try {
    localStorage.setItem(KEY, raw);
  } catch {
    /* storage blocked: progress lasts until the tab closes */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Current progress; empty on the server and on first paint, then filled from storage. */
export function useProgress(): Progress {
  const raw = useSyncExternalStore(subscribe, read, () => "");
  return useMemo(() => parse(raw), [raw]);
}
