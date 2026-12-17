import type { Engagement, TeamMember, Testimonial } from "./types";
import type { PhotoKey, VideoKey } from "./stock";

/** Philosophy statements for the home kinetic sequence. */
export const philosophy = [
  {
    line: "Less watching. More building.",
    body: "Recorded lectures teach you what something is. Building it teaches you how it works, and where it breaks.",
  },
  {
    line: "Real work over assignments.",
    body: "Problems with messy requirements, teammates and deadlines — the kind you'll meet after the classroom.",
  },
  {
    line: "Skills that move beyond screens.",
    body: "Explaining your thinking, working in a team, taking feedback. The parts no tutorial covers.",
  },
  {
    line: "Learn it. Build it. Show it.",
    body: "Every stretch of learning ends with something you made and can put in front of people.",
  },
];

/** The builder journey — a genuine sequence. No outcome is guaranteed. */
export const journey = [
  {
    title: "Discover",
    body: "Talk to the team, explore the pathways and find the cohort that matches where you are now.",
    detail: ["Conversation about your goals", "Program fit and prerequisites", "Clear schedule and fee details"],
  },
  {
    title: "Learn by doing",
    body: "Concepts are introduced and immediately applied. You write the code, not just watch it written.",
    detail: ["In-person guided sessions", "Short build exercises", "Help when you're stuck"],
  },
  {
    title: "Build projects",
    body: "Exercises grow into projects with real scope, trade-offs and decisions you have to defend.",
    detail: ["Scoped project briefs", "Milestones and check-ins", "Feedback on your code"],
  },
  {
    title: "Collaborate",
    body: "Work in teams the way engineers do — splitting work, reviewing each other and shipping together.",
    detail: ["Team builds", "Git workflows and reviews", "Peer explanation"],
  },
  {
    title: "Showcase",
    body: "Present what you built to mentors and peers, and turn it into a portfolio piece you can share.",
    detail: ["Demo sessions", "Project write-ups", "Portfolio links"],
  },
  {
    title: "Prepare for opportunities",
    body: "Walk into internships, interviews, freelance work or your own idea with evidence of what you can do.",
    detail: ["Portfolio review", "Interview-style practice", "Guidance on next steps"],
  },
];

/** "Built for the real world" — practical advantages, no outcome claims. */
export const advantages = [
  { title: "Guided implementation", body: "Mentors work alongside you while you build, so mistakes become lessons instead of dead ends." },
  { title: "Collaboration", body: "Team projects teach how to divide work, communicate and review each other's code." },
  { title: "Problem-solving", body: "Open-ended problems build the habit of breaking things down and testing your assumptions." },
  { title: "Feedback loops", body: "Regular reviews show you what to improve while it still matters." },
  { title: "Portfolio development", body: "You leave with projects, write-ups and links that show what you can actually do." },
  { title: "Industry exposure", body: "Sessions and interactions that show how technology work happens outside a classroom." },
];

/** Institutional engagements. */
export const engagements: Engagement[] = [
  { slug: "career-ai-talk", title: "Career clarity & AI talk by Yash Shukla", summary: "Tech careers, AI and the future, options after 10th and 12th, Yash's journey and motivation, for schools and colleges.", formats: ["Assembly talk", "Seminar", "Lecture"], bestFor: "Class 9 to 12, BCA, BTech, any stream" },
  { slug: "genai-workshop", title: "AI & generative AI workshops", summary: "Hands-on introductions to using AI tools and building simple AI-powered applications.", formats: ["Half-day", "Full-day", "Multi-day"], bestFor: "Any discipline, all years" },
  { slug: "coding-sessions", title: "Coding & software development", summary: "Practical programming sessions built around a small, finishable project.", formats: ["Workshop", "Bootcamp"], bestFor: "Beginners to intermediate" },
  { slug: "web-dev", title: "Web development workshops", summary: "From a blank page to a deployed site, with modern front-end and back-end basics.", formats: ["Workshop", "Bootcamp"], bestFor: "Students starting with web" },
  { slug: "dsa-sessions", title: "Data structures & algorithms", summary: "Problem-solving sessions that build interview and engineering fundamentals.", formats: ["Session series", "Bootcamp"], bestFor: "Pre-final and final year" },
  { slug: "career-awareness", title: "Technology career awareness", summary: "What roles exist in tech, what they involve day to day, and how to prepare for them.", formats: ["Seminar", "Talk"], bestFor: "Large audiences, early years" },
  { slug: "innovation-challenge", title: "Innovation challenges", summary: "Structured idea challenges where teams frame a problem and pitch a solution.", formats: ["One-day", "Multi-week"], bestFor: "Clubs and E-cells" },
  { slug: "hackathons", title: "Hackathons", summary: "Planned and run end to end: problem statements, mentoring, judging and demos.", formats: ["24–48 hours", "Weekend"], bestFor: "Tech fests and clubs" },
  { slug: "bootcamps", title: "Practical technology bootcamps", summary: "Intensive multi-day programs where every participant builds and presents a project.", formats: ["3–10 days"], bestFor: "Departments and placement cells" },
  { slug: "custom", title: "Ongoing campus technology partnerships", summary: "Mentors, practical work, assessments and lab operations, managed by Skilastra across the academic year.", formats: ["Any"], bestFor: "Specific institutional needs" },
];

