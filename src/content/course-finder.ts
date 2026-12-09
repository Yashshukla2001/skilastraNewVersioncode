/**
 * COURSE FINDER: the five questions and how each answer leans towards cohorts.
 * Scoring lives in lib/course-finder.ts. Edit the weights here if the team's advice changes;
 * a cohort slug that no longer exists is simply ignored.
 */

export type Who = "school" | "senior" | "college" | "graduate" | "working";
export type Experience = "none" | "little" | "some";
export type Goal = "start" | "web" | "interview" | "data" | "ai" | "security" | "startup" | "grow";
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
      { value: "start", label: "Just start coding properly", says: "keen to start coding properly" },
      { value: "web", label: "Make websites and apps", says: "interested in making websites and apps" },
      { value: "interview", label: "Crack coding interviews and placements", says: "preparing for coding interviews" },
      { value: "data", label: "Work with data, Excel and dashboards", says: "interested in data and dashboards" },
      { value: "ai", label: "Build things with AI", says: "interested in building with AI" },
      { value: "security", label: "Cyber security and ethical hacking", says: "interested in cyber security" },
      { value: "startup", label: "Build an idea or a startup", says: "keen to build an idea or a startup" },
      { value: "grow", label: "Marketing and growing things online", says: "interested in digital marketing" },
    ],
  },
  {
    id: "time",
    self: "How long can you commit?",
    child: "How long can your child commit?",
    hint: "Most batches are about 2 hours a day, weekdays or weekends.",
    options: [
      { value: "short", label: "A month or two", says: "a month or two" },
      { value: "medium", label: "3 to 5 months", says: "3 to 5 months" },
      { value: "long", label: "6 to 9 months, to go deep", says: "6 to 9 months" },
      { value: "fulltime", label: "Full-time for 100 days, Mon to Sat", says: "full-time for 100 days" },
    ],
  },
  {
    id: "budget",
    self: "What budget do you have in mind?",
    child: "What budget do you have in mind?",
    hint: "Fees are indicative and confirmed with you before you pay.",
    options: [
      { value: "b10", label: "Up to ₹10,000", says: "up to ₹10,000" },
      { value: "b20", label: "₹10,000 to ₹20,000", says: "₹10,000 to ₹20,000" },
      { value: "b40", label: "₹20,000 to ₹40,000", says: "₹20,000 to ₹40,000" },
      { value: "b60", label: "More than ₹40,000", says: "more than ₹40,000" },
      { value: "any", label: "Not sure yet", says: "not sure yet" },
    ],
  },
];

/** How strongly each goal points at each cohort (slug → weight). */
export const goalWeights: Record<Goal, Record<string, number>> = {
  start: { python: 22, "c-programming": 20, "spark-innovator": 16, "web-development": 12, cpp: 10, java: 10 },
  web: { "mern-genai": 22, "web-development": 20, "frontend-creative": 18, "python-full-stack": 16, "java-full-stack": 16, "backend-node": 14, launchpad: 14, "immersive-bootcamp": 14 },
  interview: { dsa: 22, "java-dsa": 22, launchpad: 18, "aptitude-interview-prep": 16, cpp: 10, java: 10 },
  data: { "data-analytics": 22, "data-science-analytics": 20, "data-science": 18, python: 8 },
  ai: { "generative-ai": 20, "ai-ml": 20, "ai-automation": 18, "data-science": 10, "immersive-bootcamp": 8, python: 8 },
  security: { "cyber-security": 26 },
  startup: { buildx: 20, "immersive-bootcamp": 10, "spark-innovator": 16, "ai-automation": 14, "mern-genai": 10, "digital-marketing": 8 },
  grow: { "digital-marketing": 26, "ai-automation": 10 },
};

export const budgetMax: Record<Budget, number | null> = { b10: 10000, b20: 20000, b40: 40000, b60: null, any: null };
