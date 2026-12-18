import type { Audience, CurriculumModule, FAQ, Level, Program, ProgramCategory } from "./types";
import { photos, videos, type PhotoKey, type VideoKey } from "./stock";
import { atCentres } from "@/lib/where";

/**
 * PROGRAM CATALOGUE
 * -----------------
 * Curricula, durations, schedules and fees below are a WORKING DRAFT written for launch
 * (feeStatus: "indicative", contentStatus: "draft"). The site shows a small
 * "indicative — confirmed at enrolment" note on these until you switch them to
 * feeStatus: "confirmed" / contentStatus: "verified".
 *
 * Start dates: cohorts in STARTED began on BATCH_STARTED and are open to join; every other
 * cohort starts on NEXT_BATCH (a Monday). Update these when the next cohorts are planned.
 *
 * Everything is plain data — edit freely; pages, filters, cards and menus update automatically.
 */

export const BATCH_STARTED = "2026-12-14";
/** Seats left in each batch, shown on every cohort. */
export const SEATS_LEFT = 5;
export const NEXT_BATCH = "2026-12-21";
const STARTED = new Set(["ai-agentic-ai", "full-stack", "data-science-ml", "programming-dsa-placement", "cyber-security", "digital-marketing"]);

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/**
 * PAYMENT PLANS (same for every cohort)
 * The regular fee is LIST_FEE a month; the site shows it struck through next to each offer price.
 */
export const LIST_FEE = 6000;
export const MONTHLY_FEE = 2500;
const plan = (label: string, months: number, upfront: number) => ({
  label,
  months,
  upfront,
  perMonth: Math.round(upfront / months),
  was: LIST_FEE * months,
  off: Math.round((1 - upfront / (LIST_FEE * months)) * 100),
});
export const paymentPlans = {
  list: [plan("Monthly", 1, MONTHLY_FEE), plan("3 months upfront", 3, 6750), plan("6 months upfront", 6, 12000), plan("12 months upfront", 12, 21600)],
  line: `Regular fee ${inr(LIST_FEE)} a month, now ${inr(MONTHLY_FEE)} a month (${Math.round((1 - MONTHLY_FEE / LIST_FEE) * 100)}% off). Prepay to pay less: 3 months ₹6,750, 6 months ₹12,000, or 12 months ₹21,600 (₹1,800 a month).`,
  short: `${inr(MONTHLY_FEE)} a month, down from ${inr(LIST_FEE)}. Prepay 3, 6 or 12 months to pay as little as ₹1,800 a month.`,
};

interface Draft {
  slug: string;
  name: string;
  short: string;
  /** Who the cohort suits, e.g. "First-time coders". */
  suits: string;
  tagline: string;
  overview: string;
  category: ProgramCategory;
  level: Level;
  pathways: string[];
  audiences: Audience[];
  duration: string;
  hours: number;
  schedule: string;
  batches: string[];
  seats?: number;
  prerequisites: string[];
  outcomes: string[];
  tools: string[];
  modules: CurriculumModule[];
  projects: { title: string; summary: string }[];
  faqs: FAQ[];
  photo: PhotoKey;
  video?: VideoKey;
  featured?: boolean;
  language?: string;
  /** Extra "what's included" items on top of the defaults. */
  extras?: string[];
  includesPrograms?: string[];
}

const BASE_INCLUDES = [
  "100% offline: in-person classes with mentors in Dewas",
  "Hands-on project in every module",
  "In-class doubt support + mentor hours",
  "Notes, practice sheets & assignments",
  "A cohort community to ask questions in",
  "Complimentary internship opportunities through the Career Desk",
  "Complimentary 100% placement support: résumé, mock interviews and referrals",
  "Certificate of completion",
];

const COMMON_FAQS: FAQ[] = [
  {
    q: "Can I join if I'm not from a computer science background?",
    a: "Yes for beginner-level cohorts — they start from zero. Intermediate cohorts list their prerequisites above, and the team can suggest a foundation cohort first if you need one.",
  },
  {
    q: "How are doubts solved?",
    a: "In class, mentors help you while you build. Outside class there are mentor hours, and your cohort community for quick questions.",
  },
  {
    q: "What if I miss a class?",
    a: "Notes and practice material are shared for every session, and mentors help you catch up. The exact catch-up options for your cohort are explained when you enrol.",
  },
  {
    q: "What are the payment options?",
    a: "Pay monthly at ₹2,500, or prepay ₹21,600 for 12 months (₹1,800 per month) and save ₹8,400 over a year. Ask the team about prepaid options for your chosen cohort.",
  },
  {
    q: "Is ₹2,500 the full fee?",
    a: "₹2,500 covers one month. Your total depends on how long you study and which payment plan you choose.",
  },
  {
    q: "Do you help with placements?",
    a: "Yes. 100% placement support is complimentary with every cohort and course, at no extra cost: career counselling, résumé and LinkedIn reviews, mock interviews and referrals for suitable jobs.",
  },
  {
    q: "Are internships included?",
    a: "Yes. Internship support is complimentary with every cohort and course: the Career Desk helps you find and apply for internships that match your skills, and puts your best projects forward. Selection depends on your progress and on the company.",
  },
  {
    q: "How do I get the certificate?",
    a: "Skilastra issues certificates after at least 90% attendance, completion of your projects and the required assessment.",
  },
  {
    q: "Can I visit before I join?",
    a: "Yes. Book a campus visit: meet a mentor, see how the cohort is taught and discuss your starting level, available sessions, time commitment and fees before you enrol.",
  },
  {
    q: "Are classes online or offline?",
    a: `Offline only. Every cohort and course runs in person at ${atCentres()}. We believe real learning and growth happen in the room: a mentor beside you, classmates to build with, and work you show face to face.`,
  },
  {
    q: "Where is the centre?",
    a: "First Floor, Sendhav Building, opposite Pioneer Public School, Dewas, Madhya Pradesh 455001. Open Monday to Sunday, 12 PM to 9 PM. Call or WhatsApp +91 83051 44924 before you come.",
  },
  {
    q: "Do I need my own laptop?",
    a: "We have a computer lab at the centre, but your own laptop is better so you can keep building at home.",
  },
];

/** Short cohorts (a month or less) don't start with a first month, so their demo answer differs. */
function commonFaqs(duration: string): FAQ[] {
  void duration;
  return COMMON_FAQS;
}

/** Every cohort gets a coding clip; a cohort can override it with `video`. */
const CATEGORY_VIDEO: Record<ProgramCategory, VideoKey> = {
  tech: "handsCoding",
  creative: "presentation",
  career: "studying",
  skills: "studying",
};

function program(d: Draft): Program {
  const p = photos[d.photo];
  return {
    slug: d.slug,
    name: d.name,
    short: d.short,
    suits: d.suits,
    tagline: d.tagline,
    overview: d.overview,
    category: d.category,
    level: d.level,
    pathways: d.pathways,
    audiences: d.audiences,
    format: "offline",
    availability: "open",
    location: "Dewas, MP",
    venue: null,
    startDate: STARTED.has(d.slug) ? BATCH_STARTED : NEXT_BATCH,
    batchStarted: STARTED.has(d.slug),
    applyBy: null,
    duration: d.duration,
    schedule: d.schedule,
    fee: `${inr(MONTHLY_FEE)} per month`,
    feeAmount: MONTHLY_FEE,
    feeWas: inr(LIST_FEE),
    feeStatus: "confirmed",
    feeNote: paymentPlans.short,
    seats: d.seats ?? 30,
    hours: d.hours,
    batches: d.batches,
    certificate: true,
    language: d.language ?? "Hindi & English (Hinglish)",
    includes: [...BASE_INCLUDES, ...(d.extras ?? [])],
    includesPrograms: d.includesPrograms ?? [],
    prerequisites: d.prerequisites,
    outcomes: d.outcomes,
    tools: d.tools,
    modules: d.modules,
    projects: d.projects,
    topics: d.modules.map((m) => m.title),
    practicalWork: d.projects.map((x) => x.title),
    mentors: [],
    faqs: [...d.faqs, ...commonFaqs(d.duration)],
    applyUrl: null,
    media: { image: p.url, video: videos[d.video ?? CATEGORY_VIDEO[d.category]].base, credit: p.credit },
    featured: Boolean(d.featured),
    contentStatus: "draft",
  };
}

