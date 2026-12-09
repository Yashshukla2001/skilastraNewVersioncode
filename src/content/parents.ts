import type { PhotoKey, VideoKey } from "./stock";
import { atCentres } from "@/lib/where";

/**
 * PARENTS PAGE (/parents). English, with a few Hindi words used as handwritten accents.
 * Every statement here comes from facts already on the site (site.ts, programs.ts, the terms
 * and the privacy policy). If a policy changes there, change it here too. Don't add promises
 * (safety measures, progress reports, pick-up/drop) unless the team confirms them.
 */

export const parents = {
  title: "For parents",
  /** Handwritten accent next to the title. */
  note: "माता-पिता के लिए",
  intro:
    "Skilastra is a tech, AI and marketing startup ecosystem, with its first centre in Dewas. Your child learns by building real projects, with mentors in the room. Here's what parents usually want to know before paying a fee.",
  letter: {
    greeting: "नमस्ते,",
    body: [
      "We know you want to be sure before you spend on your child's learning.",
      "So there are no big claims on this page: no fake reviews, no invented numbers, no ‘100% job’ promises. Just clear answers.",
      "And one suggestion: book a demo class first, then let your child try one full month before you commit. We keep the first month very affordable for exactly that reason.",
    ],
    signoff: "Team Skilastra, Dewas",
  },

  firstQuestions: {
    kicker: "सीधी बात",
    title: "Six things parents ask first",
  },

  steps: {
    title: "From the first visit to the certificate",
    items: [
      {
        title: "Visit with your child",
        body: "See the centre, meet a mentor and ask anything. Book a demo class for your child, and we'll explain how the first month works and share its price.",
        video: "campusWalk" as VideoKey,
        photo: "campusGroup" as PhotoKey,
      },
      {
        title: "The first month, then enrolment",
        body: "Your child starts with one month in a real batch, at a very affordable price, so you can see how it's going before deciding on the full cohort. For under-18s, a parent or guardian completes enrolment and agrees to the terms.",
        video: "studying" as VideoKey,
        photo: "classroomLaptop" as PhotoKey,
      },
      {
        title: "Building, every day",
        body: "A mentor in the room, coding from the first class, a project at the end of every module, and notes and practice sheets for every session.",
        video: "classroomTeam" as VideoKey,
        photo: "computerLab" as PhotoKey,
      },
      {
        title: "Demo day and certificate",
        body: "Your child presents their project to the batch at a demo day, and gets a certificate of completion after meeting the cohort criteria (attendance, assignments, final project).",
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
        title: "Nothing goes online without you",
        body: "We ask your permission before showing your child's project on our website or social media, and take it down whenever you ask.",
      },
      {
        icon: "shield",
        title: "Rules at the centre",
        body: "Everyone at the centre follows mentors' and staff's safety and timing instructions. It's part of our terms.",
      },
      {
        icon: "badge",
        title: "No false promises",
        body: "There are no fake reviews, invented placement numbers or ‘100% job’ claims anywhere on this site.",
      },
    ],
  },

  ask: {
    title: "Questions to ask when you visit",
    note: "Ask us these, and ask any other place you're considering. A good one won't mind answering.",
    questions: [
      "Who will teach, and what's their experience?",
      "How many students are in a batch?",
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
      a: "Notes and practice material are shared for every session, and mentors help catch up. The exact options for your batch are explained at enrolment.",
    },
    {
      q: "Can we pay the fee in instalments?",
      a: "Payment options, including instalments where available, are confirmed by the team at enrolment. The refund policy is given in writing before you pay.",
    },
    {
      q: "Can our child try it before we commit?",
      a: "Yes. Book a demo class first. If your child enjoys it, they can start with one month of real classes, which shows whether they keep up. The first month comes at a very affordable price. Call or WhatsApp us for the demo timings and the price.",
    },
    {
      q: "Are there online classes?",
      a: `Not yet. Every cohort currently runs in person at ${atCentres()}. Online batches are being planned.`,
    },
  ],
};
