const TZ = "Asia/Kolkata";

export function formatDate(iso: string | null | undefined, opts: Intl.DateTimeFormatOptions = {}) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: TZ, ...opts }).format(d);
}

export function formatTime(iso: string | null | undefined) {
  if (!iso || !iso.includes("T")) return null;
  return new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: TZ }).format(new Date(iso));
}

export function dayParts(iso: string) {
  const d = new Date(iso);
  return {
    day: new Intl.DateTimeFormat("en-IN", { day: "2-digit", timeZone: TZ }).format(d),
    month: new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: TZ }).format(d),
    year: new Intl.DateTimeFormat("en-IN", { year: "numeric", timeZone: TZ }).format(d),
  };
}
