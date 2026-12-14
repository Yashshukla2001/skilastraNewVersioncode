"use client";

import { useEffect, useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { Check, Copy } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons";
import { clubGroupUrl, clubInterests, clubRoles, community } from "@/content/community";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/contact";
import { sanitize, validate, type FieldErrors } from "@/lib/enquiry";
import { track } from "@/lib/track";
import { useReducedMotion } from "@/lib/use-reduced-motion";

type Status = "idle" | "opened" | "blocked" | "noWhatsapp";

/**
 * Join the 404 Club. Fill in the form, press the button, and WhatsApp opens: the club's group
 * when its invite link is set (NEXT_PUBLIC_CLUB_WHATSAPP_URL), otherwise a chat with the
 * Skilastra team with the details filled in. WhatsApp is opened straight from the tap (so
 * browsers allow it) and nothing here says "you're in" before that: the panel says what was
 * opened and what to do next. If ENQUIRY_WEBHOOK_URL is set, a copy goes to it in the
 * background for the member list.
 */
export function ClubJoinForm() {
  const uid = useId();
  const reduce = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [target, setTarget] = useState<{ href: string; group: boolean; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [configured, setConfigured] = useState(false);

  useEffect(() => {
    fetch("/api/enquiry", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => typeof d.configured === "boolean" && setConfigured(d.configured))
      .catch(() => {});
  }, []);
  useEffect(() => {
    if (status !== "idle") doneRef.current?.focus();
  }, [status]);

  const field = (name: keyof FieldErrors) => ({
    id: `${uid}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-err` : undefined,
    onChange: () => errors[name] && setErrors((x) => ({ ...x, [name]: undefined })),
  });

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const fd = new FormData(formRef.current!);
    const interests = fd.getAll("interest").map(String);
    const role = String(fd.get("role") ?? "");
    const city = String(fd.get("city") ?? "");
    const name = String(fd.get("name") ?? "");
    const phone = String(fd.get("phone") ?? "");
    const lines = [`I'd like to join the ${community.name}.`, `Name: ${name}`, `WhatsApp: ${phone}`, `City: ${city}`, role ? `I am: ${role}` : "", interests.length ? `Here for: ${interests.join(", ")}` : ""].filter(Boolean);
    const payload = sanitize({
      kind: "general",
      topic: "community",
      name,
      phone,
      city,
      role,
      interest: interests.join(", "),
      message: lines.join("\n"),
      consent: fd.get("consent") === "on",
      website: fd.get("website"),
      startedAt,
      context: { page: "/community", enquiryType: `${community.name} member` },
    });
    const errs = validate(payload);
    if (errs.consent) errs.consent = `Please agree so the ${community.name} can contact you on WhatsApp.`;
    setErrors(errs);
    if (Object.keys(errs).length) {
      formRef.current?.querySelector<HTMLElement>(`[name="${Object.keys(errs)[0]}"]`)?.focus();
      return;
    }

    const text = [`Hi Skilastra, I'd like to join the ${community.name}.`, "", `*Name:* ${name}`, `*WhatsApp:* ${phone}`, `*City:* ${city}`, role ? `*I am:* ${role}` : "", interests.length ? `*Here for:* ${interests.join(", ")}` : ""]
      .filter((l, i, a) => l !== "" || (i > 0 && a[i - 1] !== ""))
      .join("\n");
    const href = clubGroupUrl ?? whatsappUrl(text);
    track("generate_lead", { lead_source: "club_join", method: clubGroupUrl ? "whatsapp_group" : "whatsapp_chat", form: "general", enquiry_type: `${community.name} member` });

    if (!href) {
      setTarget({ href: "", group: false, text });
      setStatus("noWhatsapp");
      return;
    }
    // Straight from the tap, before anything asynchronous, or browsers block the new tab.
    let opened = false;
    try {
      const w = window.open(href, "_blank");
      if (w) {
        w.opener = null;
        opened = true;
      }
    } catch {
      opened = false;
    }
    setTarget({ href, group: Boolean(clubGroupUrl), text });
    setStatus(opened ? "opened" : "blocked");
    if (configured) {
      // A copy for the team's member list. WhatsApp is still how the member gets in.
      fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), keepalive: true }).catch(() => {});
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(target?.text ?? "");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  if (status !== "idle" && target) {
    const group = target.group;
    return (
      <motion.div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col gap-5 rounded-2xl border border-white/12 bg-white/[0.04] p-6 outline-none sm:p-8"
      >
        <span className="grid size-12 place-items-center rounded-full bg-[#25d366] text-[#06290f]">
          <WhatsAppIcon className="size-6" />
        </span>
        {status === "opened" ? (
          <>
            <h3 className="t-h2">{group ? "The club's WhatsApp group is opening." : "WhatsApp is opening with your details."}</h3>
            <p className="text-ink-soft">
              {group
                ? "Press Join in WhatsApp to come into the group. If it didn't open, use the button below."
                : "Press send in WhatsApp and the team will add you to the club group. Nothing is sent until you press send."}
            </p>
          </>
        ) : null}
        {status === "blocked" ? (
          <>
            <h3 className="t-h2">Your browser stopped WhatsApp from opening.</h3>
            <p className="text-ink-soft">{group ? "Tap the button to open the club group." : "Tap the button to open WhatsApp with your details filled in, then press send."}</p>
          </>
        ) : null}
        {status === "noWhatsapp" ? (
          <>
            <h3 className="t-h2">WhatsApp isn&apos;t connected on this site yet.</h3>
            <p className="text-ink-soft">Copy this message and send it to the Skilastra team on WhatsApp or call us. Nothing has been sent.</p>
          </>
        ) : null}
        {target.href ? (
          <a href={target.href} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-fit">
            <WhatsAppIcon className="size-4" /> {group ? "Open the club group" : "Open WhatsApp"}
          </a>
        ) : null}
        {!group ? (
          <div className="rounded-xl bg-black/25 p-4 text-sm">
            <p className="field-label">Your message</p>
            <pre className="whitespace-pre-wrap break-words font-sans">{target.text.replace(/\*/g, "")}</pre>
            <button type="button" onClick={copy} className="btn btn-ghost mt-3 !min-h-10 !px-4 text-sm">
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />} {copied ? "Copied" : "Copy message"}
            </button>
          </div>
        ) : null}
        <button type="button" onClick={() => { setStatus("idle"); setTarget(null); }} className="link-u w-fit text-sm text-ink-soft hover:text-white">
          Fill the form again
        </button>
      </motion.div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field label="Your name" id={`${uid}-name`} error={errors.name}>
        <input {...field("name")} className="field" autoComplete="name" required />
      </Field>
      <Field label="Your WhatsApp number" id={`${uid}-phone`} error={errors.phone}>
        <input {...field("phone")} type="tel" inputMode="tel" className="field" placeholder="98765 43210" autoComplete="tel" required />
      </Field>
      <Field label="City" id={`${uid}-city`} error={errors.city}>
        <input {...field("city")} className="field" defaultValue={site.location.city} autoComplete="address-level2" />
      </Field>
      <Field label="I am…" id={`${uid}-role`} optional>
        <select {...field("role")} className="field" defaultValue="">
          <option value="">Choose one</option>
          {clubRoles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </Field>

      <fieldset className="sm:col-span-2">
        <legend className="field-label">
          I&apos;m here for <span className="ml-1.5 font-normal text-muted">(optional)</span>
        </legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {clubInterests.map((i) => (
            <label key={i} className="cursor-pointer">
              <input type="checkbox" name="interest" value={i} className="peer sr-only" />
              <span className="inline-block rounded-full border border-white/20 px-4 py-2 text-sm transition-colors peer-checked:border-[#25d366] peer-checked:bg-[#25d366]/15 peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white">
                {i}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Honeypot: hidden from people and assistive tech */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            name="consent"
            className="mt-0.5 size-5 shrink-0 accent-marigold"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? `${uid}-consent-err` : undefined}
            onChange={() => errors.consent && setErrors((x) => ({ ...x, consent: undefined }))}
          />
          <span className="opacity-80">
            I agree that Skilastra may contact me on WhatsApp about the {community.name}. See the{" "}
            <a href="/privacy" className="underline underline-offset-2">
              privacy policy
            </a>
            .
          </span>
        </label>
        {errors.consent ? (
          <p id={`${uid}-consent-err`} className="mt-1.5 text-sm text-ember">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:gap-4">
        <button type="submit" className="btn btn-primary !min-h-[3.3rem]">
          <WhatsAppIcon className="size-4" /> Join {community.name}
        </button>
        <p className="t-small opacity-70">{clubGroupUrl ? "Opens the club's WhatsApp group." : "Opens WhatsApp with your details filled in. Just press send."} Free membership. Open to everyone.</p>
      </div>
    </form>
  );
}

function Field({ label, id, error, optional, children }: { label: string; id: string; error?: string; optional?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {optional ? <span className="ml-1.5 font-normal text-muted">(optional)</span> : null}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-sm text-ember">
          {error}
        </p>
      ) : null}
    </div>
  );
}
