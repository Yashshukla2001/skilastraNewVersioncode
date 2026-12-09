/** Shared enquiry schema + validation used by the form (client) and /api/enquiry (server). */

export type EnquiryKind = "student" | "institution" | "general";

export const generalTopics = [
  { value: "general", label: "General question" },
  { value: "program", label: "Cohorts and batches" },
  { value: "community", label: "404 Club (join the community)" },
  { value: "talk", label: "A talk by Yash Shukla" },
  { value: "institution", label: "Workshop for an institution" },
  { value: "partner", label: "Partner centre in my city" },
  { value: "business", label: "Business or partnership" },
  { value: "media", label: "Media or speaking" },
] as const;

export const audienceSizes = ["Under 50", "50–150", "150–300", "300–600", "600+"];

export interface EnquiryContext {
  page: string;
  program?: string | null;
  event?: string | null;
  enquiryType: string;
  referrer?: string | null;
  utm?: Record<string, string>;
}

export interface EnquiryPayload {
  kind: EnquiryKind;
  name: string;
  email: string;
  phone: string;
  message: string;
  // student
  role?: string;
  interest?: string;
  city?: string;
  // institution
  institution?: string;
  designation?: string;
  institutionType?: string;
  audienceSize?: string;
  engagement?: string;
  tentativeDate?: string;
  // general
  topic?: string;
  /** Who sent them, if anyone (filled from a shared ?ref= link, editable). */
  referredBy?: string;
  consent: boolean;
  context: EnquiryContext;
  /** Honeypot — must stay empty. */
  website?: string;
  /** ms timestamp when the form was first rendered. */
  startedAt: number;
}

export type FieldErrors = Partial<Record<keyof EnquiryPayload, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Accepts Indian 10-digit mobiles (optionally +91/0 prefixed) and general international numbers.
const PHONE = /^(\+?\d{1,3}[\s-]?)?\d[\d\s-]{7,13}\d$/;

const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export function sanitize(input: Record<string, unknown>): EnquiryPayload {
  const ctx = (input.context ?? {}) as Record<string, unknown>;
  const kind = (["student", "institution", "general"].includes(input.kind as string) ? input.kind : "general") as EnquiryKind;
  return {
    kind,
    name: str(input.name, 120),
    email: str(input.email, 160),
    phone: str(input.phone, 24),
    message: str(input.message, 3000),
    role: str(input.role, 40),
    interest: str(input.interest, 80),
    city: str(input.city, 80),
    institution: str(input.institution, 160),
    designation: str(input.designation, 120),
    institutionType: str(input.institutionType, 80),
    audienceSize: str(input.audienceSize, 40),
    engagement: str(input.engagement, 120),
    tentativeDate: str(input.tentativeDate, 20),
    topic: str(input.topic, 40),
    referredBy: str(input.referredBy, 60),
    consent: input.consent === true,
    website: str(input.website, 200),
    startedAt: typeof input.startedAt === "number" ? input.startedAt : 0,
    context: {
      page: str(ctx.page, 200) || "/",
      program: str(ctx.program, 80) || null,
      event: str(ctx.event, 80) || null,
      enquiryType: str(ctx.enquiryType, 60) || kind,
      referrer: str(ctx.referrer, 300) || null,
      utm:
        ctx.utm && typeof ctx.utm === "object"
          ? Object.fromEntries(
              Object.entries(ctx.utm as Record<string, unknown>)
                .slice(0, 6)
                .map(([k, v]) => [k.slice(0, 30), str(v, 120)]),
            )
          : undefined,
    },
  };
}

/** General topics where a message is optional (the topic says enough to reply). */
const QUICK_TOPICS = ["community", "program"];

/** Email is only required from institutions; everyone else is answered on WhatsApp or by phone. */
export const emailRequired = (kind: EnquiryKind) => kind === "institution";

/** Students and quick general topics may skip the message; other general enquiries need one. */
export const messageRequired = (kind: EnquiryKind, topic?: string) => kind === "general" && !QUICK_TOPICS.includes(topic ?? "");

export function validate(p: EnquiryPayload): FieldErrors {
  const e: FieldErrors = {};
  if (p.name.length < 2) e.name = "Enter your full name.";
  if (p.email ? !EMAIL.test(p.email) : emailRequired(p.kind))
    e.email = p.kind === "institution" ? "Enter your official email address." : "Enter a valid email address, or leave it empty.";
  if (!PHONE.test(p.phone.replace(/[()]/g, ""))) e.phone = "Enter a valid phone number, e.g. 98765 43210.";
  if (p.kind === "student") {
    if (!p.role) e.role = "Tell us who is enquiring.";
    if (!p.interest) e.interest = "Choose a cohort, or ‘Not sure yet’.";
  }
  if (p.kind === "institution") {
    if (p.institution && p.institution.length < 2) e.institution = "Enter the institution name.";
    if (!p.institution) e.institution = "Enter the institution name.";
    if (!p.designation) e.designation = "Enter your designation.";
    if (!p.city) e.city = "Enter the city.";
    if (!p.institutionType) e.institutionType = "Choose the institution type.";
    if (!p.engagement) e.engagement = "Choose the kind of session you're interested in.";
    if (p.tentativeDate && !/^\d{4}-\d{2}-\d{2}$/.test(p.tentativeDate)) e.tentativeDate = "Use the date picker.";
  }
  if (p.kind === "general" && !p.topic) e.topic = "Choose what this is about.";
  if (messageRequired(p.kind, p.topic) && p.message.length < 10) e.message = "Add a short message (at least 10 characters).";
  if (!p.consent) e.consent = "Please agree so the team can contact you about this enquiry.";
  return e;
}

