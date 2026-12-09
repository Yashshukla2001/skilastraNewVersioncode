import type { Metadata } from "next";
import { MotionCheck } from "./MotionCheck";

export const metadata: Metadata = { title: "Motion check", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <section className="shell py-24">
      <h1 className="font-display text-4xl font-extrabold">Motion check</h1>
      <p className="mt-3 max-w-xl text-ink-soft">
        A private page that shows what this browser is doing, so a missing loader or animation can be traced. Send a screenshot of it if something looks wrong.
      </p>
      <MotionCheck />
    </section>
  );
}
