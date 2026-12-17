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
  positioning: "India’s First Tech, AI & Career Ecosystem",
  poweredBy: "Exsora",
  /** Exsora's infinity mark (transparent PNG, 320×212). */
  poweredByLogo: "/media/brand/exsora-mark.png",
  poweredByUrl: null as string | null,
  /**
   * The brand in one line: where Skilastra is going, with Dewas as where it started. Brand
   * lines (who we are) use this; lines about where you can study today use lib/where.ts.
   */
  ambition: "Building India's tech, AI and career ecosystem, starting in Dewas.",
  description:
    "Skilastra connects technology learning, AI, career preparation and people who build. Learn at our Dewas centre, join 404 Club or bring Skilastra to your school or college.",
  /** The short version for search results and link previews (about 155 characters). */
  seoDescription:
    "Explore coding, AI and career preparation at Skilastra in Dewas. Meet mentors, build projects, join 404 Club or discuss a school partnership.",
  mission:
    "Make technology skills, career guidance and opportunities accessible through learning, building and collaboration.",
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
    label: "Interested in online learning? Register your interest.",
  },

  contact: {
    /** E.164 without spaces, e.g. "+919876543210". Used for tel: links. */
    phone: "+918305144924" as string | null,
    /** Display form, e.g. "+91 98765 43210". */
    phoneDisplay: "+91 83051 44924" as string | null,
    /** Digits only with country code, e.g. "919876543210". Used for wa.me links. */
    whatsapp: "918305144924" as string | null,
    email: "teamskilastra@gmail.com" as string | null,
    /** Separate inbox for colleges/partners, falls back to `email`. */
    institutionsEmail: "teamskilastra@gmail.com" as string | null,
    address: {
      line1: "First Floor, Sendhav Building",
      line2: "Opposite Pioneer Public School",
      city: "Dewas",
      state: "Madhya Pradesh",
      postalCode: "455001",
      mapUrl: "https://maps.app.goo.gl/PZ9nurbBnTAtuE6d6?g_st=ic",
    } as null | {
      line1: string;
      line2?: string;
      city: string;
      state: string;
      postalCode: string;
      mapUrl?: string;
    },
    hours: "Monday to Sunday, 12 PM to 9 PM" as string | null,
  },

  social: [
    { platform: "instagram", label: "Instagram", href: "https://www.instagram.com/skilastra.in" },
    { platform: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/skillastra/" },
  ] as SocialLink[],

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
    role: "Founder",
    /** Cut-out portraits (transparent PNG); frames put the brand gradient behind them. */
    image: "/media/team/yash-suit.png",
    /** The same portrait with its original background, for the About page team cards. */
    photo: "/media/team/yash-suit-photo.jpg",
    imageAlt: "/media/team/yash-coat.png",
    bio: "Yash Shukla founded Skilastra in Dewas to bring practical technology learning and career guidance to students." as string | null,
    linkedin: "https://www.linkedin.com/in/yash-shukla24" as string | null,
    instagram: "https://www.instagram.com/yash_shukla.in/" as string | null,
  },

  /**
   * Co-founder. Name, role and photo supplied by the Skilastra team.
   * Add a LinkedIn URL / short bio when ready.
   */
  cofounder: {
    name: "Saloni Satpute",
    role: "Co-founder",
    focus: "Leads marketing and team coordination",
    image: "/media/team/saloni-satpute.png",
    /** The same portrait with its original background, for the About page team cards. */
    photo: "/media/team/saloni-satpute-photo.jpg",
    bio: "Saloni Satpute is the co-founder of Skilastra and leads marketing and team coordination." as string | null,
    linkedin: "https://www.linkedin.com/in/saloni-satpute26" as string | null,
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
    /** Shows entries marked `sample`. Kept off: the site shows only Skilastra's own content. */
    showSampleContent: false,
  },

  whatsappMessages: {
    general: "Hi Skilastra, I'd like to know more about Skilastra.",
    student: "Hi Skilastra, I’d like to explore your in-person cohorts in Dewas.",
    online: "Hi Skilastra, I'm interested in online learning. Please let me know when it's available.",
    visit: "Hi Skilastra, I'd like to visit your Dewas campus. Please help me schedule a visit.",
    consultation: "Hi Skilastra, I'd like to book my free first career consultation. Please share a suitable time.",
    demo: "Hi Skilastra, I'd like to visit your Dewas campus. Please help me schedule a visit.",
    firstMonth: "Hi Skilastra, which payment plans are available for the cohort I want to join?",
    institution:
      "Hi Skilastra, we would like to discuss a workshop or technology session for our institution.",
    program: (name: string) =>
      `Hi Skilastra, I'd like to know more about the ${name} cohort at your Dewas centre: the next batch dates, the payment plans and how to enrol.`,
    event: (name: string) => `Hi Skilastra, I'd like to know more about ${name}.`,
    tank: "Hi Skilastra, I have an idea I'd like to pitch at Skilastra Tank. How do my team and I register?",
    build: "Hi Skilastra, I'd like to know about your hackathons, competitions and project-building activities.",
    community: "Hi Skilastra, I have a question about 404 Club.",
    talk: "Hi Skilastra, we'd like to invite Yash Shukla for a career / AI talk at our school or college.",
    partner: "Hi Skilastra, I'd like to bring Skilastra to my city as a partner. I can provide the infrastructure (space, systems and furniture).",
  },
} as const;

export type Site = typeof site;