export const collaborationSteps = [
  { title: "Understand your students and resources", body: "Which year, which branch, roughly how many, and what you'd like them to come away with." },
  { title: "Agree the scope and responsibilities", body: "A single workshop, a series, a seminar or a hackathon, and how long it should be." },
  { title: "Plan mentors, activities and assessment", body: "Topics, difficulty, software to install and what to bring, shaped around your cohort." },
  { title: "Deliver on your campus", body: "Our team delivers on your campus, using the computers and lab your institution provides." },
  { title: "Review progress with your team", body: "We review student progress with you and agree the next step." },
];

export const institutionTypes = [
  "Engineering college",
  "University",
  "Arts / science / commerce college",
  "School",
  "Training institution",
  "Student club or community",
  "Other educational organisation",
];

/** Team — add members with their consent. Section is hidden when empty. */
export const team: TeamMember[] = [];

/** Testimonials — only with written consent. Component renders nothing when empty. */
export const testimonials: Testimonial[] = [];

/**
 * Practical learning outside the regular class: shown on the homepage, About and Experiences.
 * Formats only; no dates, prizes or results are stated. Edit freely.
 */
export interface BeyondItem {
  slug: string;
  title: string;
  /** One-line hook shown big on the poster. */
  line: string;
  body: string;
  bits: string[];
  photo: PhotoKey;
  video?: VideoKey;
  tone: "screen" | "paper" | "sticky";
}

export const beyondClass: BeyondItem[] = [
  {
    slug: "hackathons",
    title: "Hackathons",
    line: "Build it before the clock runs out.",
    body: "Teams get a problem statement, mentors walk the floor, and it all ends in a demo to the judges. We run them at the centre and at colleges.",
    bits: ["Team problem statements", "Mentors on the floor", "Demos and judging"],
    photo: "contestDesks",
    video: "coffeeDev",
    tone: "screen",
  },
  {
    slug: "startup-build",
    title: "Startup build",
    line: "From an idea to something people can use.",
    body: "Pick a real problem, talk to the people who have it, then build and test a first version with mentor check-ins along the way.",
    bits: ["Find a real problem", "Build a first version", "Test it with users"],
    photo: "stickyNotes",
    tone: "paper",
  },
  {
    slug: "idea-pitching",
    title: "Idea pitching",
    line: "Three minutes. Then the questions.",
    body: "Practice sessions on framing a problem, making a simple pitch deck and answering hard questions. Good preparation for Skilastra Tank, and for interviews.",
    bits: ["Frame the problem", "A short, clear deck", "Handle tough questions"],
    photo: "projectorRoom",
    video: "presentation",
    tone: "screen",
  },
  {
    slug: "real-projects",
    title: "Real project building",
    line: "Real requirements. Real deadlines.",
    body: "Live-style briefs with messy requirements, deadlines and code reviews, the way work actually happens in a team.",
    bits: ["Briefs, not exercises", "Git and code reviews", "Ship and present"],
    photo: "pairCoding",
    tone: "sticky",
  },
  {
    slug: "competitions",
    title: "Coding competitions",
    line: "Timed. Ranked. Then explained.",
    body: "Contests on the patterns from our DSA sheet, with a walkthrough of the solutions afterwards so everyone learns from them.",
    bits: ["DSA and problem solving", "Cohort leaderboard", "Solution walkthroughs"],
    photo: "codeText",
    video: "codeScreen",
    tone: "screen",
  },
];

/** Skilastra Tank: our pitch event. Format only; confirm details before each edition. */
export const tank = {
  name: "Skilastra Tank",
  line: "Give your idea a proper hearing.",
  /** The trailer's title cards, one per shot. Keep them true to the format (no pitch length,
   *  prizes or dates until they're confirmed for an edition). */
  cards: ["Your idea.", "One stage.", "Real questions."],
  body: "Skilastra Tank brings the pitch-room experience to learning: explain the problem, demonstrate your idea and answer questions. Contact the team for confirmed event details and participation requirements.",
  steps: [
    { title: "Register your team and idea", body: "Tell us the problem you want to solve and who is on the team." },
    { title: "Build and practise with mentors", body: "Make a prototype or a clear demo, and a short pitch. Mentors help you sharpen both." },
    { title: "Pitch on stage", body: "Present to the panel, take their questions and hear what they really think." },
  ],
};
