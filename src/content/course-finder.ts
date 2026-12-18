/**
 * COURSE FINDER: the five questions and how each answer leans towards cohorts.
 * Scoring lives in lib/course-finder.ts. Edit the weights here if the team's advice changes;
 * a cohort slug that no longer exists is simply ignored.
 */

export type Who = "school" | "senior" | "college" | "graduate" | "working";
export type Experience = "none" | "little" | "some";
export type Goal = "office" | "basics" | "start" | "web" | "interview" | "data" | "ai" | "security" | "design" | "grow" | "content" | "english";
export type Time = "short" | "medium" | "long" | "fulltime";
export type Budget = "b10" | "b20" | "b40" | "b60" | "any";

export type Answers = { who: Who; experience: Experience; goal: Goal; time: Time; budget: Budget };
export type QuestionId = keyof Answers;

export interface FinderOption<V extends string = string> {
  value: V;
  label: string;
  /** Wording used inside the WhatsApp message. */
  says: string;
}

export interface FinderQuestion {
  id: QuestionId;
  /** Asked of the learner themselves. */
  self: string;
  /** Asked of a parent answering for their child. */
  child: string;
  hint?: string;
  options: FinderOption[];
}

export const finderQuestions: FinderQuestion[] = [
  {
    id: "who",
    self: "Where are you right now?",
    child: "Where is your child right now?",
    options: [
      { value: "school", label: "In school, Class 6 to 10", says: "in school (Class 6 to 10)" },
      { value: "senior", label: "In Class 11 or 12", says: "in Class 11 or 12" },
      { value: "college", label: "In college: BCA, BTech, BSc, any degree", says: "in college" },
      { value: "graduate", label: "Finished studies, looking for a job", says: "a graduate looking for a job" },
      { value: "working", label: "Working, want to upskill or switch", says: "working and looking to upskill" },
    ],
  },
  {
    id: "experience",
    self: "Have you written code before?",
    child: "Has your child written code before?",
    options: [
      { value: "none", label: "Never. Starting from zero", says: "new to coding" },
      { value: "little", label: "A little: school basics or some YouTube", says: "a little familiar with coding" },
      { value: "some", label: "Yes, comfortable in at least one language", says: "comfortable in one language" },
    ],
  },
  {
    id: "goal",
    self: "Which of these sounds most exciting?",
    child: "Which of these sounds most like your child?",
    hint: "Pick the one that comes closest. You can change it later.",
    options: [
      { value: "office", label: "Office job skills: Excel, Tally, typing, data entry", says: "looking for office job skills" },
      { value: "basics", label: "Get comfortable with computers, MS Office and AI tools", says: "keen to learn computers and AI tools" },
      { value: "start", label: "Just start coding properly", says: "keen to start coding properly" },
      { value: "web", label: "Make websites and apps", says: "interested in making websites and apps" },
      { value: "interview", label: "Crack coding interviews and placements", says: "preparing for coding interviews" },
      { value: "data", label: "Work with data, Excel and dashboards", says: "interested in data and dashboards" },
      { value: "ai", label: "Build things with AI", says: "interested in building with AI" },
      { value: "security", label: "Cyber security", says: "interested in cyber security" },
      { value: "design", label: "Design apps and websites (UI/UX)", says: "interested in UI/UX design" },
      { value: "grow", label: "Marketing and growing things online", says: "interested in digital marketing" },
      { value: "content", label: "Make videos and content", says: "interested in content creation and video" },
      { value: "english", label: "Speak English confidently and clear interviews", says: "keen to improve English and communication" },
    ],
  },
  {
    id: "time",
    self: "How long can you commit?",
    child: "How long can your child commit?",
    hint: "Most cohorts are about 2 hours a day, weekdays or weekends.",
    options: [
      { value: "short", label: "Up to 6 months", says: "up to 6 months" },
      { value: "medium", label: "7 to 8 months", says: "7 to 8 months" },
      { value: "long", label: "9 to 10 months, to go deep", says: "9 to 10 months" },
    ],
  },
  {
    id: "budget",
    self: "How would you like to pay?",
    child: "How would you like to pay?",
    hint: "Every cohort is ₹2,500 a month, down from ₹6,000. Prepaying for 12 months brings it to ₹1,800 a month.",
    options: [
      { value: "b10", label: "Monthly, ₹2,500 a month (was ₹6,000)", says: "monthly payments" },
      { value: "b60", label: "Prepay 12 months, ₹21,600 (was ₹72,000)", says: "prepaying for 12 months" },
      { value: "any", label: "Not sure yet", says: "not sure yet" },
    ],
  },
];

/** How strongly each goal points at each cohort (slug → weight). */
export const goalWeights: Record<Goal, Record<string, number>> = {
  office: { tally: 22, "advanced-excel": 22, "ms-office": 20, "office-automation": 20, "data-entry": 18, "hindi-english-typing": 18 },
  basics: { "computer-ai-productivity": 26, "basic-computer-applications": 24, "ai-tools": 18, "ms-office": 14, "english-communication": 8 },
  start: { "programming-dsa-placement": 22, "full-stack": 16, "ai-agentic-ai": 10 },
  web: { "full-stack": 26, "ui-ux-design": 12, "ai-agentic-ai": 8 },
  interview: { "programming-dsa-placement": 26, "english-communication": 14 },
  data: { "data-science-ml": 26, "advanced-excel": 18, "computer-ai-productivity": 8 },
  ai: { "ai-agentic-ai": 26, "ai-tools": 16, "data-science-ml": 14 },
  security: { "cyber-security": 26 },
  design: { "ui-ux-design": 26, "graphic-designing": 22, "content-creation": 10 },
  grow: { "digital-marketing": 26, "digital-marketing-course": 20, "content-creation": 12 },
  content: { "content-creation": 26, "digital-marketing": 12 },
  english: { "english-communication": 26 },
};

export const budgetMax: Record<Budget, number | null> = { b10: 10000, b20: 20000, b40: 40000, b60: null, any: null };