const ALL_TIMINGS = ["Weekday morning", "Weekday evening", "Weekend"];
const SCHEDULE = "Mon–Fri · 1 hr/day, or weekends";
const WEEKS_PER_MONTH = 4.33;

type ModuleRow = [title: string, summary: string, topics: string[]];

/** The ten modules spread evenly across the cohort, in teaching order: "Weeks 1–4", "Weeks 5–8"… */
function spread(months: number, rows: ModuleRow[]): CurriculumModule[] {
  const total = Math.round(months * WEEKS_PER_MONTH);
  let start = 1;
  return rows.map(([title, summary, topics], i) => {
    const end = Math.max(start, Math.round(((i + 1) * total) / rows.length));
    const weeks = end > start ? `Weeks ${start}–${end}` : `Week ${start}`;
    start = end + 1;
    return { title, weeks, summary, topics };
  });
}

/** About 5 hours a week (1 hour a day, five days). */
const hoursFor = (months: number) => Math.round(months * WEEKS_PER_MONTH) * 5;

/**
 * THE TEN FLAGSHIP COHORTS (offline, Dewas).
 * Curricula follow the team's "Skilastra flagship cohorts" brief: ten modules each. Durations
 * include 2 to 3 months of buffer on top of the teaching time, for revision, projects and
 * internship preparation. Order here is the order on the site.
 */
