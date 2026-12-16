import type { PhotoKey, VideoKey } from "./stock";

/**
 * COMMUNITY + TALKS
 * -----------------
 * The 404 Club, Dewas's tech & AI community (open: members join by form, straight into the
 * WhatsApp group), and the career/AI talks
 * Yash Shukla gives at schools and colleges. Formats and intentions only: no member
 * counts, dates, partners or results are stated. Update as details are confirmed.
 */

export const community = {
  name: "404 Club",
  /** The club logo (square, dark background). */
  logo: "/media/club/404-club-logo.jpg",
  /** Shown as the page title. */
  headline: "Dewas’s First Tech & AI Community",
  status: "Now open",
  by: "Yash Shukla",
  intro:
    "Find people who share your interest in tech and something worth building together. Join 404 Club for meetups, events, free workshops and hackathons. Meet collaborators, share what you're working on, and get job openings and hiring alerts from the community. Membership is free and open to everyone.",
  /** "Hello, I'm…" name tags: who it's for. */
  tags: [
    "in 10th, picked maths",
    "in 12th, thinking engineering",
    "a 1st-year BTech student",
    "doing BCA",
    "in final year, job hunting",
    "a passout, figuring it out",
    "mechanical, moving to tech",
    "teaching myself to code",
    "building a startup",
    "just curious about AI",
    "a designer who codes a bit",
    "from commerce, love data",
  ],
  benefits: [
    { flap: "NETWORKING", line: "Meet students, developers, founders and mentors from Dewas and nearby." },
    { flap: "MEETUPS", line: "Offline evenings with talks, demos and plenty of time to just talk." },
    { flap: "HACKATHONS", line: "Team up and build something in a day or a weekend." },
    { flap: "PROJECTS", line: "Find people to build with, from side projects to real products." },
    { flap: "REFERRALS", line: "Members can share and get referrals for internships and jobs." },
    { flap: "OPPORTUNITIES", line: "Internships, freelance work and openings shared in one place." },
    { flap: "STARTUPS", line: "Find co-founders, test ideas and pitch at Skilastra Tank." },
    { flap: "MENTORS", line: "People a few steps ahead who can tell you what actually worked." },
  ],
  promise:
    "For students, developers, creators, working professionals and founders interested in technology. You can explore the community without enrolling in paid learning at Skilastra.",
};

/**
 * The club's WhatsApp group invite (a chat.whatsapp.com link), read from
 * NEXT_PUBLIC_CLUB_WHATSAPP_URL. Only a real invite link is used. Until it is set, the join form
 * opens a WhatsApp chat with the Skilastra team with the member's details filled in instead.
 */
export const clubGroupUrl: string | null = (() => {
  const u = process.env.NEXT_PUBLIC_CLUB_WHATSAPP_URL?.trim();
  return u && /^https:\/\/chat\.whatsapp\.com\/[A-Za-z0-9_-]+/.test(u) ? u : null;
})();

/** Who joins: the "I am…" choices on the join form. */
export const clubRoles = [
  "School student (class 9 to 12)",
  "College student",
  "Passout or job-seeker",
  "Working professional",
  "Founder or building something",
  "Just curious",
];

/** What members can ask for: the "I'm here for…" chips. */
export const clubInterests = ["Meetups", "Hackathons", "Projects", "Referrals and jobs", "Startups and Tank", "Mentors"];

export const talks = {
  title: "Talks for schools and colleges",
  by: "Yash Shukla",
  intro:
    "Invite Yash Shukla for a conversation about AI, technology careers and building useful skills. We plan the session around your students' stage and questions, with practical examples and time for discussion.",
  /** Talk topics. Not a sequence. */
  topics: [
    { title: "Career clarity in tech", body: "What developers, data analysts, AI engineers, designers and founders actually do, and how people get there." },
    { title: "AI and your future", body: "What AI can and can't do today, which jobs it changes, and the skills that will still matter." },
    { title: "After 10th and 12th", body: "Maths or not, BCA vs BTech vs diploma, and how to pick without guessing." },
    { title: "Making the most of college", body: "For BCA and BTech students: projects, internships, coding practice and what to start in first year." },
    { title: "Yash's journey", body: "The story behind starting Skilastra in Dewas, and what he learned along the way." },
    { title: "Decisions, ownership and execution", body: "Dealing with doubt, comparison and pressure, and building habits that last longer than a motivational video." },
    { title: "Hands-on tech sessions", body: "Live demos and short build-alongs: a website, an AI tool or a small app, made in front of the students." },
    { title: "Seminars for faculty", body: "How AI tools are changing teaching and what students now need from their institution." },
  ],
  formats: [
    { name: "School assembly talk", length: "30 to 45 minutes" },
    { name: "Classroom session", length: "One period or two" },
    { name: "College seminar", length: "1 to 2 hours" },
    { name: "Auditorium lecture", length: "For large groups" },
    { name: "Talk plus workshop", length: "Half day" },
  ],
  audiences: ["Class 9 to 12 students", "Parents and teachers", "BCA, BTech and diploma students", "Students from any stream", "Placement cells and clubs"],
  steps: [
    { title: "Tell us about your students", body: "Which classes or years, roughly how many, and what you'd like them to come away with." },
    { title: "Pick a topic and a date", body: "We suggest the right talk and format, and agree a date that fits your timetable." },
    { title: "Yash comes to you", body: "The session runs at your school or college, with time for questions at the end." },
  ],
  photo: "projectorRoom" as PhotoKey,
  video: "presentation" as VideoKey,
};
