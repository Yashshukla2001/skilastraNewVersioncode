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
        a: "Tech skills. AI applications. Career preparation. A community to build with. Skilastra brings them together, starting in Dewas. Powered by Exsora.",
      },
      {
        q: "How do learning, projects and community connect?",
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
    title: "Skilastra Cohorts",
    items: [
      {
        q: "Where is the centre?",
        a: "First Floor, Sendhav Building, opposite Pioneer Public School, Dewas, Madhya Pradesh 455001. Open Monday to Sunday, 12 PM to 9 PM. Call or WhatsApp +91 83051 44924 before you come so the team can set aside time for you.",
      },
      {
        q: "What are the cohort timings?",
        a: "Most cohorts have weekday morning, weekday evening and weekend timings. Exact timings depend on the cohort, so ask us for the current ones.",
      },
      {
        q: "What are the payment options?",
        a: "The regular fee is ₹6,000 a month. Right now it is ₹2,500 a month (58% off). Prepay to pay less: 3 months ₹6,750 (₹2,250 a month), 6 months ₹12,000 (₹2,000 a month) or 12 months ₹21,600 (₹1,800 a month).",
      },
      {
        q: "Is ₹2,500 the full fee?",
        a: "₹2,500 covers one month (regular fee ₹6,000). Your total depends on how long you study and which payment plan you choose.",
      },
      {
        q: "Can I visit before I join?",
        a: "Yes. Book a campus visit: meet a mentor, see how learning works here and discuss your starting level, available sessions, time commitment and fees before you enrol.",
      },
      {
        q: "How do I find the right starting point?",
        a: "Tell us what you want to learn or build. Meet the team and discuss a suitable starting point, available sessions, time commitment and fees before you enrol.",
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
        a: "We have a computer lab at the centre, but your own laptop is better so you can keep building at home.",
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
        a: `No launch date is confirmed. In-person learning is available at ${atCentres()}. Register your interest on the Online page and we'll message you.`,
      },
    ],
  },
];

export const allFaqs = faqGroups.flatMap((g) => g.items);