const flagship: Program[] = [
  program({
    slug: "ai-agentic-ai",
    name: "AI & Agentic AI Engineering",
    short: "Python, GenAI, RAG & AI agents",
    suits: "Basic computer skills, Python taught here",
    tagline: "Build AI that works for you: an assistant that answers questions, uses tools and asks for approval before it acts.",
    overview:
      "Learn Python, generative AI and automation by building an assistant that answers customer questions and hands tricky ones to a person. From prompts and model APIs to RAG, multi-agent systems and n8n workflows, ending with a product you test with real users.",
    category: "tech",
    level: "Beginner to intermediate",
    pathways: ["generative-ai", "ai-ml"],
    audiences: ["college-students", "graduates", "working-professionals"],
    duration: "8 months",
    hours: hoursFor(8),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["Basic computer skills", "No AI experience needed: Python is taught in the cohort"],
    outcomes: [
      "Write Python that calls AI model APIs and handles JSON responses",
      "Build a RAG assistant that answers from your own documents",
      "Design AI agents that plan, use tools and stop at the right time",
      "Automate business workflows with n8n and webhooks",
      "Test, monitor and deploy an AI product with sensible costs and privacy",
    ],
    tools: ["Python", "ChatGPT, Claude & Gemini", "LLM APIs", "LangChain", "Vector databases", "n8n"],
    modules: spread(8, [
      ["AI foundations", "Machine learning, language models, tokens and context limits.", ["Machine learning basics", "Language models", "Tokens", "Context limits"]],
      ["Python for AI", "Functions, data structures, API requests and JSON responses.", ["Functions", "Data structures", "API requests", "JSON responses"]],
      ["Generative AI", "Compare ChatGPT, Claude and Gemini using structured prompts, images and text.", ["ChatGPT, Claude & Gemini", "Structured prompts", "Image and text inputs"]],
      ["AI applications", "Model APIs, structured outputs, tool calling and app integration.", ["Model APIs", "Structured outputs", "Tool calling", "App integration"]],
      ["Knowledge systems", "Embeddings, semantic search, vector databases and retrieval-augmented generation (RAG).", ["Embeddings", "Semantic search", "Vector databases", "RAG"]],
      ["Agent design", "Planning, memory, tool selection and stopping conditions.", ["Planning", "Memory", "Tool selection", "Stopping conditions"]],
      ["Multi-agent systems", "Assign tasks to specialised agents and add human approval steps.", ["Specialised agents", "Task hand-offs", "Human approval steps"]],
      ["Automation", "Connect n8n workflows to business tools using webhooks.", ["n8n workflows", "Webhooks", "Business tool integrations"]],
      ["Production AI", "Evaluate accuracy, protect private data, monitor costs and deploy reliably.", ["Evaluation", "Data privacy", "Cost monitoring", "Deployment"]],
      ["AI product sprint", "Test the product with sample users and demonstrate how it handles mistakes.", ["User testing", "Handling mistakes", "Final demo"]],
    ]),
    projects: [
      { title: "Customer support assistant", summary: "Answers from a business's documents and hands tricky questions to a person." },
      { title: "Personal productivity agent", summary: "Plans your day and uses tools to finish routine tasks." },
      { title: "Appointment manager", summary: "Books, reschedules and reminds, with approval before it acts." },
      { title: "Career guidance assistant", summary: "Suggests next steps from a student's goals and skills." },
      { title: "Multi-agent research assistant", summary: "Specialised agents that research, write and review together." },
    ],
    faqs: [
      { q: "Do I need to know coding first?", a: "No. Python for AI is taught inside the cohort. Basic computer skills are enough to start." },
      { q: "What will I show at the end?", a: "A working AI assistant: one question it answers from a document, and one it correctly refers to a person." },
    ],
    photo: "aiSphere",
    video: "aiAgents",
    featured: true,
  }),

  program({
    slug: "full-stack",
    name: "Full Stack Software Engineering",
    short: "React, Next.js, Node.js & cloud",
    suits: "No coding needed",
    tagline: "Take an idea from a notebook to a working web application that people can sign into and use.",
    overview:
      "Learn how the web works, then build the frontend in React and Next.js, the backend in Node.js and Express, and the database in SQL and MongoDB. Add sign-in, payments and AI features, deploy to the cloud and release a working product from a client brief.",
    category: "tech",
    level: "Beginner",
    pathways: ["full-stack", "software-development"],
    audiences: ["college-students", "graduates", "working-professionals", "beginners"],
    duration: "10 months",
    hours: hoursFor(10),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["No coding needed", "Basic computer skills"],
    outcomes: [
      "Build responsive websites with HTML, CSS and Tailwind",
      "Write modern JavaScript and TypeScript",
      "Build full applications with React, Next.js, Node.js and databases",
      "Add sign-in, permissions, payments and AI features",
      "Deploy with GitHub, Docker, automated tests and CI/CD",
    ],
    tools: ["HTML & CSS", "Tailwind", "JavaScript & TypeScript", "React & Next.js", "Node.js & Express", "PostgreSQL & MongoDB", "Git & GitHub", "Docker"],
    modules: spread(10, [
      ["How the web works", "Browsers, servers, HTTP, DNS and developer tools.", ["Browsers & servers", "HTTP", "DNS", "Developer tools"]],
      ["Frontend foundations", "HTML, CSS, responsive layouts and Tailwind.", ["HTML", "CSS", "Responsive layouts", "Tailwind"]],
      ["JavaScript engineering", "The DOM, asynchronous code, APIs and TypeScript.", ["The DOM", "Asynchronous code", "APIs", "TypeScript"]],
      ["Modern frontend", "React, Next.js, routing and state management.", ["React", "Next.js", "Routing", "State management"]],
      ["Backend development", "Node.js, Express and REST APIs. Optional specialisations in Python or Java.", ["Node.js", "Express", "REST APIs", "Python or Java option"]],
      ["Databases", "Design data models using SQL, PostgreSQL and MongoDB.", ["Data modelling", "SQL", "PostgreSQL", "MongoDB"]],
      ["Application features", "Authentication, permissions, payments and external integrations.", ["Authentication", "Permissions", "Payments", "Integrations"]],
      ["AI-assisted development", "Use coding assistants, debug their suggestions and integrate AI features.", ["Coding assistants", "Debugging AI suggestions", "AI features"]],
      ["Cloud and deployment", "GitHub, Docker, hosting, automated tests and CI/CD.", ["GitHub", "Docker", "Hosting", "Automated tests & CI/CD"]],
      ["Product launch", "Translate client requirements into tasks, collaborate and release a working product.", ["Client requirements", "Team collaboration", "Release"]],
    ]),
    projects: [
      { title: "School management system", summary: "Students, teachers and admins, each with their own view." },
      { title: "Salon booking marketplace", summary: "Customers book slots, salons manage their calendar." },
      { title: "Online store", summary: "Catalogue, cart, payments and order tracking." },
      { title: "Business CRM", summary: "Leads, follow-ups and a simple sales pipeline." },
      { title: "AI-powered subscription app", summary: "A paid app with an AI feature at its core." },
    ],
    faqs: [
      { q: "Can I choose Python or Java for the backend?", a: "The core backend is Node.js and Express. Optional specialisations in Python or Java are available; ask the team which fits your goal." },
      { q: "What will I show at the end?", a: "Your deployed app: sign in as two different users and show how their permissions differ." },
    ],
    photo: "macbookCode",
    video: "devScreen",
    featured: true,
  }),

  program({
    slug: "data-science-ml",
    name: "Data Science, Analytics & Machine Learning",
    short: "Excel, SQL, Python, Power BI & ML",
    suits: "Comfort with numbers, no coding needed",
    tagline: "Clean a messy dataset, find a pattern and explain what a business should do next.",
    overview:
      "Start with data cleaning and advanced Excel, then SQL, Python with NumPy and Pandas, statistics and dashboards in Power BI or Tableau. Move on to machine learning, deep learning and AI-assisted analysis, and finish by presenting a recommendation to stakeholders.",
    category: "tech",
    level: "Beginner to intermediate",
    pathways: ["data-analytics", "data-science", "ai-ml"],
    audiences: ["college-students", "graduates", "working-professionals"],
    duration: "10 months",
    hours: hoursFor(10),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["Comfort with school-level maths", "No coding needed"],
    outcomes: [
      "Clean and validate real datasets",
      "Analyse data with Excel, SQL and Python",
      "Build dashboards in Power BI or Tableau",
      "Train and evaluate machine learning models",
      "Present a data-backed recommendation and its limits",
    ],
    tools: ["Excel & Power Query", "SQL", "Python", "NumPy & Pandas", "Matplotlib & Seaborn", "Power BI / Tableau"],
    modules: spread(10, [
      ["Data fundamentals", "Collect, clean and validate different types of data.", ["Collecting data", "Cleaning", "Validation"]],
      ["Advanced Excel", "Formulas, pivot tables, Power Query and dashboards.", ["Formulas", "Pivot tables", "Power Query", "Dashboards"]],
      ["SQL", "Joins, aggregations, common table expressions and window functions.", ["Joins", "Aggregations", "CTEs", "Window functions"]],
      ["Python for data", "Process and transform datasets with NumPy and Pandas.", ["NumPy", "Pandas", "Transforming datasets"]],
      ["Maths and statistics", "Probability, distributions, linear algebra and hypothesis testing.", ["Probability", "Distributions", "Linear algebra", "Hypothesis testing"]],
      ["Data visualisation", "Build charts with Matplotlib and Seaborn and dashboards in Power BI or Tableau.", ["Matplotlib", "Seaborn", "Power BI / Tableau"]],
      ["Machine learning", "Regression, classification, clustering and model evaluation.", ["Regression", "Classification", "Clustering", "Model evaluation"]],
      ["Deep learning", "Neural networks, computer vision and natural language processing.", ["Neural networks", "Computer vision", "NLP"]],
      ["AI for analytics", "Use AI to assist analysis, reporting and forecasting, and check results against the data.", ["AI-assisted analysis", "Reporting", "Forecasting", "Checking results"]],
      ["Business intelligence", "Present a recommendation to stakeholders and explain uncertainty.", ["Stakeholder presentation", "Explaining uncertainty"]],
    ]),
    projects: [
      { title: "Sales dashboard", summary: "Track revenue, products and regions in one view." },
      { title: "Customer churn prediction", summary: "Spot which customers are likely to leave, and why." },
      { title: "Demand forecast", summary: "Predict next month's demand from past sales." },
      { title: "Marketing performance dashboard", summary: "Which campaigns bring in results, and at what cost." },
      { title: "Product recommendation engine", summary: "Suggest products from what similar customers bought." },
    ],
    faqs: [{ q: "What will I show at the end?", a: "One chart from your project: the decision it supports and one limitation in the data." }],
    photo: "dataScreen",
    video: "bigScreen",
    featured: true,
  }),

  program({
    slug: "programming-dsa-placement",
    name: "Programming, DSA & Placement Prep",
    short: "C, C++, Java or Python + DSA",
    suits: "No coding needed",
    tagline: "Choose a programming language, solve coding problems and practise explaining your approach in an interview.",
    overview:
      "Learn to break problems into steps, then pick C, C++, Java or Python and go deep into object-oriented design, data structures and algorithms. Add computer science basics, timed problem-solving and aptitude, a strong résumé and GitHub, and full placement simulations with technical and HR rounds.",
    category: "tech",
    level: "Beginner",
    pathways: ["programming-languages", "dsa", "placement-prep"],
    audiences: ["school-students", "college-students", "graduates", "beginners"],
    duration: "8 months",
    hours: hoursFor(8),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["No coding needed", "Choose C, C++, Java or Python in the second module"],
    outcomes: [
      "Write clean programs in your chosen language",
      "Use object-oriented design with confidence",
      "Solve DSA problems and explain time and space complexity",
      "Handle timed coding tests and aptitude rounds",
      "Face technical and HR interviews with a strong résumé and GitHub",
    ],
    tools: ["C", "C++", "Java", "Python", "Git & GitHub", "Coding practice platforms"],
    modules: spread(8, [
      ["Programming foundations", "Break problems into steps using logic and pseudocode.", ["Logic", "Pseudocode", "Problem breakdown"]],
      ["Choose a language", "Learn syntax, control flow and functions in C, C++, Java or Python.", ["Syntax", "Control flow", "Functions", "C, C++, Java or Python"]],
      ["Object-oriented design", "Classes, inheritance, polymorphism and abstraction in an object-oriented language.", ["Classes", "Inheritance", "Polymorphism", "Abstraction"]],
      ["DSA foundations", "Arrays, strings, searching, sorting and time and space complexity.", ["Arrays & strings", "Searching & sorting", "Time & space complexity"]],
      ["Core data structures", "Linked lists, stacks, queues and hashing.", ["Linked lists", "Stacks", "Queues", "Hashing"]],
      ["Advanced algorithms", "Trees, graphs, heaps, recursion and dynamic programming.", ["Trees", "Graphs", "Heaps", "Recursion", "Dynamic programming"]],
      ["Computer science", "Operating systems, database management, networking and SQL.", ["Operating systems", "DBMS", "Networking", "SQL"]],
      ["Timed problem-solving", "Coding patterns, timed assessments and aptitude practice.", ["Coding patterns", "Timed assessments", "Aptitude"]],
      ["Career preparation", "Write a résumé and organise LinkedIn, GitHub and portfolio projects.", ["Résumé", "LinkedIn", "GitHub", "Portfolio"]],
      ["Placement simulation", "Practise technical and HR rounds and use feedback to improve.", ["Technical rounds", "HR rounds", "Feedback"]],
    ]),
    projects: [
      { title: "Weekly coding contests", summary: "Timed problems every week, with a leaderboard." },
      { title: "Individual assessments", summary: "Check your progress on each topic one to one." },
      { title: "Mock placement drives", summary: "A full drive: test, technical round and HR round." },
      { title: "Interview feedback", summary: "Specific notes after every mock interview." },
      { title: "GitHub portfolio", summary: "Your solutions and projects, organised for recruiters." },
    ],
    faqs: [
      { q: "Which language should I choose?", a: "Any of C, C++, Java or Python works for placements. The team helps you pick in the first weeks, based on your college and goal." },
      { q: "What will I show at the end?", a: "Solve a timed problem, explain the trade-offs, then improve the solution after feedback." },
    ],
    photo: "pythonNote",
    video: "codeScreen",
    featured: true,
  }),

  program({
    slug: "cyber-security",
    name: "Cybersecurity & Digital Defence",
    short: "Networks, security operations & forensics",
    suits: "Basic computer skills",
    tagline: "Learn how to protect accounts and networks, recognise suspicious activity and document an incident.",
    overview:
      "Start with security principles, ethics and networking, then Linux and Windows administration, application and cloud security, network defence, security operations with SIEM, and digital forensics. All hands-on work runs in controlled training environments, with authorisation.",
    category: "tech",
    level: "Beginner to intermediate",
    pathways: ["cyber-security"],
    audiences: ["college-students", "graduates", "working-professionals"],
    duration: "8 months",
    hours: hoursFor(8),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["Basic computer skills", "No security experience needed"],
    outcomes: [
      "Explain how networks and operating systems are attacked and defended",
      "Secure accounts, applications and cloud configurations",
      "Read logs and spot suspicious activity in a SIEM",
      "Reconstruct an incident timeline from evidence",
      "Write a clear security review with preventive controls",
    ],
    tools: ["Linux", "Windows", "TCP/IP & DNS", "Firewalls", "SIEM", "Cloud security consoles"],
    modules: spread(8, [
      ["Security foundations", "Threats, security principles, ethics and authorisation.", ["Threats", "Security principles", "Ethics", "Authorisation"]],
      ["Networking", "TCP/IP, DNS, protocols and network architecture.", ["TCP/IP", "DNS", "Protocols", "Network architecture"]],
      ["Operating systems", "Linux and Windows administration, accounts and permissions.", ["Linux", "Windows", "Accounts", "Permissions"]],
      ["Digital safety", "Phishing awareness, identity protection and privacy.", ["Phishing awareness", "Identity protection", "Privacy"]],
      ["Application security", "Secure development practices and common risks in applications.", ["Secure development", "Common application risks"]],
      ["Network defence", "Firewalls, access controls and monitoring.", ["Firewalls", "Access controls", "Monitoring"]],
      ["Cloud security", "Identity management, permissions and secure configuration.", ["Identity management", "Permissions", "Secure configuration"]],
      ["Security operations", "Interpret logs and learn security information and event management (SIEM).", ["Log analysis", "SIEM"]],
      ["Digital forensics", "Handle evidence and reconstruct an incident timeline.", ["Evidence handling", "Incident timelines"]],
      ["Cyber defence lab", "Run defensive exercises in controlled training environments and present findings.", ["Defensive exercises", "Training environments", "Reporting findings"]],
    ]),
    projects: [
      { title: "Security monitoring dashboard", summary: "Watch logs and alerts from a training network." },
      { title: "Phishing awareness simulation", summary: "Design and run a safe awareness exercise." },
      { title: "Small-business security review", summary: "Review a fictional business and recommend fixes." },
      { title: "School digital safety toolkit", summary: "Guides and checklists for students and teachers." },
    ],
    faqs: [{ q: "Is this ethical hacking?", a: "It covers the defensive side of security, and all practical work happens in controlled training environments with authorisation. Attacking systems you don't own is never part of the cohort." }],
    photo: "padlockKeys",
    video: "handsCoding",
  }),

  program({
    slug: "ui-ux-design",
    name: "UI/UX Design & Creative Development",
    short: "Figma, user research & prototyping",
    suits: "No design experience needed",
    tagline: "Interview a user, design an interface and build a prototype someone can try.",
    overview:
      "Learn typography, colour and layout, then Figma, user research, user flows and interface design for mobile, web and dashboards. Build design systems, add motion, ship with Framer and Webflow, use AI to explore ideas, and finish with a portfolio case study.",
    category: "creative",
    level: "Beginner",
    pathways: ["ui-ux-design"],
    audiences: ["school-students", "college-students", "graduates", "working-professionals", "beginners"],
    duration: "7 months",
    hours: hoursFor(7),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["No design experience needed", "Basic computer skills"],
    outcomes: [
      "Apply typography, colour and visual hierarchy",
      "Run user interviews and define a design problem",
      "Design mobile and web interfaces in Figma",
      "Build interactive prototypes and a reusable design system",
      "Present a portfolio case study and revise after feedback",
    ],
    tools: ["Figma", "Framer", "Webflow", "HTML & CSS basics", "AI design tools"],
    modules: spread(7, [
      ["Design fundamentals", "Typography, colour, composition and visual hierarchy.", ["Typography", "Colour", "Composition", "Visual hierarchy"]],
      ["Figma", "Components, auto layout, variables and interactive prototypes.", ["Components", "Auto layout", "Variables", "Prototypes"]],
      ["User research", "Conduct interviews, build personas and define a design problem.", ["User interviews", "Personas", "Problem definition"]],
      ["Product design", "User flows, wireframes and information architecture.", ["User flows", "Wireframes", "Information architecture"]],
      ["Interface design", "Design mobile screens, websites and dashboards.", ["Mobile screens", "Websites", "Dashboards"]],
      ["Design systems", "Reusable components, accessibility and consistency.", ["Reusable components", "Accessibility", "Consistency"]],
      ["Motion and interaction", "Micro-interactions, animation and prototype transitions.", ["Micro-interactions", "Animation", "Transitions"]],
      ["Creative development", "Framer, Webflow and frontend fundamentals.", ["Framer", "Webflow", "Frontend basics"]],
      ["AI for designers", "Explore ideas, compare visual directions and automate repetitive tasks.", ["Idea exploration", "Visual directions", "Automation"]],
      ["Design portfolio", "Write a case study, present decisions and revise work after feedback.", ["Case study", "Presenting decisions", "Revisions"]],
    ]),
    projects: [
      { title: "Fintech mobile app", summary: "A banking or payments app, from research to prototype." },
      { title: "Business website", summary: "A site for a local business, designed and built in Webflow or Framer." },
      { title: "SaaS dashboard", summary: "A clear dashboard for a software product." },
      { title: "Booking app", summary: "Find, book and manage appointments in a few taps." },
      { title: "Startup design system", summary: "Reusable components and rules for a growing product." },
    ],
    faqs: [{ q: "What will I show at the end?", a: "Where a test user got stuck in your prototype, and how your revised design solved it." }],
    photo: "classroomLaptop",
    video: "presentation",
  }),

  program({
    slug: "digital-marketing",
    name: "Digital Marketing & AI Growth",
    short: "Social, SEO, ads, analytics & AI tools",
    suits: "No experience needed",
    tagline: "Plan a campaign, build the landing page and show which activities brought in enquiries.",
    overview:
      "Learn positioning and brand strategy, then social media, search and answer-engine visibility, Meta and Google Ads, landing pages and funnels, email and CRM, AI automation and GA4 analytics. Finish by presenting a measurable campaign plan for a real or mock business.",
    category: "creative",
    level: "Beginner",
    pathways: ["digital-marketing"],
    audiences: ["college-students", "graduates", "working-professionals", "beginners"],
    duration: "6 months",
    hours: hoursFor(6),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["No experience needed"],
    outcomes: [
      "Research an audience and position an offer",
      "Plan content for Instagram, LinkedIn and YouTube",
      "Run Meta and Google Ads on a budget",
      "Build landing pages and track conversions",
      "Report results with GA4 and automate routine work with AI",
    ],
    tools: ["Instagram, LinkedIn & YouTube", "Meta Ads", "Google Ads", "GA4", "Email & CRM tools", "AI tools"],
    modules: spread(6, [
      ["Marketing foundations", "Consumer psychology, positioning and market research.", ["Consumer psychology", "Positioning", "Market research"]],
      ["Brand strategy", "Research audiences, develop messages and shape an offer.", ["Audience research", "Messaging", "Offers"]],
      ["Social media", "Plan content for Instagram, LinkedIn and YouTube.", ["Instagram", "LinkedIn", "YouTube", "Content planning"]],
      ["Search discovery", "Technical SEO, search visibility, answer engines and generative search.", ["Technical SEO", "Search visibility", "Answer engines", "Generative search"]],
      ["Paid advertising", "Meta Ads, Google Ads, campaign planning and budgeting.", ["Meta Ads", "Google Ads", "Campaign planning", "Budgeting"]],
      ["Conversion optimisation", "Landing pages, funnels, lead generation and conversion tracking.", ["Landing pages", "Funnels", "Lead generation", "Conversion tracking"]],
      ["Email and CRM", "Email campaigns, lead nurturing and customer management.", ["Email campaigns", "Lead nurturing", "CRM"]],
      ["AI marketing automation", "Automate research, reporting and recurring workflows.", ["Research", "Reporting", "Recurring workflows"]],
      ["Analytics", "GA4, attribution, tracking and performance reports.", ["GA4", "Attribution", "Tracking", "Performance reports"]],
      ["Business project", "Present a campaign plan for a business and explain how to measure results.", ["Campaign plan", "Measurement"]],
    ]),
    projects: [
      { title: "Local business campaign", summary: "A full campaign for a shop or service in Dewas." },
      { title: "Lead generation funnel", summary: "Ad, landing page and follow-up that bring in enquiries." },
      { title: "SEO audit and action plan", summary: "Find what holds a site back in search, and fix it." },
      { title: "Personal branding strategy", summary: "Grow your own profile on LinkedIn or Instagram." },
      { title: "Marketing dashboard", summary: "Every channel's results in one report." },
    ],
    faqs: [{ q: "What will I show at the end?", a: "Your campaign budget, landing page and measurement plan, presented to a mock client." }],
    photo: "marketingBoard",
    video: "presenting",
  }),

  program({
    slug: "content-creation",
    name: "Content Creation & Video Production",
    short: "Scripting, shooting, editing & reels",
    suits: "A smartphone is enough to start",
    tagline: "Turn an idea into a published video, from the first line of the script to the final sound mix.",
    overview:
      "Learn content strategy and storytelling, shoot with a smartphone, edit in Premiere Pro or DaVinci Resolve, add motion graphics, sound and colour, and use AI tools for scripts and captions. Grow on Reels and YouTube, make brand videos, and learn to price and deliver client work.",
    category: "creative",
    level: "Beginner",
    pathways: ["content-creation"],
    audiences: ["school-students", "college-students", "graduates", "working-professionals", "beginners"],
    duration: "6 months",
    hours: hoursFor(6),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["No experience needed", "A smartphone is enough to start"],
    outcomes: [
      "Plan content for a clear audience and niche",
      "Write hooks and scripts that keep viewers watching",
      "Shoot, light and record clean audio on a smartphone",
      "Edit, colour-grade and add motion graphics",
      "Publish, grow on Reels and YouTube, and deliver client projects",
    ],
    tools: ["Smartphone camera", "Premiere Pro", "DaVinci Resolve", "After Effects", "AI caption & script tools"],
    modules: spread(6, [
      ["Content strategy", "Choose an audience, niche, positioning and publishing platform.", ["Audience", "Niche", "Positioning", "Platforms"]],
      ["Storytelling", "Hooks, scripts, viewer retention and narrative structure.", ["Hooks", "Scripts", "Retention", "Narrative structure"]],
      ["Camera fundamentals", "Smartphone shooting, framing, lighting and audio recording.", ["Smartphone shooting", "Framing", "Lighting", "Audio"]],
      ["Video editing", "Organise footage and cut sequences in Premiere Pro or DaVinci Resolve.", ["Organising footage", "Cutting sequences", "Premiere Pro / DaVinci Resolve"]],
      ["Motion graphics", "Typography, animation and After Effects.", ["Typography", "Animation", "After Effects"]],
      ["Sound and colour", "Sound design, colour correction and grading.", ["Sound design", "Colour correction", "Grading"]],
      ["AI production tools", "Draft scripts, generate captions and review automated edits.", ["Script drafts", "Captions", "Automated edits"]],
      ["Platform growth", "Reels, YouTube, thumbnails and audience analytics.", ["Reels", "YouTube", "Thumbnails", "Analytics"]],
      ["Commercial content", "Plan brand videos, advertisements and founder-led content.", ["Brand videos", "Advertisements", "Founder-led content"]],
      ["Creator business", "Build a portfolio, price a project and manage client revisions and delivery.", ["Portfolio", "Pricing", "Client revisions", "Delivery"]],
    ]),
    projects: [
      { title: "Personal content channel", summary: "Launch and grow your own channel." },
      { title: "Cinematic brand ad", summary: "A short, polished ad for a local brand." },
      { title: "Founder documentary", summary: "A short film about someone building something." },
      { title: "Short-form campaign", summary: "A series of Reels built around one idea." },
      { title: "Editing portfolio", summary: "Your best edits, ready to show clients." },
    ],
    faqs: [{ q: "Do I need a camera or a laptop?", a: "A smartphone is enough to start shooting. For editing, the centre has computers; your own laptop helps you practise at home." }],
    photo: "aiBrain",
    video: "presentation",
  }),

  program({
    slug: "english-communication",
    name: "English, Communication & Career Readiness",
    short: "Spoken English, presenting & interviews",
    suits: "Any level of English",
    tagline: "Practise speaking in meetings, presenting ideas and handling questions in interviews and client calls.",
    overview:
      "Build English foundations and everyday spoken English, then confidence, public speaking, group discussions and business communication. Practise sales conversations, build a professional profile on LinkedIn and finish with mock interviews and a simulated client meeting.",
    category: "career",
    level: "Beginner",
    pathways: ["communication", "placement-prep"],
    audiences: ["school-students", "college-students", "graduates", "working-professionals", "beginners"],
    duration: "5 months",
    hours: hoursFor(5),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["Any level of English"],
    language: "English, with Hindi support",
    outcomes: [
      "Speak English confidently in everyday and professional settings",
      "Present ideas clearly to a group",
      "Write professional emails and run short meetings",
      "Pitch, negotiate and handle objections",
      "Clear HR interviews with a strong introduction",
    ],
    tools: ["Spoken English practice", "Presentations", "LinkedIn", "Mock interviews"],
    modules: spread(5, [
      ["English foundations", "Grammar, vocabulary and sentence formation.", ["Grammar", "Vocabulary", "Sentence formation"]],
      ["Spoken English", "Everyday conversations, listening and pronunciation.", ["Conversations", "Listening", "Pronunciation"]],
      ["Speaking confidence", "Work through hesitation and practise body language.", ["Hesitation", "Body language"]],
      ["Public speaking", "Stage presence, presentations and storytelling.", ["Stage presence", "Presentations", "Storytelling"]],
      ["Group communication", "Debates, discussions and team collaboration.", ["Debates", "Group discussions", "Teamwork"]],
      ["Business communication", "Write professional emails, run meetings and practise workplace etiquette.", ["Emails", "Meetings", "Workplace etiquette"]],
      ["Sales and negotiation", "Client conversations, pitches and responses to objections.", ["Client conversations", "Pitches", "Objections"]],
      ["Personal branding", "LinkedIn, professional identity and networking.", ["LinkedIn", "Professional identity", "Networking"]],
      ["Interview preparation", "Introductions, HR questions and mock interviews.", ["Introductions", "HR questions", "Mock interviews"]],
      ["Professional simulation", "Present a proposal and handle follow-up questions in a simulated meeting.", ["Proposal", "Follow-up questions", "Simulated meeting"]],
    ]),
    projects: [
      { title: "English-speaking club", summary: "Regular practice in a friendly group." },
      { title: "Weekly debates", summary: "Argue a side, listen and respond." },
      { title: "Mock client meetings", summary: "Run a meeting from greeting to follow-up email." },
      { title: "Public speaking challenges", summary: "Short talks in front of the cohort." },
      { title: "Startup pitches", summary: "Pitch an idea and answer tough questions." },
    ],
    faqs: [{ q: "My English is weak. Can I join?", a: "Yes. The cohort starts with grammar, vocabulary and everyday conversation, with Hindi support while you build confidence." }],
    photo: "tableWriting",
    video: "presentsBatch",
  }),

  program({
    slug: "computer-ai-productivity",
    name: "Computer Fundamentals & AI Productivity",
    short: "MS Office, Google Workspace, Canva & AI tools",
    suits: "No computer experience needed",
    tagline: "Manage files, work with spreadsheets and use AI to prepare everyday documents and reports.",
    overview:
      "Start from computer and internet basics, then Microsoft Word, Excel and PowerPoint, Google Workspace and Canva. Use ChatGPT and Gemini for everyday work and check their output, stay safe online, and finish with an office simulation: invoices, reports and a résumé.",
    category: "career",
    level: "Beginner",
    pathways: ["computer-fundamentals"],
    audiences: ["school-students", "college-students", "graduates", "working-professionals", "beginners"],
    duration: "5 months",
    hours: hoursFor(5),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: ["No computer experience needed"],
    outcomes: [
      "Use a computer, files and the internet with confidence",
      "Create professional documents, spreadsheets and presentations",
      "Collaborate in Google Docs, Sheets, Drive and Forms",
      "Design posters and simple brand materials in Canva",
      "Use AI tools for everyday work, and stay safe online",
    ],
    tools: ["Windows", "MS Word, Excel & PowerPoint", "Google Workspace", "Canva", "ChatGPT & Gemini"],
    modules: spread(5, [
      ["Computer basics", "Hardware, software, operating systems and file management.", ["Hardware", "Software", "Operating systems", "File management"]],
      ["Internet essentials", "Browsing, research, email and online services.", ["Browsing", "Research", "Email", "Online services"]],
      ["Microsoft Word", "Create and format professional documents and reports.", ["Documents", "Formatting", "Reports"]],
      ["Excel", "Formulas, data management, charts and basic automation.", ["Formulas", "Data management", "Charts", "Basic automation"]],
      ["PowerPoint", "Plan presentations, visualise information and tell a clear story.", ["Planning slides", "Visualising information", "Storytelling"]],
      ["Google Workspace", "Collaborate using Docs, Sheets, Drive and Forms.", ["Docs", "Sheets", "Drive", "Forms"]],
      ["Digital design", "Create posters, presentations and basic brand materials in Canva.", ["Canva", "Posters", "Brand materials"]],
      ["AI productivity", "Use ChatGPT and Gemini for research and everyday tasks, and verify the output.", ["ChatGPT", "Gemini", "Verifying output"]],
      ["Digital safety", "Recognise online fraud, manage passwords and protect personal data.", ["Online fraud", "Passwords", "Personal data"]],
      ["Workplace applications", "Prepare invoices, business reports and résumés in an office simulation.", ["Invoices", "Business reports", "Résumés"]],
    ]),
    projects: [
      { title: "Automated expense tracker", summary: "A spreadsheet that totals and charts your spending." },
      { title: "Inventory sheet", summary: "Track stock for a small shop." },
      { title: "Professional presentation", summary: "A clear deck on a topic you choose." },
      { title: "Digital business catalogue", summary: "A product catalogue designed in Canva." },
      { title: "Office management workflow", summary: "Forms, sheets and documents working together." },
    ],
    faqs: [{ q: "I have never used a computer. Is that okay?", a: "Yes. The cohort starts from switching on the computer and managing files, and the centre has computers you can use." }],
    photo: "hoodieHeadphones",
    video: "studying",
  }),
];

