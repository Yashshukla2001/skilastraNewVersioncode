"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useSceneMode } from "@/lib/scene-mode";

type Row = [string, string, boolean];

/** Reads the browser's state after hydration and lists it in plain words. */
export function MotionCheck() {
  const [rows, setRows] = useState<Row[]>([]);
  const mode = useSceneMode();
  useEffect(() => {
    const html = document.documentElement;
    const get = (f: () => string) => {
      try {
        return f();
      } catch {
        return "blocked";
      }
    };
    const off = get(() => String(localStorage.getItem("sk-motion-off") === "1"));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads browser-only state after hydration
    setRows([
      ["Scripts are running on this page", "yes", true],
      ["Window size", `${innerWidth} × ${innerHeight}`, innerHeight >= 520 && innerWidth >= 1024 ? true : innerWidth < 1024],
      ["Device asks for reduced motion (ignored by the site)", String(matchMedia("(prefers-reduced-motion: reduce)").matches), true],
      ["\"Reduce motion\" chosen in the footer", off, off === "false"],
      ["Scroll scenes will run as", mode === "static" ? "stacked (no pinning)" : mode, mode !== "static"],
      ["Loader flag on the page", html.classList.contains("sk-skip-loader") ? "skipped (?nointro or reduce motion)" : "plays on load", !html.classList.contains("sk-skip-loader")],
      ["Smooth scrolling", html.classList.contains("lenis") ? "on" : "off (normal on touch screens)", true],
      ["Web Animations API", typeof Element.prototype.animate === "function" ? "supported" : "missing", typeof Element.prototype.animate === "function"],
      ["Browser", navigator.userAgent, true],
    ]);
  }, [mode]);

  return (
    <div className="mt-8 max-w-2xl">
      <motion.div
        className="mb-8 h-3 w-40 rounded-full bg-blue"
        animate={{ x: [0, 160, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
      />
      <p className="mb-6 text-sm text-muted">The bar above should be sliding left and right. If it is still, animations are not running in this browser.</p>
      <ul className="divide-y divide-white/10 rounded-xl border border-white/10">
        {rows.map(([k, v, ok]) => (
          <li key={k} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-sm">
            <span className="text-ink-soft">{k}</span>
            <span className={ok ? "font-semibold text-ok" : "font-semibold text-ember"}>{v}</span>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="btn btn-primary mt-6"
        onClick={() => {
          try {
            localStorage.removeItem("sk-motion-off");
            sessionStorage.clear();
          } catch {
            /* nothing to clear */
          }
          window.location.replace(window.location.origin);
        }}
      >
        Reset and replay the intro
      </button>
    </div>
  );
}