/** Human-readable summary, used for WhatsApp/email fallbacks and webhook payloads. */
export function summarise(p: EnquiryPayload, labels: { interest?: string } = {}) {
  const lines: string[] = [];
  const add = (k: string, v?: string | null) => v && lines.push(`${k}: ${v}`);
  add("Enquiry", p.context.enquiryType);
  add("Name", p.name);
  add("Enquiring as", p.role);
  add("Institution", p.institution);
  add("Designation", p.designation);
  add("Institution type", p.institutionType);
  add("Email", p.email);
  add("Phone", p.phone);
  add("City", p.city);
  add("Interested in", labels.interest ?? p.interest);
  add("Engagement", p.engagement);
  add("Expected audience", p.audienceSize);
  add("Tentative date", p.tentativeDate);
  add(p.kind === "student" ? "Wants to" : "Topic", p.topic);
  add("Referred by", p.referredBy);
  add("Message", p.message);
  add("Page", p.context.page);
  return lines.join("\n");
}

const studentIntro = (topic?: string, cohort?: string) => {
  switch (topic) {
    case "Book a demo":
      return cohort ? `I'd like to book a demo class for ${cohort}.` : "I'd like to book a demo class.";
    case "Start with the first month":
      return cohort ? `I'd like to start ${cohort} with the first month.` : "I'd like to start with the first month.";
    case "Visit the centre":
      return "I'd like to visit the centre.";
    case "Get career counselling":
      return "I'd like some career guidance.";
    default:
      return cohort ? `I'd like the details and fees for ${cohort}.` : "I'd like to know about your cohorts and fees.";
  }
};

const generalIntro: Record<string, string> = {
  general: "I have a question.",
  program: "I have a question about the cohorts.",
  community: "I'd like to join the 404 Club.",
  talk: "I'd like to invite Yash Shukla for a talk.",
  institution: "I'd like to plan a workshop for an institution.",
  partner: "I'd like to talk about a partner centre in my city.",
  business: "I'd like to talk about a business partnership.",
  media: "I have a media or speaking request.",
};

const prettyDate = (d?: string) => {
  if (!d || !/^\d{4}-\d{2}-\d{2}$/.test(d)) return d;
  const t = new Date(`${d}T00:00:00`);
  return Number.isNaN(t.getTime()) ? d : t.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
};

/**
 * The WhatsApp message the visitor sends: a one-line opener, then *bold* labels (WhatsApp's
 * own formatting) so the team can read it at a glance. `intro` overrides the opener.
 */
export function whatsappMessage(p: EnquiryPayload, o: { intro?: string; interest?: string; topic?: string } = {}) {
  const cohort = p.interest === "not-sure" ? undefined : o.interest;
  const intro =
    o.intro ??
    (p.kind === "student"
      ? studentIntro(p.topic, cohort)
      : p.kind === "institution"
        ? "we'd like to plan a session for our institution."
        : (generalIntro[p.topic ?? ""] ?? generalIntro.general));
  const lines: string[] = [];
  const add = (k: string, v?: string | null) => v && lines.push(`*${k}:* ${v}`);
  if (p.kind === "institution") {
    add("Institution", p.institution);
    add("Contact person", p.name);
    add("Designation", p.designation);
    add("Type", p.institutionType);
    add("City", p.city);
    add("Session", p.engagement);
    add("Expected audience", p.audienceSize);
    add("Tentative date", prettyDate(p.tentativeDate));
    add("Email", p.email);
    add("Phone", p.phone);
  } else {
    add("Name", p.name);
    add("I am", p.role);
    add("Phone", p.phone);
    add("Email", p.email);
    if (p.kind === "student") add("Cohort", p.interest === "not-sure" ? "Not sure yet, I'd like guidance" : (o.interest ?? p.interest));
    if (o.intro && p.kind === "student") add("I'd like to", p.topic);
    if (o.intro && p.kind === "general") add("About", o.topic);
    add("City", p.city);
    add("Referred by", p.referredBy);
  }
  add("Message", p.message);
  const page = p.context.page === "/" ? "home page" : p.context.page;
  return [`Hi Skilastra, ${intro}`, "", ...lines, "", `_Sent from the website form (${page})_`].join("\n");
}
