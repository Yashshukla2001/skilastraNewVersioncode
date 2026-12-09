"use client";

import { useEffect, useState } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

/** Mobile-only action bar; hides while the enquiry form or footer is on screen so it never covers them. */
export function StickyActionBar({ label, whatsapp, target = "enquire" }: { label: string; whatsapp: string | null; target?: string }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const els = [document.getElementById(target), document.querySelector("footer")].filter(Boolean) as Element[];
    const visible = new Set<Element>();
    const update = () => setShow(window.scrollY > 500 && visible.size === 0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? visible.add(e.target) : visible.delete(e.target)));
      update();
    });
    els.forEach((el) => io.observe(el));
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [target]);

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-30 border-t border-line bg-deep p-3 transition-transform duration-500 lg:hidden",
        show ? "translate-y-0" : "translate-y-full",
      )}
      aria-hidden={!show}
    >
      <div className="flex gap-2">
        <a href={`#${target}`} className="btn btn-primary flex-1" tabIndex={show ? 0 : -1}>
          {label}
        </a>
        {whatsapp ? (
          <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" aria-label="WhatsApp Skilastra" tabIndex={show ? 0 : -1}>
            <WhatsAppIcon className="size-5" />
          </a>
        ) : null}
      </div>
    </div>
  );
}