/**
 * COMPUTER & OFFICE COURSES: shorter, job-focused skill courses, listed separately from the ten
 * flagship cohorts (category "skills"). Same centre, same fee plans; durations include buffer
 * for practice and revision.
 */
type CourseDraft = Pick<Draft, "slug" | "name" | "short" | "tagline" | "overview" | "outcomes" | "tools" | "projects" | "photo"> & {
  months: number;
  modules: ModuleRow[];
  pathways?: string[];
  faqs?: FAQ[];
  prerequisites?: string[];
};

const course = (c: CourseDraft) =>
  program({
    slug: c.slug,
    name: c.name,
    short: c.short,
    suits: "No experience needed",
    tagline: c.tagline,
    overview: c.overview,
    category: "skills",
    level: "Beginner",
    pathways: c.pathways ?? ["office-skills"],
    audiences: ["school-students", "college-students", "graduates", "working-professionals", "beginners"],
    duration: `${c.months} months`,
    hours: hoursFor(c.months),
    schedule: SCHEDULE,
    batches: ALL_TIMINGS,
    prerequisites: c.prerequisites ?? ["No experience needed"],
    outcomes: c.outcomes,
    tools: c.tools,
    modules: spread(c.months, c.modules),
    projects: c.projects,
    faqs: c.faqs ?? [],
    photo: c.photo,
    video: "studying",
  });

