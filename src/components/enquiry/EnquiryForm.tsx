"use client";

import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Check, Copy, LoaderCircle, Mail, RotateCcw } from "lucide-react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { institutionTypes, engagements } from "@/content/ecosystem";
import { site } from "@/content/site";
import { mailUrl, institutionsEmail, telUrl, whatsappUrl } from "@/lib/contact";
import {
  audienceSizes,
  emailRequired,
  generalTopics,
  messageRequired,
  sanitize,
  summarise,
  validate,
  whatsappMessage,
  type EnquiryKind,
  type EnquiryPayload,
  type FieldErrors,
} from "@/lib/enquiry";
import { categoryMeta, categoryOrder, visiblePrograms } from "@/lib/programs";
import { readReferral, subscribeReferral } from "@/lib/referral";
import { track } from "@/lib/track";
import { useReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/cn";

type Status = "idle" | "submitting" | "whatsapp" | "sent" | "unconfigured" | "error";

export interface EnquiryFormProps {
  kind: EnquiryKind;
  /** Whether the server has a submission destination (from isEnquiryConfigured()). */
  configured: boolean;
  program?: string | null;
  event?: string | null;
  enquiryType?: string;
  defaultTopic?: string;
  submitLabel?: string;
  className?: string;
  /** General enquiries: also ask for the city (e.g. partner enquiries). */
  showCity?: boolean;
  /** Overrides the message field's placeholder. */
  messagePlaceholder?: string;
  /** Opening line of the WhatsApp message, after "Hi Skilastra, ". Worked out from the form when left out. */
  intro?: string;
}

const STUDENT_TOPICS = ["Book a demo", "Know cohort details & fees", "Start with the first month", "Visit the centre", "Get career counselling"];
const ease = [0.16, 1, 0.3, 1] as const;

/**
 * The enquiry form. With a WhatsApp number in site.contact, submitting opens WhatsApp with
 * every detail filled in, and the visitor presses send there: the page never claims the
 * team has it before then. If ENQUIRY_WEBHOOK_URL is also set, a copy goes to it in the
 * background, and only a confirmed copy is mentioned. Without WhatsApp it falls back to the
 * webhook, then to a ready-to-send summary.
 */
export function EnquiryForm({
  kind,
  configured,
  program = null,
  event = null,
  enquiryType,
  defaultTopic,
  submitLabel,
  className,
  showCity = false,
  messagePlaceholder,
  intro,
}: EnquiryFormProps) {
  const pathname = usePathname();
  const uid = useId();
  const reduce = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const [startedAt] = useState(() => Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [serverMsg, setServerMsg] = useState<string | null>(null);
  const [summary, setSummary] = useState("");
  const [wa, setWa] = useState<{ text: string; href: string; blocked: boolean } | null>(null);
  const [teamCopy, setTeamCopy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [topic, setTopic] = useState(defaultTopic ?? "");
  // Server value is a hint from build time; confirm at runtime so env changes apply without a rebuild.
  const [isConfigured, setIsConfigured] = useState(configured);
  const [extra, setExtra] = useState<{ referrer: string | null; utm: Record<string, string> }>({ referrer: null, utm: {} });
  const savedRef = useSyncExternalStore(subscribeReferral, () => readReferral() ?? "", () => "");

  const programs = visiblePrograms();
  const programName = (slug?: string) => (slug === "not-sure" ? "Not sure yet" : programs.find((p) => p.slug === slug)?.name);
  const waEnabled = Boolean(whatsappUrl(""));
  const tel = telUrl();

  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    qs.forEach((v, k) => {
      if (k.startsWith("utm_")) utm[k] = v;
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads browser-only values once after mount
    setExtra({ referrer: document.referrer || null, utm });
    fetch("/api/enquiry", { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => typeof d.configured === "boolean" && setIsConfigured(d.configured))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (status === "whatsapp" || status === "sent" || status === "unconfigured") statusRef.current?.focus();
  }, [status]);

  const label = submitLabel ?? (kind === "institution" ? "Plan a session with Skilastra" : waEnabled ? "Send on WhatsApp" : "Send enquiry");
  const type = enquiryType ?? (kind === "institution" ? "Institutional engagement" : program ? `Cohort: ${programName(program) ?? program}` : kind === "student" ? "Cohort enquiry" : "General enquiry");
  const msgRequired = messageRequired(kind, topic);

  function collect(): EnquiryPayload {
    const fd = new FormData(formRef.current!);
    const obj: Record<string, unknown> = Object.fromEntries(fd.entries());
    obj.consent = fd.get("consent") === "on";
    obj.kind = kind;
    obj.startedAt = startedAt;
    obj.context = { page: pathname, program, event, enquiryType: type, referrer: extra.referrer, utm: extra.utm };
    return sanitize(obj);
  }

  const lead = (method: string, p: EnquiryPayload) =>
    track("generate_lead", { lead_source: "enquiry_form", method, form: kind, enquiry_type: type, cohort: p.interest || program || undefined });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    const payload = collect();
    const errs = validate(payload);
    setErrors(errs);
    setServerMsg(null);
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    const interest = programName(payload.interest) ?? payload.interest;
    setSummary(summarise(payload, { interest }));
    setTeamCopy(false);

    const text = whatsappMessage(payload, { intro, interest, topic: generalTopics.find((t) => t.value === payload.topic)?.label });
    const href = whatsappUrl(text);
    if (href) {
      // Open WhatsApp straight from the tap, before anything asynchronous, or browsers block it.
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
      setWa({ text, href, blocked: !opened });
      setStatus("whatsapp");
      lead("whatsapp", payload);
      if (isConfigured) {
        // A copy for the team's records. WhatsApp is still how the enquiry is sent.
        fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload), keepalive: true })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => d?.ok && setTeamCopy(true))
          .catch(() => {});
      }
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        lead("website", payload);
        setStatus("sent");
        return;
      }
      if (res.status === 503 || data.configured === false) {
        lead("ready_message", payload);
        setStatus("unconfigured");
        return;
      }
      if (res.status === 422 && data.errors) setErrors(data.errors);
      setServerMsg(
        data.message ??
          (res.status === 502
            ? "Your enquiry couldn't be delivered just now. Try again in a minute, or contact the team directly."
            : "Something went wrong while sending. Check your details and try again."),
      );
      setStatus("error");
    } catch {
      setServerMsg("You appear to be offline. Check your connection and try again.");
      setStatus("error");
    }
  }

  const fallbackWa = whatsappUrl(summary ? `Hi Skilastra,\n\n${summary}` : "");
  const mail = (() => {
    const to = kind === "institution" ? institutionsEmail() : site.contact.email;
    const base = mailUrl(`${type} — ${site.name} website`, to);
    return base ? `${base}&body=${encodeURIComponent(summary)}` : null;
  })();

  async function copy() {
    try {
      await navigator.clipboard.writeText(status === "whatsapp" && wa ? wa.text : summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  function edit() {
    setStatus("idle");
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>("input:not([tabindex='-1']), select, textarea")?.focus());
  }

  function again() {
    formRef.current?.reset();
    setTopic(defaultTopic ?? "");
    edit();
  }

  const f = (name: keyof EnquiryPayload) => ({
    id: `${uid}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${uid}-${name}-err` : undefined,
    onChange: () => errors[name] && setErrors((x) => ({ ...x, [name]: undefined })),
  });

  const panelMotion = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: reduce ? 0 : 0.5, ease },
  };
  const showPanel = status === "whatsapp" || status === "sent" || status === "unconfigured";
  const notice = waEnabled
    ? "Opens WhatsApp with your details filled in. Just press send."
    : !isConfigured
      ? "Online submission isn’t connected yet. You’ll get a ready-to-send message instead."
      : null;

  return (
    <div className={cn("relative", className)}>
      {status === "whatsapp" && wa ? (
        <motion.div key="whatsapp" ref={statusRef} tabIndex={-1} {...panelMotion} className="flex flex-col gap-5 py-4 outline-none" role="status">
          <span className="grid size-12 place-items-center rounded-full bg-[#25d366] text-[#06290f]">
            <WhatsAppIcon className="size-6" />
          </span>
          <h3 className="t-h3">{wa.blocked ? "One more tap: open WhatsApp" : "Almost done: press send in WhatsApp"}</h3>
          <p className="prose-measure opacity-80">
            {wa.blocked
              ? "Your browser didn’t open WhatsApp by itself. Tap the button below and your details will be filled in, ready to send."
              : "WhatsApp should now be open with your details filled in. Your enquiry reaches the team once you press send there."}
          </p>
          <div className="max-w-xl">
            <p className="field-label">Your message</p>
            <div className="max-h-64 overflow-auto rounded-2xl rounded-tl-md border rule bg-black/10 p-4 text-sm leading-relaxed">
              <WaPreview text={wa.text} />
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={wa.href} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
              <WhatsAppIcon className="size-4" /> {wa.blocked ? "Open WhatsApp" : "Open WhatsApp again"}
            </a>
            <button type="button" onClick={copy} className="btn btn-ghost">
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              {copied ? "Copied" : "Copy message"}
            </button>
            <button type="button" onClick={edit} className="btn btn-ghost">
              Edit details
            </button>
          </div>
          {teamCopy ? (
            <p className="t-small flex items-center gap-2 opacity-80">
              <Check className="size-4 text-ok" aria-hidden /> A copy has also reached the team through the website.
            </p>
          ) : null}
          {tel || mail ? (
            <p className="t-small opacity-75">
              No WhatsApp on this device?{" "}
              {tel ? (
                <>
                  Call{" "}
                  <a href={tel} className="underline underline-offset-2">
                    {site.contact.phoneDisplay}
                  </a>
                </>
              ) : null}
              {tel && mail ? " or " : null}
              {mail ? (
                <a href={mail} className="underline underline-offset-2">
                  {tel ? "email the team" : "Email the team"}
                </a>
              ) : null}
              , or copy the message above.
            </p>
          ) : null}
        </motion.div>
      ) : status === "sent" ? (
        <motion.div key="sent" ref={statusRef} tabIndex={-1} {...panelMotion} className="flex flex-col gap-5 py-6 outline-none" role="status">
          <span className="grid size-12 place-items-center rounded-full bg-ok text-deep">
            <Check className="size-6" aria-hidden />
          </span>
          <h3 className="t-h3">Enquiry sent</h3>
          <p className="prose-measure opacity-80">The Skilastra team has received your enquiry and will reply using the phone number or email you shared.</p>
          <button type="button" className="btn btn-ghost self-start" onClick={again}>
            <RotateCcw className="size-4" aria-hidden /> Send another enquiry
          </button>
        </motion.div>
      ) : status === "unconfigured" ? (
        <motion.div key="unconfigured" ref={statusRef} tabIndex={-1} {...panelMotion} className="flex flex-col gap-5 py-4 outline-none" role="status">
          <h3 className="t-h3">Your enquiry hasn’t been sent yet</h3>
          <p className="prose-measure opacity-80">
            Online submission isn’t connected on this site yet, so nothing has reached the team. Your details are ready below. Send them
            {fallbackWa || mail ? " directly in one tap" : " by copying them into a message to Skilastra"}.
          </p>
          <pre className="max-h-56 overflow-auto whitespace-pre-wrap rounded-xl border rule bg-black/10 p-4 text-sm">{summary}</pre>
          <div className="flex flex-wrap gap-3">
            {fallbackWa ? (
              <a href={fallbackWa} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <WhatsAppIcon className="size-4" /> Send on WhatsApp
              </a>
            ) : null}
            {mail ? (
              <a href={mail} className="btn btn-ghost">
                <Mail className="size-4" aria-hidden /> Send by email
              </a>
            ) : null}
            <button type="button" onClick={copy} className="btn btn-ghost">
              {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              {copied ? "Copied" : "Copy details"}
            </button>
            <button type="button" onClick={edit} className="btn btn-ghost">
              Edit details
            </button>
          </div>
        </motion.div>
      ) : null}

      {/* Kept mounted while a panel shows, so "Edit details" comes back to what was typed. */}
      <form
        ref={formRef}
        noValidate
        hidden={showPanel}
        onSubmit={onSubmit}
        className="grid gap-5 sm:grid-cols-2"
        aria-describedby={notice ? `${uid}-notice` : undefined}
      >
        {kind === "institution" ? (
          <>
            <Field label="Institution name" error={errors.institution} id={`${uid}-institution`} className="sm:col-span-2">
              <input {...f("institution")} className="field" autoComplete="organization" required />
            </Field>
            <Field label="Contact person" error={errors.name} id={`${uid}-name`}>
              <input {...f("name")} className="field" autoComplete="name" required />
            </Field>
            <Field label="Designation" error={errors.designation} id={`${uid}-designation`}>
              <input {...f("designation")} className="field" placeholder="e.g. TPO, HoD, Club lead" autoComplete="organization-title" required />
            </Field>
            <Field label="Official email" error={errors.email} id={`${uid}-email`}>
              <input {...f("email")} type="email" inputMode="email" className="field" autoComplete="email" required />
            </Field>
            <Field label="Phone / WhatsApp" error={errors.phone} id={`${uid}-phone`}>
              <input {...f("phone")} type="tel" inputMode="tel" className="field" autoComplete="tel" required />
            </Field>
            <Field label="City" error={errors.city} id={`${uid}-city`}>
              <input {...f("city")} className="field" autoComplete="address-level2" required />
            </Field>
            <Field label="Institution type" error={errors.institutionType} id={`${uid}-institutionType`}>
              <select {...f("institutionType")} className="field" defaultValue="" required>
                <option value="" disabled>
                  Choose one
                </option>
                {institutionTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Expected audience size" optional id={`${uid}-audienceSize`}>
              <select {...f("audienceSize")} className="field" defaultValue="">
                <option value="">Not sure yet</option>
                {audienceSizes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Preferred session" error={errors.engagement} id={`${uid}-engagement`}>
              <select {...f("engagement")} className="field" defaultValue={defaultTopic ?? ""} required>
                <option value="" disabled>
                  Choose one
                </option>
                {engagements.map((t) => (
                  <option key={t.slug}>{t.title}</option>
                ))}
              </select>
            </Field>
            <Field label="Tentative date" optional error={errors.tentativeDate} id={`${uid}-tentativeDate`}>
              <input {...f("tentativeDate")} type="date" className="field" />
            </Field>
            <Field label="Message" optional error={errors.message} id={`${uid}-message`} className="sm:col-span-2">
              <textarea {...f("message")} className="field" placeholder="Department, year of students, goals, any constraints" />
            </Field>
          </>
        ) : (
          <>
            <Field label="Full name" error={errors.name} id={`${uid}-name`}>
              <input {...f("name")} className="field" autoComplete="name" required />
            </Field>
            {kind === "student" ? (
              <Field label="I am" error={errors.role} id={`${uid}-role`}>
                <select {...f("role")} className="field" defaultValue="" required>
                  <option value="" disabled>
                    Choose one
                  </option>
                  <option>A student</option>
                  <option>A parent or guardian</option>
                  <option>A working professional</option>
                  <option>Other</option>
                </select>
              </Field>
            ) : (
              <Field label="This is about" error={errors.topic} id={`${uid}-topic`}>
                <select
                  {...f("topic")}
                  className="field"
                  defaultValue={defaultTopic ?? ""}
                  required
                  onChange={(e) => {
                    setTopic(e.target.value);
                    setErrors((x) => ({ ...x, topic: undefined, message: undefined }));
                  }}
                >
                  <option value="" disabled>
                    Choose one
                  </option>
                  {generalTopics.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </Field>
            )}
            <Field label="Phone / WhatsApp" error={errors.phone} id={`${uid}-phone`}>
              <input {...f("phone")} type="tel" inputMode="tel" className="field" autoComplete="tel" required />
            </Field>
            <Field label="Email" optional={!emailRequired(kind)} error={errors.email} id={`${uid}-email`}>
              <input {...f("email")} type="email" inputMode="email" className="field" autoComplete="email" />
            </Field>
            {kind === "student" ? (
              <>
                <Field label="Cohort" error={errors.interest} id={`${uid}-interest`}>
                  <select {...f("interest")} className="field" defaultValue={program ?? ""} required>
                    <option value="" disabled>
                      Choose one
                    </option>
                    {categoryOrder
                      .filter((c) => programs.some((p) => p.category === c))
                      .map((c) => (
                        <optgroup key={c} label={categoryMeta[c].label}>
                          {programs
                            .filter((p) => p.category === c)
                            .map((p) => (
                              <option key={p.slug} value={p.slug}>
                                {p.name}
                                {p.fee ? ` — ${p.fee}` : ""}
                              </option>
                            ))}
                        </optgroup>
                      ))}
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </Field>
                <Field label="I’d like to" optional id={`${uid}-topic`}>
                  <select {...f("topic")} className="field" defaultValue={defaultTopic && STUDENT_TOPICS.includes(defaultTopic) ? defaultTopic : STUDENT_TOPICS[0]}>
                    {STUDENT_TOPICS.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </Field>
                <Field label="City" optional id={`${uid}-city`}>
                  <input {...f("city")} className="field" autoComplete="address-level2" />
                </Field>
                <Field label="Referred by" optional id={`${uid}-referredBy`}>
                  <input key={savedRef} {...f("referredBy")} defaultValue={savedRef} className="field" placeholder="A friend’s name, if someone sent you" autoComplete="off" maxLength={60} />
                </Field>
              </>
            ) : showCity ? (
              <Field label="City" error={errors.city} id={`${uid}-city`}>
                <input {...f("city")} className="field" autoComplete="address-level2" required />
              </Field>
            ) : null}
            <Field label="Message" optional={!msgRequired} error={errors.message} id={`${uid}-message`} className="sm:col-span-2">
              <textarea
                {...f("message")}
                className="field"
                placeholder={messagePlaceholder ?? (kind === "student" ? "Your current year or background, and what you'd like to build" : "How can the team help?")}
                required={msgRequired}
              />
            </Field>
          </>
        )}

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
              I agree that Skilastra may contact me about this enquiry. See the{" "}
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
          <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
            {status === "submitting" ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : waEnabled ? <WhatsAppIcon className="size-4" /> : null}
            {status === "submitting" ? "Sending…" : label}
          </button>
          {notice ? (
            <p id={`${uid}-notice`} className="t-small opacity-70">
              {notice}
            </p>
          ) : null}
        </div>

        <div aria-live="polite" className="sm:col-span-2">
          {status === "error" && serverMsg ? <p className="rounded-xl border border-ember/50 bg-ember/10 p-4 text-sm">{serverMsg}</p> : null}
        </div>
      </form>
    </div>
  );
}

/** The message as WhatsApp will show it: *label:* in bold, the _footer_ in italics. */
function WaPreview({ text }: { text: string }) {
  return (
    <div className="space-y-1">
      {text.split("\n").map((line, i) => {
        if (!line.trim()) return <div key={i} aria-hidden className="h-2" />;
        const label = line.match(/^\*([^*]+):\*\s?(.*)$/);
        if (label)
          return (
            <p key={i} className="break-words">
              <strong className="font-semibold">{label[1]}:</strong> {label[2]}
            </p>
          );
        const foot = line.match(/^_(.+)_$/);
        if (foot)
          return (
            <p key={i} className="italic opacity-70">
              {foot[1]}
            </p>
          );
        return (
          <p key={i} className="break-words">
            {line}
          </p>
        );
      })}
    </div>
  );
}

function Field({
  label,
  id,
  error,
  optional,
  className,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  optional?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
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
