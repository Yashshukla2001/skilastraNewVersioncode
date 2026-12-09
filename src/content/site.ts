import type { SocialLink } from "./types";

/**
 * SITE CONFIGURATION
 * ------------------
 * Phone, WhatsApp, address and map were supplied by the Skilastra team.
 * Anything still `null` (email, hours, social) is hidden or adapted by the
 * components — nothing is ever invented. Fill them in when confirmed.
 */
export const site = {
  name: "Skilastra",
  wordmark: "SKILASTRA",
  positioning: "Evolving Tech Ecosystem",
  poweredBy: "Exsora",
  poweredByUrl: null as string | null,
  /**
   * The brand in one line: where Skilastra is going, with Dewas as where it started. Brand
   * lines (who we are) use this; lines about where you can study today use lib/where.ts.
   */
  ambition: "Building a tech, AI and startup ecosystem for India's cities, starting with Dewas.",
  description:
    "Skilastra is a tech, AI and marketing startup ecosystem for India's cities, starting with Dewas, Madhya Pradesh, where our first centre is open. Learn coding, full stack, DSA, data, AI and digital marketing by building real projects with mentors in the room, then take it further with hackathons, coding contests, startup builds and Skilastra Tank, our pitch event. In person, in Hindi and English. Online batches are coming soon.",
  /** The short version for search results and link previews (about 155 characters). */
  seoDescription:
    "Learn coding, full stack, DSA, data, AI and digital marketing at Skilastra's first centre in Dewas, MP: real projects, mentors in the room, Hindi and English.",
  mission:
    "To help people develop practical, future-relevant skills through building, collaboration, and meaningful technology experiences.",
  /**
   * Public address: NEXT_PUBLIC_SITE_URL once the domain is connected; until then Vercel's
   * production address (exposed to the build automatically), so canonical links and shared
   * links work on day one.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}` : "https://www.skilastra.com")
  ).replace(/\/+$/, ""),
  locale: "en_IN",

  /**
   * Centres open today, in the order they opened. While there is one, lines about where you
   * can study say "our first centre in Dewas"; add a city here when the next centre opens and
   * they become a list (lib/where.ts). Keep the brand national: say where you teach today
   * exactly, and don't claim cities that aren't open yet.
   */
  centres: ["Dewas"] as string[],

  /**
   * The first centre (Dewas): the map, directions, address, local pages and structured data
   * describe it. Add the street address in contact.address once it's final.
   */
  location: {
    city: "Dewas",
    region: "Madhya Pradesh",
    regionShort: "MP",
    country: "IN",
    /** Fallback search query for maps. */
    mapQuery: "Skilastra - AI Automation Coding Institute With Practical Intership, Dewas",
    /** Name of the Google Business listing. */
    googleListing: "Skilastra - AI Automation Coding Institute With Practical Intership [Dewas]",
    /** Exact Google Maps embed for the centre (supplied by the team). */
    mapEmbed:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1261.8109864557373!2d76.03457570300914!3d22.96795964278924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396317896e6e73d7%3A0xed5a3af769d20886!2sSkilastra%20-%20AI%20Automation%20Coding%20Institute%20With%20Practical%20Intership%20%5BDewas%5D!5e0!3m2!1sen!2sin!4v1791615623598!5m2!1sen!2sin",
    /** From the embed above — used in structured data. */
    geo: { lat: 22.96796, lng: 76.03458 },
  },
  /** Online status shown across the site. Flip `onlineProgramsLive` in flags when online batches open. */
  online: {
    label: "Online batches coming soon",
  },

  contact: {
    /** E.164 without spaces, e.g. "+919876543210". Used for tel: links. */
    phone: "+918305144924" as string | null,
    /** Display form, e.g. "+91 98765 43210". */
    phoneDisplay: "+91 83051 44924" as string | null,
    /** Digits only with country code, e.g. "919876543210". Used for wa.me links. */
    whatsapp: "918305144924" as string | null,
    email: null as string | null,
    /** Separate inbox for colleges/partners, falls back to `email`. */
    institutionsEmail: null as string | null,
    address: {
      line1: "Sendhav Building, Beema Road, opp. Pioneer Public School",
      line2: "Mukherjee Nagar, Raja Ram Nagar",
      city: "Dewas",
      state: "Madhya Pradesh",
      postalCode: "455001",
      mapUrl: "https://maps.app.goo.gl/iP8iq9qmwEeBXFiU7",
    } as null | {
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postalCode: string;
      mapUrl?: string;
    },
    hours: null as string | null,
  },

  social: [] as SocialLink[],

  /** Brand media. Replace the null values with files in /public/media. */
  media: {
    /** Square brand mark (transparent PNG). */
    logo: "/media/brand/skilastra-mark.png" as string | null,
    heroVideo: null as string | null, // e.g. "/media/hero/skilastra-hero.mp4"
    heroVideoWebm: null as string | null,
    heroPoster: null as string | null,
    ogImage: null as string | null,
  },

  /**
   * Founder. Name and photo supplied by the Skilastra team.
   * Add a LinkedIn URL / short bio when ready.
   */
  founder: {
    name: "Yash Shukla" as string | null,
    role: "Founder, Skilastra",
    image: "/media/team/founder.jpg",
    bio: null as string | null,
    linkedin: null as string | null,
  },

  /**
   * Co-founder. Name, role and photo supplied by the Skilastra team.
   * Add a LinkedIn URL / short bio when ready.
   */
  cofounder: {
    name: "Saloni Satpute",
    role: "Co-founder, Skilastra",
    focus: "Leads marketing and manages the lead team",
    image: "/media/team/saloni.jpg",
    bio: null as string | null,
    linkedin: null as string | null,
  },

  /**
   * Top announcement bar. null = derived automatically from program data
   * (open → "Applications open", upcoming → start date, otherwise "dates announced soon").
   * Set an object to override, or set `showAnnouncement: false` in flags to hide it.
   */
  announcement: null as null | { text: string; short?: string; cta: string; href: string },

  flags: {
    showAnnouncement: true,
    /** Online/hybrid programs are hidden from filters and copy until true. */
    onlineProgramsLive: false,
    /** Shows clearly-labelled sample projects/events/media so the structure is visible pre-launch. Set false at launch if no real content exists. */
    showSampleContent: true,
  },

  whatsappMessages: {
    general: "Hi Skilastra, I'd like to know more about Skilastra.",
    student: "Hi Skilastra, I want to know more about your offline cohorts in Dewas and the upcoming batches.",
    online: "Hi Skilastra, please add me to the waitlist for your online batches.",
    visit: "Hi Skilastra, I'd like to visit your Dewas centre and know about starting with the first month.",
    demo: "Hi Skilastra, I'd like to book a demo class. Which cohort demos are running, and when can I come?",
    firstMonth: "Hi Skilastra, I'd like to start with the first month. What's the first-month price, and when does the next batch start?",
    institution:
      "Hi Skilastra, we would like to discuss a workshop or technology session for our institution.",
    program: (name: string) =>
      `Hi Skilastra, I'd like to know more about the ${name} cohort at your Dewas centre — the next batch dates, the first-month price and how to enrol.`,
    event: (name: string) => `Hi Skilastra, I'd like to know more about ${name}.`,
    tank: "Hi Skilastra, I have an idea I'd like to pitch at Skilastra Tank. How do my team and I register?",
    build: "Hi Skilastra, I'd like to know about your hackathons, competitions and project-building activities.",
    community: "Hi Skilastra, I'd like to join the 404 Club.",
    talk: "Hi Skilastra, we'd like to invite Yash Shukla for a career / AI talk at our school or college.",
    partner: "Hi Skilastra, I'd like to bring Skilastra to my city as a partner. I can provide the infrastructure (space, systems and furniture).",
  },
} as const;

export type Site = typeof site;
