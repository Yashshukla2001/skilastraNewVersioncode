import type { FAQGroup } from "./types";
import { atCentres } from "@/lib/where";

/**
 * FAQs. Answers only state what the team has confirmed; anything that varies
 * (exact timings, final fees) points people to ask. Edit freely.
 */
export const faqGroups: FAQGroup[] = [
  {
    id: "about",
    title: "About Skilastra",
    items: [
      {
        q: "What is Skilastra?",
        a: "A tech, AI and marketing startup ecosystem for India's cities, starting with Dewas, Madhya Pradesh, where our first centre is open. You learn coding, web development, DSA, data, AI and digital marketing by building, with mentors in the room, and take ideas further through hackathons, startup builds and Skilastra Tank. Skilastra is powered by Exsora.",
      },
      {
        q: "How is this different from regular coaching?",
        a: "Most of the class time goes on writing code, not listening. A topic is explained briefly, then you build it on your own laptop while the mentor helps. Each module ends with a small project, so after a few months you have work you can actually show.",
      },
      {
        q: "I'm not from a CS background. Can I still join?",
        a: "Yes. Cohorts like C, Python, Web Development and Data Analytics start from zero. Each cohort page lists what you need to know before starting, and we'll tell you honestly if a cohort isn't the right first step.",
      },
      {
        q: "Who can join?",
        a: "School students (with a parent or guardian), college students, graduates and working people. Each cohort page says who it suits best.",
      },
    ],
  },
  {
    id: "programs",
    title: "Cohorts, fees and timings",
    items: [
      {
        q: "Where is the centre?",
        a: "Our first centre is in Dewas, Madhya Pradesh, and classes there are offline, in person. Call or WhatsApp +91 83051 44924 and we'll share directions; the full address is on the contact page. Call before you come so someone is free to show you around.",
      },
      {
        q: "What are the batch timings?",
        a: "Most cohorts have weekday morning, weekday evening and weekend batches. Exact timings depend on the batch, so ask us for the current ones.",
      },
      {
        q: "How much are the fees?",
        a: "Every cohort page shows its fee. The fees are indicative for now; we confirm the final amount, and whether you can pay in instalments, before you pay anything.",
      },
      {
        q: "Do you offer a demo class?",
        a: "Yes. Book your demo first and see how we teach. If it feels right, start with one full month of real classes at a very affordable first-month price, then carry on with the cohort. Visit the centre, call or WhatsApp us for demo timings and the price.",
      },
      {
        q: "What does the first month cost?",
        a: "It's kept very affordable on purpose, so that starting is an easy decision. We share the first-month price, along with the next batch dates, when you visit, call or WhatsApp us.",
      },
      {
        q: "Is it only classes, or are there hackathons and competitions too?",
        a: "There's more than classes. We run hackathons, coding competitions, startup-build projects, idea-pitching practice and Skilastra Tank, our own pitch event where student teams pitch an idea or product to a panel. Ask us what's coming up next.",
      },
      {
        q: "What is Skilastra Tank?",
        a: "Our pitch event. Student teams build a prototype or demo, prepare a short pitch with mentors, then present it on stage to a panel of mentors and guests who ask the questions an investor would. You come away with honest feedback.",
      },
      {
        q: "Do cohorts include a practical internship?",
        a: "Many cohorts end with internship-style project work: you build something for a real or realistic business problem, document it and present it. It's hands-on experience. It isn't a job offer or a paid internship unless we say so in writing.",
      },
      {
        q: "Do I need my own laptop?",
        a: "It helps, because you can keep practising at home. If you don't have one yet, ask us before you join and we'll tell you what's possible at the centre.",
      },
      {
        q: "Do you promise placements?",
        a: "No. We help with projects, resumes, mock interviews and referrals where we can, but we don't guarantee jobs or salaries. Be careful of anyone who does.",
      },
    ],
  },
  {
    id: "institutions",
    title: "Colleges and online",
    items: [
      {
        q: "Do you run workshops at colleges and schools?",
        a: "Yes. Coding, AI, web development and DSA workshops, seminars and hackathons for colleges, schools and student clubs in and around Dewas. Use the institutions page to plan one with us.",
      },
      {
        q: "Will there be online classes?",
        a: `Yes, they're being planned. Until then every cohort runs in person at ${atCentres()}. Join the online waitlist and we'll message you when the first batch opens.`,
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
