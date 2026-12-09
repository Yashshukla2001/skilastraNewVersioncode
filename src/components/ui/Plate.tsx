import { cn } from "@/lib/cn";

/**
 * Generative placeholder visual. Deterministic per `seed`, on-brand, and used
 * wherever real photography or video has not been supplied yet. Swap for real
 * media by setting `src`/`video` on the content record — MediaFrame handles it.
 */
function rng(seed: string) {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CODE = [
  ["// build something real", "const app = express();", "app.get('/api/projects',", "  async (req, res) => {", "    const list = await db.find();", "    res.json(list);", "});"],
  ["# ask your notes", "docs = load('class-notes/')", "index = embed(docs)", "q = 'explain recursion'", "ctx = index.search(q, k=4)", "answer = llm(q, ctx)", "print(answer)"],
  ["// two pointers", "int l = 0, r = n - 1;", "while (l < r) {", "  int s = a[l] + a[r];", "  if (s == t) return {l, r};", "  s < t ? l++ : r--;", "}"],
  ["export function Card({ p }) {", "  return (", "    <article>", "      <h3>{p.title}</h3>", "      <Demo src={p.url} />", "    </article>", "  );"],
];

export function Plate({
  seed,
  hue = 0.58,
  animated = false,
  className,
  label,
  variant,
}: {
  seed: string;
  hue?: number;
  animated?: boolean;
  className?: string;
  label?: string;
  variant?: "orbit" | "code" | "interface";
}) {
  const r = rng(seed);
  const kind = variant ?? (["orbit", "code", "interface"] as const)[Math.floor(rng(seed + "v")() * 3)];
  const warm = hue < 0.3;
  const accent = warm ? "#b46bff" : "#5d8bff";
  const accent2 = warm ? "#ff5edb" : "#41e0ff";
  const bgA = warm ? "#150b2e" : "#070d2a";
  const bgB = warm ? "#2a0f3d" : "#0b0a26";
  const cx = 30 + r() * 40;
  const cy = 35 + r() * 30;
  const nodes = Array.from({ length: 9 }, () => ({ x: 8 + r() * 84, y: 10 + r() * 80, s: 0.5 + r() * 1.1 }));
  const links = nodes.slice(1).map((n, i) => [nodes[Math.floor(r() * (i + 1))], n] as const);
  const gid = `g-${seed.replace(/[^a-z0-9]/gi, "")}`;

  return (
    <div className={cn("isolate overflow-hidden", /(^|\s)(absolute|fixed)(\s|$)/.test(className ?? "") ? "" : "relative", className)} aria-hidden={label ? undefined : true}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor={bgA} />
            <stop offset="1" stopColor={bgB} />
          </linearGradient>
          <radialGradient id={`${gid}-glow`} cx={cx / 100} cy={cy / 100} r="0.6">
            <stop offset="0" stopColor={accent} stopOpacity="0.35" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <pattern id={`${gid}-dots`} width="5" height="5" patternUnits="userSpaceOnUse">
            <circle cx="0.6" cy="0.6" r="0.22" fill="#ffffff" opacity="0.18" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill={`url(#${gid}-bg)`} />
        <rect width="100" height="100" fill={`url(#${gid}-dots)`} />
        <rect width="100" height="100" fill={`url(#${gid}-glow)`} />
        {kind === "code" ? (
          <g fontFamily="'JetBrains Mono Variable', monospace" fontSize="3.1">
            {CODE[Math.floor(r() * CODE.length)].map((line, i) => (
              <text key={i} x={8 + (line.match(/^ */)?.[0].length ?? 0) * 1.9} y={16 + i * 6.2} fill={i === 0 ? accent : "#e4e9ee"} opacity={i === 0 ? 0.95 : 0.55}>
                {line.trim()}
              </text>
            ))}
            <rect x="8" y={14 + 7 * 6.2} width="1.4" height="4" fill={accent}>
              {animated ? <animate attributeName="opacity" values="1;0;1" dur="1.1s" repeatCount="indefinite" /> : null}
            </rect>
          </g>
        ) : null}
        {kind === "interface" ? (
          <g>
            <rect x="10" y="12" width="80" height="76" rx="2.5" fill="#091122" fillOpacity="0.55" stroke="#ffffff" strokeOpacity="0.14" strokeWidth="0.3" />
            <circle cx="14" cy="16" r="0.9" fill={accent2} />
            <circle cx="17" cy="16" r="0.9" fill={accent} />
            <circle cx="20" cy="16" r="0.9" fill="#e4e9ee" opacity="0.5" />
            <rect x="14" y="24" width={26 + r() * 20} height="3.2" rx="1" fill="#e4e9ee" opacity="0.8" />
            <rect x="14" y="30" width={40 + r() * 20} height="1.6" rx="0.8" fill="#e4e9ee" opacity="0.3" />
            <rect x="14" y="34" width={30 + r() * 20} height="1.6" rx="0.8" fill="#e4e9ee" opacity="0.3" />
            {Array.from({ length: 6 }, (_, i) => {
              const bh = 8 + r() * 26;
              return <rect key={i} x={14 + i * 11} y={82 - bh} width="7" height={bh} rx="0.8" fill={i === 3 ? accent : "#8ba3c7"} opacity={i === 3 ? 0.9 : 0.35} />;
            })}
            <rect x="62" y="23" width="22" height="6" rx="3" fill={accent} opacity="0.9" />
          </g>
        ) : null}
        <g
          style={animated ? { transformOrigin: `${cx}px ${cy}px`, animation: "spin-slow 60s linear infinite" } : undefined}
          fill="none"
          stroke={accent}
          strokeWidth="0.25"
          opacity={kind === "orbit" ? 0.55 : 0.18}
        >
          <ellipse cx={cx} cy={cy} rx="38" ry="14" transform={`rotate(${-20 + r() * 40} ${cx} ${cy})`} />
          <ellipse cx={cx} cy={cy} rx="26" ry="26" strokeDasharray="0.8 1.6" />
          <ellipse cx={cx} cy={cy} rx="52" ry="22" transform={`rotate(${10 + r() * 30} ${cx} ${cy})`} opacity="0.5" />
        </g>
        {kind === "orbit" ? (
        <>
        <g stroke="#ffffff" strokeOpacity="0.22" strokeWidth="0.2">
          {links.map(([a, b], i) => (
            <line key={i} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
          ))}
        </g>
        {nodes.map((n, i) => (
          <circle key={i} cx={n.x} cy={n.y} r={n.s} fill={i === 0 ? accent2 : "#e4e9ee"} opacity={i === 0 ? 0.95 : 0.6}>
            {animated && i % 3 === 0 ? (
              <animate attributeName="opacity" values="0.3;1;0.3" dur={`${3 + i}s`} repeatCount="indefinite" />
            ) : null}
          </circle>
        ))}
        <path
          transform={`translate(${cx - 4} ${cy - 4}) scale(0.25)`}
          d="M16 2c.9 6.8 3.2 9.6 13 14-9.8 4.4-12.1 7.2-13 14-.9-6.8-3.2-9.6-13-14 9.8-4.4 12.1-7.2 13-14Z"
          fill={accent}
        />
        </>
        ) : null}
      </svg>
      {label ? <span className="sr-only">{label}</span> : null}
    </div>
  );
}