export const courses: Program[] = [
  course({
    slug: "basic-computer-applications",
    name: "Basic Computer Applications",
    short: "Computer basics, internet & MS Office",
    tagline: "Learn to use a computer with confidence: files, internet, email and everyday office work.",
    overview: "Start from switching on the computer, then files and folders, the internet and email, MS Word, Excel and PowerPoint, and staying safe online. Ideal before any job or college course.",
    months: 4,
    pathways: ["computer-fundamentals", "office-skills"],
    outcomes: ["Use Windows, files and folders", "Browse, search and use email", "Create documents, sheets and slides", "Stay safe from online fraud"],
    tools: ["Windows", "MS Word", "MS Excel", "MS PowerPoint", "Gmail"],
    modules: [
      ["Computer basics", "Parts of a computer, Windows, keyboard and mouse.", ["Hardware & software", "Windows", "Keyboard & mouse"]],
      ["Files and folders", "Create, save, find and organise your work.", ["Files & folders", "Saving & finding", "Pen drives"]],
      ["Internet and email", "Browsing, searching, email and online forms.", ["Browsing", "Search", "Email", "Online forms"]],
      ["MS Word", "Letters, applications and simple reports.", ["Typing & formatting", "Tables", "Printing"]],
      ["MS Excel and PowerPoint", "Simple sheets, totals and a short presentation.", ["Basic formulas", "Charts", "Slides"]],
      ["Digital safety", "Passwords, OTP fraud and protecting personal data.", ["Passwords", "OTP fraud", "Privacy"]],
    ],
    projects: [
      { title: "Job application letter", summary: "Written and formatted in MS Word." },
      { title: "Monthly expense sheet", summary: "A simple Excel sheet with totals." },
    ],
    photo: "hoodieHeadphones",
  }),

  course({
    slug: "advanced-excel",
    name: "Advanced Excel",
    short: "Formulas, pivot tables, dashboards & MIS",
    tagline: "Go from basic sheets to formulas, pivot tables, dashboards and MIS reports that offices use every day.",
    overview: "Master Excel formulas and lookups, data cleaning, pivot tables, charts and dashboards, Power Query and macros, and build the MIS reports companies ask for in interviews.",
    months: 4,
    prerequisites: ["Basic computer skills"],
    outcomes: ["Use lookups, logical and text formulas", "Clean and summarise data with pivot tables", "Build dashboards and MIS reports", "Automate repetitive work with Power Query and macros"],
    tools: ["MS Excel", "Power Query", "Macros", "Google Sheets"],
    modules: [
      ["Excel foundations", "Formatting, shortcuts and core formulas.", ["Shortcuts", "Formatting", "SUM, IF, COUNTIF"]],
      ["Lookups and logic", "VLOOKUP, XLOOKUP, INDEX-MATCH and nested conditions.", ["VLOOKUP & XLOOKUP", "INDEX-MATCH", "Nested IF"]],
      ["Data cleaning", "Text functions, sorting, filtering and validation.", ["Text functions", "Sort & filter", "Data validation"]],
      ["Pivot tables and charts", "Summarise large data and visualise it.", ["Pivot tables", "Charts", "Slicers"]],
      ["Dashboards and MIS", "Build MIS reports and interactive dashboards.", ["MIS reports", "Dashboards"]],
      ["Automation", "Power Query and recorded macros.", ["Power Query", "Macros"]],
    ],
    projects: [
      { title: "Sales MIS report", summary: "Monthly sales summary with pivot tables." },
      { title: "Interactive dashboard", summary: "A one-page dashboard with slicers." },
    ],
    pathways: ["office-skills", "data-analytics"],
    photo: "dashboardLaptop",
  }),

  course({
    slug: "ms-office",
    name: "MS Office",
    short: "Word, Excel, PowerPoint & Outlook",
    tagline: "Create professional documents, spreadsheets, presentations and emails with Microsoft Office.",
    overview: "A complete MS Office course: Word for letters and reports, Excel for data and calculations, PowerPoint for presentations and Outlook for professional email.",
    months: 4,
    prerequisites: ["Basic computer skills"],
    outcomes: ["Format professional documents in Word", "Work with data and formulas in Excel", "Design clear presentations in PowerPoint", "Manage email and calendars in Outlook"],
    tools: ["MS Word", "MS Excel", "MS PowerPoint", "MS Outlook"],
    modules: [
      ["MS Word", "Letters, reports, tables, mail merge and templates.", ["Formatting", "Tables", "Mail merge", "Templates"]],
      ["MS Excel", "Formulas, charts, sorting and filtering.", ["Formulas", "Charts", "Sort & filter"]],
      ["MS PowerPoint", "Slides, layouts, animation and presenting.", ["Layouts", "Animation", "Presenting"]],
      ["MS Outlook", "Professional email, calendars and contacts.", ["Email", "Calendar", "Contacts"]],
      ["Office project", "Use all four together on a real office task.", ["Combined project"]],
    ],
    projects: [
      { title: "Company report", summary: "A formatted Word report with tables and charts." },
      { title: "Business presentation", summary: "A clear PowerPoint deck for a small business." },
    ],
    photo: "officeWorks",
  }),

  course({
    slug: "tally",
    name: "Tally Training",
    short: "Tally Prime, GST & accounting",
    tagline: "Learn accounting in Tally Prime: vouchers, inventory, GST, payroll and reports for office and accounts jobs.",
    overview: "Learn basic accounting, then Tally Prime from company creation to vouchers, inventory, GST billing and returns, TDS, payroll and financial reports, with practice on real business entries.",
    months: 5,
    pathways: ["office-skills"],
    prerequisites: ["Basic computer skills", "No accounting background needed"],
    outcomes: ["Understand basic accounting and journal entries", "Create companies, ledgers and vouchers in Tally Prime", "Manage inventory and GST billing", "Prepare payroll and financial reports"],
    tools: ["Tally Prime", "GST portal basics", "MS Excel"],
    modules: [
      ["Accounting basics", "Debit, credit, journal entries and ledgers.", ["Golden rules", "Journal", "Ledgers"]],
      ["Tally Prime setup", "Companies, groups, ledgers and vouchers.", ["Company creation", "Ledgers", "Vouchers"]],
      ["Inventory", "Stock items, godowns, purchase and sales.", ["Stock items", "Purchase & sales", "Godowns"]],
      ["GST and TDS", "GST invoices, returns and TDS entries.", ["GST billing", "GST returns", "TDS"]],
      ["Payroll", "Employees, salary structures and payslips.", ["Employees", "Salary", "Payslips"]],
      ["Reports", "Balance sheet, profit and loss, and MIS from Tally.", ["Balance sheet", "Profit & loss", "Ratios"]],
    ],
    projects: [
      { title: "Shop accounts for a month", summary: "Record a small business's entries end to end." },
      { title: "GST invoices and return", summary: "Bill customers and prepare a GST summary." },
    ],
    photo: "tableWriting",
  }),

  course({
    slug: "graphic-designing",
    name: "Graphic Designing",
    short: "Photoshop, Illustrator, CorelDRAW & Canva",
    tagline: "Design posters, logos, social media posts and brand materials with professional tools.",
    overview: "Learn design basics, then Photoshop, Illustrator, CorelDRAW and Canva. Design logos, posters, social posts, banners and packaging, and build a portfolio for clients and jobs.",
    months: 6,
    pathways: ["graphic-design"],
    outcomes: ["Apply colour, typography and layout", "Edit photos in Photoshop", "Create logos and vector art in Illustrator and CorelDRAW", "Design social posts and print materials", "Build a design portfolio"],
    tools: ["Adobe Photoshop", "Adobe Illustrator", "CorelDRAW", "Canva", "AI image tools"],
    modules: [
      ["Design basics", "Colour, typography, layout and composition.", ["Colour", "Typography", "Layout"]],
      ["Photoshop", "Photo editing, retouching and compositing.", ["Editing", "Retouching", "Compositing"]],
      ["Illustrator", "Vector shapes, logos and icons.", ["Vectors", "Logos", "Icons"]],
      ["CorelDRAW", "Print layouts, flex banners and visiting cards.", ["Print layouts", "Banners", "Visiting cards"]],
      ["Social media and Canva", "Posts, reels covers and quick brand designs.", ["Social posts", "Canva", "Templates"]],
      ["Branding and portfolio", "A full brand kit and your portfolio.", ["Brand kit", "Portfolio"]],
    ],
    projects: [
      { title: "Brand kit for a local shop", summary: "Logo, colours, visiting card and banner." },
      { title: "Social media campaign", summary: "A month of posts for one brand." },
    ],
    photo: "studentLaptop",
  }),

  course({
    slug: "hindi-english-typing",
    name: "Hindi & English Typing",
    short: "Touch typing, Hindi (Mangal/Krutidev) & speed",
    tagline: "Type fast and accurately in English and Hindi for government exams, data entry and office jobs.",
    overview: "Learn touch typing from the home row, build speed and accuracy in English, then Hindi typing in Mangal (Unicode) and Krutidev, with regular speed tests for exams and jobs.",
    months: 3,
    outcomes: ["Touch-type without looking at the keyboard", "Reach exam-level English typing speed", "Type in Hindi using Mangal and Krutidev", "Pass timed typing tests"],
    tools: ["Typing tutor software", "MS Word", "Mangal (Unicode)", "Krutidev"],
    modules: [
      ["Touch typing", "Home row, finger positions and posture.", ["Home row", "Finger positions", "Posture"]],
      ["English speed", "Words, sentences and paragraphs with accuracy.", ["Speed drills", "Accuracy"]],
      ["Hindi typing", "Mangal (Unicode) and Krutidev layouts.", ["Mangal", "Krutidev", "Remington"]],
      ["Exam practice", "Timed speed tests for exams and jobs.", ["Timed tests", "Error correction"]],
    ],
    projects: [{ title: "Speed test record", summary: "Your weekly speed and accuracy, tracked to the goal." }],
    photo: "laptopColour",
  }),

  course({
    slug: "digital-marketing-course",
    name: "Digital Marketing",
    short: "Social media, SEO, Google & Meta ads",
    tagline: "A practical short course in social media, SEO and online ads to grow a business or start freelancing.",
    overview: "Learn social media marketing, content planning, SEO basics, Google My Business, Meta and Google Ads, and simple reporting. For a deeper path, see the Digital Marketing & AI Growth cohort.",
    months: 5,
    pathways: ["digital-marketing"],
    outcomes: ["Plan and post content on Instagram, Facebook and YouTube", "Set up Google My Business for a local shop", "Run small Meta and Google ad campaigns", "Report results to a client"],
    tools: ["Instagram & Facebook", "YouTube", "Google My Business", "Meta Ads", "Google Ads", "Canva"],
    modules: [
      ["Marketing basics", "How customers find and choose a business online.", ["Audience", "Offer", "Funnel"]],
      ["Social media", "Content plans, posts and reels for business.", ["Instagram", "Facebook", "YouTube"]],
      ["SEO and Google My Business", "Get found on Google and Maps.", ["SEO basics", "Google My Business"]],
      ["Online ads", "Meta and Google ads on a small budget.", ["Meta Ads", "Google Ads", "Budgeting"]],
      ["Reporting and freelancing", "Measure results and find your first clients.", ["Reports", "Freelancing"]],
    ],
    projects: [{ title: "Local business promotion", summary: "Social posts, Google profile and one ad campaign for a Dewas business." }],
    photo: "marketingBoard",
  }),

  course({
    slug: "ai-tools",
    name: "AI Tools",
    short: "ChatGPT, Gemini, Canva AI & more",
    tagline: "Use AI tools to write, research, design and work faster, and check what they give you.",
    overview: "Learn prompting, then ChatGPT, Gemini and Claude for writing and research, AI for images, presentations and video, AI in Excel and Google Sheets, and safe, responsible use.",
    months: 4,
    pathways: ["computer-fundamentals", "generative-ai"],
    prerequisites: ["Basic computer skills"],
    outcomes: ["Write clear prompts that get useful answers", "Use AI for writing, research and study", "Create images, slides and short videos with AI", "Check AI output and use it safely"],
    tools: ["ChatGPT", "Gemini", "Claude", "Canva AI", "Copilot", "AI video tools"],
    modules: [
      ["How AI tools work", "What they can and can't do.", ["AI basics", "Limits & mistakes"]],
      ["Prompting", "Clear instructions, examples and follow-ups.", ["Prompt patterns", "Follow-ups"]],
      ["Writing and research", "Emails, notes, summaries and research with sources.", ["Writing", "Summaries", "Research"]],
      ["Design and media", "AI images, presentations and short videos.", ["Images", "Slides", "Video"]],
      ["AI at work", "AI in Excel, Sheets and everyday office tasks.", ["Excel & Sheets", "Office tasks"]],
      ["Safe use", "Privacy, fact-checking and responsible use.", ["Privacy", "Fact-checking"]],
    ],
    projects: [{ title: "AI work kit", summary: "Your own prompt library for study and office work." }],
    photo: "aiChip",
  }),

  course({
    slug: "data-entry",
    name: "Data Entry",
    short: "Fast typing, Excel & online forms",
    tagline: "Learn fast, accurate data entry in Excel, Google Sheets and online forms for office and work-from-home jobs.",
    overview: "Build typing speed and accuracy, then data entry in Excel and Google Sheets, online forms and portals, checking and cleaning data, and the basics of working with clients and deadlines.",
    months: 3,
    outcomes: ["Enter data quickly and accurately", "Work in Excel, Google Sheets and online forms", "Check and clean data before you submit", "Meet deadlines on real data-entry tasks"],
    tools: ["MS Excel", "Google Sheets", "Google Forms", "Typing tutor"],
    modules: [
      ["Typing speed", "Touch typing and accuracy drills.", ["Touch typing", "Accuracy"]],
      ["Excel and Sheets", "Entering, formatting and checking data.", ["Data entry", "Formatting", "Checks"]],
      ["Forms and portals", "Online forms, scanning and uploading documents.", ["Online forms", "Uploads"]],
      ["Quality and deadlines", "Cleaning data and delivering on time.", ["Data cleaning", "Deadlines"]],
    ],
    projects: [{ title: "1,000-record entry task", summary: "Enter, check and deliver a real-style data set." }],
    photo: "laptopTable",
  }),

  course({
    slug: "office-automation",
    name: "Office Automation",
    short: "MS Office, Google Workspace & automation",
    tagline: "Run day-to-day office work faster with MS Office, Google Workspace, templates and simple automation.",
    overview: "Learn MS Office and Google Workspace for office work, file management and email, templates and mail merge, Excel automation with macros, and AI tools that save time every day.",
    months: 4,
    prerequisites: ["Basic computer skills"],
    outcomes: ["Handle documents, sheets and email for an office", "Collaborate in Google Docs, Sheets and Drive", "Use templates, mail merge and macros to save time", "Use AI tools for everyday office tasks"],
    tools: ["MS Office", "Google Workspace", "Mail merge", "Excel macros", "AI tools"],
    modules: [
      ["Office essentials", "Files, email, printing and scanning.", ["File management", "Email", "Printer & scanner"]],
      ["MS Office for work", "Letters, reports, sheets and presentations.", ["Word", "Excel", "PowerPoint"]],
      ["Google Workspace", "Docs, Sheets, Drive, Forms and Calendar.", ["Docs & Sheets", "Drive", "Forms", "Calendar"]],
      ["Automation", "Templates, mail merge and Excel macros.", ["Templates", "Mail merge", "Macros"]],
      ["AI for the office", "Draft, summarise and organise with AI.", ["Drafting", "Summaries"]],
    ],
    projects: [{ title: "Office workflow", summary: "A form, a sheet and an auto-filled letter working together." }],
    photo: "officeWorks",
  }),
];

/** Everything on the site: the ten flagship cohorts first, then the computer & office courses. */
export const programs: Program[] = [...flagship, ...courses];

export const programBySlug = (slug: string) => programs.find((p) => p.slug === slug);
