import { paymentPlans } from "@/content/programs";
import { cn } from "@/lib/cn";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** The regular price, struck through. Screen readers hear "Regular price ₹5,000". */
export function Was({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <s className={cn("decoration-[#ff4d4d] decoration-2 opacity-70", className)}>
      <span className="sr-only">Regular price </span>
      {children}
    </s>
  );
}

/** Every payment plan: regular price struck through, offer price, per-month rate and the saving. */
export function PlanList({ className }: { className?: string }) {
  return (
    <ul className={cn("divide-y divide-current/15 rounded-xl border border-current/15 text-sm", className)}>
      {paymentPlans.list.map((pl) => (
        <li key={pl.months} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-4 py-3">
          <span className="font-semibold">{pl.label}</span>
          <span className="flex flex-wrap items-baseline gap-x-2">
            <Was>{inr(pl.was)}</Was>
            <span className="font-display text-lg font-bold">{inr(pl.upfront)}</span>
            {pl.months > 1 ? <span className="opacity-70">({inr(pl.perMonth)}/month)</span> : null}
            <span className="rounded-full bg-[#ffe36e] px-2 py-0.5 text-xs font-bold text-[#0e1430]">{pl.off}% off</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
