"use client";

import { useSyncExternalStore } from "react";

/**
 * The city a visitor typed into the partner hero. Shared with the rest of the partner page
 * (the room's wall screen, the form) and kept for the session only.
 */
const KEY = "sk-partner-city";
const EVENT = "sk-partner-city";
let memory: string | null = null;

function read() {
  if (memory != null) return memory;
  try {
    memory = sessionStorage.getItem(KEY) ?? "";
  } catch {
    memory = "";
  }
  return memory;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function setPartnerCity(city: string) {
  memory = city;
  try {
    sessionStorage.setItem(KEY, city);
  } catch {
    /* session storage blocked: keep it in memory */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function usePartnerCity() {
  return useSyncExternalStore(subscribe, read, () => "");
}
