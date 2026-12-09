import { site } from "@/content/site";

/**
 * "Bring a friend": a shared link carries ?ref=Name. The name is cleaned, kept on this
 * device for 30 days (so a friend who comes back later is still credited), removed from
 * the address bar, and filled into the enquiry form's "Referred by" field, where the
 * visitor can change or clear it. It is never shown anywhere else on the page.
 */

const KEY = "sk-ref";
const EVENT = "sk-ref-change";
const DAYS = 30;

/** Letters (any script), digits, spaces, dots, apostrophes and hyphens; 2 to 40 characters. */
export function cleanReferrer(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const v = raw
    .normalize("NFKC")
    .replace(/[^\p{L}\p{M}\p{N} .'-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 40)
    .trim();
  return v.length >= 2 ? v : null;
}

/** Run once on load: store ?ref= if present and tidy it out of the URL. */
export function captureReferral() {
  try {
    const { pathname, search, hash } = window.location;
    const params = new URLSearchParams(search);
    if (!params.has("ref")) return;
    const v = cleanReferrer(params.get("ref"));
    if (v) localStorage.setItem(KEY, JSON.stringify({ v, t: Date.now() }));
    // Drop only the ref part, leaving every other parameter exactly as it was.
    const rest = search.slice(1).split("&").filter((part) => part && !/^ref(=|$)/.test(part));
    window.history.replaceState(null, "", pathname + (rest.length ? `?${rest.join("&")}` : "") + hash);
    window.dispatchEvent(new Event(EVENT));
  } catch {
    // Storage blocked (private mode, settings): the form just starts empty.
  }
}

export function readReferral(): string | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const { v, t } = JSON.parse(raw) as { v?: string; t?: number };
    if (!t || Date.now() - t > DAYS * 86_400_000) {
      localStorage.removeItem(KEY);
      return null;
    }
    return cleanReferrer(v);
  } catch {
    return null;
  }
}

export function subscribeReferral(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

/** The link a student shares with friends. In the browser pass location.origin, so the link
 * works on whichever address the site is served from (a preview URL before the domain is set). */
export function referralLink(name: string, path = "/", origin: string = site.url) {
  const url = new URL(path, origin);
  const v = cleanReferrer(name);
  if (v) url.searchParams.set("ref", v);
  return url.toString();
}
