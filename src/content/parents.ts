import type { PhotoKey, VideoKey } from "./stock";
import { atCentres } from "@/lib/where";

/**
 * PARENTS PAGE (/parents). English, with a few Hindi words used as handwritten accents.
 * Every statement here comes from facts already on the site (site.ts, programs.ts, the terms
 * and the privacy policy). If a policy changes there, change it here too. Don't add promises
 * (safety measures, progress reports, pick-up/drop) unless the team confirms them.
 */

export const parents = {
  title: "Know what your child is working towards.",
  /** Handwritten accent next to the title. */
  note: "माता-पिता के लिए",
  intro:
    "Skilastra is a tech, AI and marketing startup ecosystem, with its first centre in Dewas. Your child learns by building real projects, with mentors in the room. Here's what parents usually want to know before paying a fee.",
  letter: {
    greeting: "नमस्ते,",
    body: [
      "Ask what your child will learn, who will guide them and how their progress will be reviewed. Understand the commitment before making a decision.",
      "Discuss your child's interests and starting point with the team. Ask to see the learning environment and examples of actual work.",
      "Visit with your child. Confirm the learning plan, session schedule, fees and support before enrolling.",
    ],
    signoff: "Team Skilastra, Dewas",
  },

  firstQuestions: {
    kicker: "सीधी बात",
    title: "Six things parents ask first",
  },

  steps: {
    title: "From first conversation to visible progress",
    items: [
      {
        title: "Understand your child's starting point",
        body: "Visit the centre with your child, meet a mentor and talk through their interests, current level and goals.",
        video: "campusWalk" as VideoKey,
        photo: "campusGroup" as PhotoKey,
      },
      {
        title: "Agree the plan and commitment",
        body: "Confirm the learning plan, session schedule, fees and support before enrolling. For under-18s, a parent or guardian completes enrolment and agrees to the terms.",
        video: "studying" as VideoKey,
        photo: "classroomLaptop" as PhotoKey,
      },
      {
        title: "Learn, practise and review work",
        body: "A mentor in the room, coding from the first class, a project at the end of every module, and notes and practice sheets for every session.",
        video: "classroomTeam" as VideoKey,
        photo: "computerLab" as PhotoKey,
      },
      {
        title: "Certificate",
        body: "Certificates are issued by Skilastra. Eligibility requires at least 90% attendance, project completion and completion of the required assessment.",
        video: "presentation" as VideoKey,
        photo: "laptopsRoom" as PhotoKey,
      },
    ],
  },

  trust: {
    title: "Trust and safety",
    items: [
      {
        icon: "lock",
        title: "Your child's details stay protected",
        body: "For anyone under 18, we collect details only with a parent's or guardian's consent, and never use them for tracking or advertising.",
      },
      {
        icon: "eye",
        title: "Student media requires consent",
        body: "We ask your permission before showing your child's project on our website or social media, and take it down whenever you ask.",
      },
      {
        icon: "shield",
        title: "Rules at the centre",
        body: "Everyone at the centre follows mentors' and staff's safety and timing instructions. It's part of our terms.",
      },
      {
        icon: "badge",
        title: "Clear expectations",
        body: "There are no fake reviews, invented placement numbers or ‘100% job’ claims anywhere on this site.",
      },
    ],
  },

  ask: {
    title: "Questions to ask when you visit",
    note: "Use these questions when you visit Skilastra or compare learning options. Ask for examples, schedules and written terms.",
    questions: [
      "Who will teach, and what's their experience?",
      "How many students are in a cohort?",
      "How will we know how our child is doing?",
      "What happens if a class is missed?",
      "What's the final fee, and can we pay in instalments?",
      "What's the refund policy? Can we have it in writing?",
      "Does our child need their own laptop?",
      "What will our child be able to build by the end?",
    ],
    signature: "अभिभावक के हस्ताक्षर",
    messageIntro: "Hi Skilastra, before enrolling our child we'd like to know:",
  },

  whatsapp: "Hi Skilastra, I'd like to know about your cohorts for my child.",

  faqs: [
    {
      q: "My child isn't from a computer science background. Can they still learn?",
      a: "Yes. Beginner cohorts start from zero. Each cohort page lists what's needed before starting, and if needed we'll suggest a foundation cohort first.",
    },
    {
      q: "Is a laptop necessary?",
      a: "A laptop is recommended so your child can practise at home too. If you don't have one yet, talk to us before enrolling and we'll suggest options.",
    },
    {
      q: "What if a class is missed?",
      a: "Notes and practice material are shared for every session, and mentors help catch up. The exact options for your cohort are explained at enrolment.",
    },
    {
      q: "Can we pay the fee in instalments?",
      a: "Payment options, including instalments where available, are confirmed by the team at enrolment. The refund policy is given in writing before you pay.",
    },
    {
      q: "Can our child try it before we commit?",
      a: "Yes. Visit the centre with your child first, meet a mentor and see how learning works here before you decide. Call or WhatsApp us for the demo timings and the price.",
    },
    {
      q: "Are there online classes?",
      a: `Not yet. Every cohort currently runs in person at ${atCentres()}. Online cohorts are being planned.`,
    },
  ],
};
