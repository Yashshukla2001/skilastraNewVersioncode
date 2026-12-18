import { firstMonth } from "./first-month";
import { dsaMustDoCount, dsaSheet, dsaSheetCount } from "./dsa-sheet";

/**
 * GUIDES (/guides)
 * ----------------
 * Plain-language articles for students and parents. They answer the questions people search
 * for ("options after 12th", "how to start DSA", "learn AI from zero"), so they bring in
 * visitors who aren't looking for Skilastra yet, and each one ends at the cohorts and the
 * first month.
 *
 * Rules: written by "the Skilastra team" (never a made-up person), no salary figures,
 * placement numbers or statistics we can't source, nothing that will be wrong next year
 * without a "check the current rules" line, and "cohort", never "course", for our own
 * programmes. Admission rules, fees and exam details change, so point people to the official
 * source instead of quoting them.
 *
 * Inline formatting in any text: **bold** and [link text](/path). Internal paths open in the
 * same tab, full URLs in a new one.
 */

export type GuideBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string; id: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; items: { title: string; text: string }[] }
  | { type: "note"; text: string };

export interface Guide {
  slug: string;
  title: string;
  /** A few words for the breadcrumb and link lists. */
  short: string;
  /** Short line for search results and the guide's opening paragraph (about 150 characters). */
  description: string;
  /** Topic label, e.g. "Careers". */
  topic: string;
  /** Handwritten note under the title: who it's for. */
  forWhom: string;
  /** ISO dates. */
  published: string;
  updated?: string;
  /** Cohort slugs to suggest at the end. */
  cohorts: string[];
  blocks: GuideBlock[];
}

const must = (ids: string[]) => dsaSheet.filter((t) => ids.includes(t.id)).reduce((n, t) => n + t.problems.filter((p) => p.must).length, 0);
const stepNo = (id: string) => dsaSheet.findIndex((t) => t.id === id) + 1;

export const guides: Guide[] = [
  {
    slug: "after-12th-computer-careers",
    short: "After 12th, into computers",
    title: "After 12th and into computers: your options, in plain words",
    description: "BTech, BCA, BSc or a diploma? What each path is like, who it suits, and what to start learning alongside it, whichever stream you're from.",
    topic: "Careers",
    forWhom: "for class 11 and 12 students, and their parents",
    published: "2026-10-13",
    cohorts: ["python", "c-programming", "web-development"],
    blocks: [
      {
        type: "p",
        text: "If you like computers, the choice after 12th usually comes down to four doors: an engineering degree, a computer applications degree, a science degree or a diploma. None of them is the only way into tech. What matters just as much is what you build while you study.",
      },
      { type: "h2", id: "paths", text: "The four common paths" },
      {
        type: "steps",
        items: [
          {
            title: "BTech or BE in Computer Science or IT",
            text: "Four years. Most seats are filled through entrance exams such as JEE Main and state counselling, and you'll usually need physics and maths in 12th. Heavy on maths and engineering foundations, with the widest range of roles later.",
          },
          {
            title: "BCA, Bachelor of Computer Applications",
            text: "Three years, and many universities now offer a fourth, honours year under NEP 2020. Programming, databases and applications from the first semester. Many colleges admit students from any stream, while some ask for maths in 12th, so check the eligibility first.",
          },
          {
            title: "BSc in Computer Science or IT",
            text: "Three or four years. More theory and maths than BCA, and a good base if you might want an MSc or research later. It usually needs maths in 12th.",
          },
          {
            title: "Diploma in Computer Engineering",
            text: "A polytechnic diploma of about three years, open after 10th as well. Practical and shorter, and diploma holders can usually join the second year of a BTech through lateral entry.",
          },
        ],
      },
      { type: "h2", id: "which", text: "Which one suits you?" },
      {
        type: "list",
        items: [
          "**You enjoy maths and want the broadest choice later:** BTech or BE.",
          "**You want to start programming early, or you're from commerce or arts:** BCA, after checking the maths requirement.",
          "**You like theory and might study further:** BSc.",
          "**You want something hands-on sooner, or you're deciding after 10th:** a diploma.",
        ],
      },
      {
        type: "note",
        text: "Seats, fees, eligibility and exam dates change every year and differ from college to college. Confirm them with the college or the official counselling website before you decide.",
      },
      { type: "h2", id: "alongside", text: "What to learn alongside any degree" },
      {
        type: "p",
        text: "A degree teaches the foundations. Employers and clients look at what you can actually do. Whichever door you pick, use the first year to build a habit:",
      },
      {
        type: "steps",
        items: [
          { title: "Learn one language properly", text: "Python is the gentlest start, and C shows you how a computer really works. Pick one and finish it before starting another." },
          { title: "Use Git from day one", text: "Put every exercise and project on GitHub, so your progress is visible and nothing gets lost." },
          { title: "Build something every couple of months", text: "A quiz, a budget tracker, a website for a local shop. Small and finished beats big and abandoned." },
          { title: "Start DSA in your second year", text: "A few problems a week is enough to begin. Our [free DSA sheet](/resources/dsa-sheet) puts them in a sensible order." },
          { title: "Show your work", text: "A short write-up of each project on GitHub or LinkedIn says more than a list of certificates." },
        ],
      },
      { type: "h2", id: "parents", text: "If you're a parent" },
      {
        type: "p",
        text: "Ask what your child enjoys doing on a computer: making things, fixing things, or understanding how they work. That usually points to the right door better than rankings do. When you visit a college, ask to see the labs and ask what students build in their first year.",
      },
      {
        type: "note",
        text: "Not sure which skill to start with? The [cohort finder](/cohort-finder) asks five quick questions and suggests one, with the reasons. Or [visit the centre](/dewas#visit) and talk it through with a mentor.",
      },
    ],
  },
  {
    slug: "bca-plan-year-by-year",
    short: "BCA, year by year",
    title: "BCA, year by year: what to learn so you graduate with real skills",
    description: "A practical plan for BCA students: what to focus on each year, the projects worth building, and when to start DSA, internships and interview practice.",
    topic: "Careers",
    forWhom: "for BCA students, from the first semester",
    published: "2026-10-13",
    cohorts: ["c-programming", "web-development", "dsa", "launchpad"],
    blocks: [
      {
        type: "p",
        text: "BCA gives you three or four years and a syllabus. What you do outside the syllabus decides how ready you feel at the end. Here is the plan we'd follow, year by year. Fit it around your university's subjects and your own pace.",
      },
      { type: "h2", id: "first-year", text: "First year: foundations and habits" },
      {
        type: "list",
        items: [
          "Get properly comfortable with one language. Many BCA programmes begin with C, and Python makes a good second.",
          "Learn the everyday basics: files and folders, the command line, and how the internet works.",
          "Start using Git and GitHub, even for small exercises.",
          "Build two small projects, such as a marks calculator or a quiz, and put them on GitHub.",
        ],
      },
      { type: "p", text: "Aim for steady over fast. An hour a day does more than one long weekend a month." },
      { type: "h2", id: "second-year", text: "Second year: build real things" },
      {
        type: "list",
        items: [
          "Choose a direction to try first: web development (HTML, CSS and JavaScript, then React and a backend) or Java with object-oriented programming. Either gives you something to build with.",
          "Learn SQL properly. Almost every application stores data somewhere.",
          "Start DSA gently with arrays, strings and hashing, a few problems a week. The [free DSA sheet](/resources/dsa-sheet) is in the order we'd do them.",
          "Build one project that someone actually uses: a site for a family business, a tool for your class, a registration page for a college event.",
          "Take part in hackathons and coding contests. Finishing one teaches you more than starting five tutorials.",
        ],
      },
      { type: "h2", id: "third-year", text: "Third year: specialise and show your work" },
      {
        type: "list",
        items: [
          "Go deeper in one area, full stack, data, AI or digital marketing, depending on what you enjoyed most in second year.",
          "Do an internship or an internship-style project. Ask what you'll build, who will review your work and whether anything is paid, and get the answers in writing.",
          "Keep DSA going. Trees, graphs and dynamic programming come up in many technical interviews.",
          "Prepare your proof: a one-page resume, a tidy GitHub and two or three projects you can explain from start to finish.",
          "Practise interviews out loud: aptitude, talking through your projects, and a few mock technical rounds.",
        ],
      },
      { type: "h2", id: "honours", text: "If your BCA has a fourth, honours year" },
      { type: "p", text: "Use it for one substantial project or research piece, ideally with real users or a real dataset, and for a longer internship." },
      { type: "h2", id: "traps", text: "Common traps" },
      {
        type: "list",
        items: [
          "Collecting certificates instead of building projects.",
          "Watching tutorials without typing the code yourself.",
          "Leaving DSA and interview practice to the last semester.",
          "Switching to a new language every month.",
        ],
      },
      {
        type: "note",
        text: "Want to do this with a mentor in the room? Skilastra's cohorts in Dewas work the same build-first way, and you can visit the centre before you join. [See the missionts](/programs).",
      },
    ],
  },
  {
    slug: "dsa-in-30-days",
    short: "DSA in 30 days",
    title: "DSA in 30 days: a day-by-day plan with our free sheet",
    description: `A realistic 30-day plan for the ${dsaMustDoCount} must-do problems on Skilastra's free DSA sheet: what to cover each week, a daily routine and how to revise.`,
    topic: "Practice",
    forWhom: "for anyone preparing for coding interviews",
    published: "2026-10-13",
    cohorts: ["dsa", "java-dsa", "aptitude-interview-prep"],
    blocks: [
      {
        type: "p",
        text: `Our [free DSA sheet](/resources/dsa-sheet) has ${dsaSheetCount} problems in ${dsaSheet.length} steps. That's months of practice, and you don't need all of it at once. The ${dsaMustDoCount} must-do picks are the ones we'd solve first if time were short. This plan covers them in about 30 days, at two to three hours a day.`,
      },
      { type: "note", text: "Thirty days is a target, not a test. If a week takes ten days, that's fine: the order matters more than the speed." },
      { type: "h2", id: "before", text: "Before you start" },
      {
        type: "list",
        items: [
          "Pick one language and stay with it. C++, Java, Python and JavaScript all work.",
          "Know that language's basics first: loops, functions, arrays and strings.",
          "Switch on the sheet's **Must-do** filter, so only the picks show.",
          "Ticks, stars and notes are saved in your browser, so use the same device each day.",
        ],
      },
      { type: "h2", id: "plan", text: "The 30 days" },
      {
        type: "steps",
        items: [
          {
            title: "Days 1–7: warm-up, arrays, strings and hashing",
            text: `Steps ${stepNo("basics")} to ${stepNo("hashing")}, ${must(["basics", "arrays", "strings", "hashing"])} must-do problems. This week is about turning a problem into loops and picking the right data structure.`,
          },
          {
            title: "Days 8–14: two pointers to sorting",
            text: `Steps ${stepNo("two-pointers")} to ${stepNo("sorting-intervals")}: two pointers, sliding window, prefix sums, binary search, and sorting and intervals. ${must(["two-pointers", "sliding-window", "prefix-sums", "binary-search", "sorting-intervals"])} must-dos, and patterns you'll see again and again.`,
          },
          {
            title: "Days 15–21: recursion to greedy",
            text: `Steps ${stepNo("backtracking")} to ${stepNo("greedy")}: recursion and backtracking, linked lists, stacks and queues, heaps, and greedy. ${must(["backtracking", "linked-lists", "stacks-queues", "heaps", "greedy"])} must-dos.`,
          },
          {
            title: "Days 22–27: trees and graphs",
            text: `Steps ${stepNo("trees")} to ${stepNo("advanced-graphs")}: binary trees, binary search trees, tries, graphs, then shortest paths and union-find. ${must(["trees", "bst", "tries", "graphs", "advanced-graphs"])} must-dos. It's the busiest week, so if you fall behind, this is the place to take extra days.`,
          },
          {
            title: "Days 28–30: start dynamic programming",
            text: `Begin step ${stepNo("dp-1d")}, dynamic programming in one dimension. DP and the last steps (grids and intervals, strings, bit manipulation) usually need more than three days, so carry on at the same pace after day 30.`,
          },
        ],
      },
      { type: "h2", id: "routine", text: "A daily routine that works" },
      {
        type: "steps",
        items: [
          { title: "15 minutes: redo", text: "Solve one starred problem from an earlier day again, without looking at your old code." },
          { title: "90 minutes: new problems", text: "Three or four must-dos. Give each one 30 to 40 minutes before you read a hint." },
          { title: "15 minutes: notes", text: "Write one line per problem: the idea that made it work. The sheet keeps a note next to each problem." },
          { title: "Star what needed help", text: "Anything you solved with a hint gets a star, so it comes back for revision." },
        ],
      },
      { type: "h2", id: "revise", text: "Revision days" },
      {
        type: "p",
        text: "Every seventh day, skip new problems and redo your starred ones from scratch. If you can solve one cleanly a week later, take the star off. That is the moment it's actually learnt.",
      },
      { type: "h2", id: "stuck", text: "When you're stuck" },
      {
        type: "list",
        items: [
          "Write the slow, brute-force solution first. Then ask which work it repeats.",
          "Work through a tiny example by hand, on paper.",
          "After 40 minutes, read a hint or a solution, close it, and write the code yourself the next day.",
        ],
      },
      { type: "note", text: "Prefer to work through it with a cohort and a mentor? [Programming, DSA & Placement Prep](/programs/programming-dsa-placement), our in-person cohort, follows the same order, in person in Dewas." },
    ],
  },
  {
    slug: "book-a-demo-then-first-month",
    short: "Visit first, then decide",
    title: "Visit before you join, then what to check in your first month",
    description: "Visit the centre and meet a mentor before you enrol. Here is what to ask on a visit, what only the first weeks can show, and a checklist to judge any place you join.",
    topic: "How we teach",
    forWhom: "for students and parents comparing options",
    published: "2026-10-13",
    cohorts: [],
    blocks: [
      { type: "p", text: firstMonth.body },
      {
        type: "p",
        text: `So book a campus visit first, meet the team and ask your questions. ${firstMonth.offer.price}`,
      },
      { type: "h2", id: "month", text: "What the first month shows you that a visit can't" },
      {
        type: "list",
        items: [
          "Whether the explanations work for you, on the hard days as well as the easy ones.",
          "Whether the timetable really fits around college or work, every week rather than once.",
          "Whether you're building things. By the end of the month you should have written real code and finished at least one small piece of work.",
          "Whether you get help when you're stuck, and how quickly.",
        ],
      },
      { type: "h2", id: "checklist", text: "A checklist for your first month, anywhere" },
      { type: "p", text: "Use this wherever you join, not only with us." },
      {
        type: "steps",
        items: [
          { title: "Did you do the real work in week one?", text: "Writing code, building a page, running a campaign: whatever the subject is, you should be doing it, not just watching." },
          { title: "Is there help when you're stuck?", text: "Someone in the room, or an answer within a day." },
          { title: "Does the mentor know where you are?", text: "The cohort should be small enough that your mentor knows your name and what you're working on." },
          { title: "Have you finished something you could show?", text: "Even something small. Finishing is a skill." },
          { title: "Is everything about money in writing?", text: "The full fee, what it includes and the refund terms, given to you before you pay." },
          { title: "Can you see what earlier students built?", text: "Real projects you can open and look at, not just a list of names." },
        ],
      },
      { type: "p", text: "If most answers are yes, keep going. If they aren't, you've spent a month finding out, not a year." },
      { type: "note", text: "Ready? [Book a campus visit](/dewas#visit): we'll fix a time, show you around and answer your questions." },
    ],
  },
  {
    slug: "ai-for-beginners",
    short: "AI from zero",
    title: "Learning AI from zero: where to start and in what order",
    description: "No maths degree needed to begin. A plain order for learning AI as a beginner, from Python and data to machine learning, generative AI and automation.",
    topic: "AI",
    forWhom: "for complete beginners, students or working",
    published: "2026-10-13",
    cohorts: ["python", "data-analytics", "ai-ml", "generative-ai", "ai-automation"],
    blocks: [
      {
        type: "p",
        text: "AI can feel as if it changes every week, and the names of the tools do. The order to learn it in hasn't changed much. You don't need a maths degree to start, but you do need the patience to build up from the basics.",
      },
      { type: "h2", id: "goal", text: "First, decide what you want to do with it" },
      {
        type: "list",
        items: [
          "**Use AI tools well** in your studies or work: writing, research, design, marketing. You can start today. The skill is in asking clearly and checking the answers.",
          "**Build with AI:** apps that call language models, chatbots, tools that read documents. This needs programming.",
          "**Automate work with AI:** connect apps so tasks run by themselves, with AI steps in between. Low-code tools mean less programming.",
          "**Understand and train models:** machine learning and data science. This needs programming and some maths.",
        ],
      },
      { type: "p", text: "Most people end up doing a mix, but knowing where you're heading tells you where to start." },
      { type: "h2", id: "order", text: "A plain order to learn in" },
      {
        type: "steps",
        items: [
          { title: "Python", text: "The language most AI work is written in. Variables, loops, functions, files and calling web APIs are enough to begin." },
          { title: "Working with data", text: "Spreadsheets, then pandas and simple charts. AI is only as good as the data you give it, so this step is never wasted." },
          { title: "Just enough maths", text: "Averages, percentages, basic probability and the idea of a function. Pick up more, such as linear algebra and statistics, when a topic needs it, not all at the start." },
          { title: "Machine learning basics", text: "Train simple models on real datasets with scikit-learn, and learn how to tell whether a model is actually any good." },
          { title: "Generative AI", text: "Use language-model APIs, write prompts that hold up, and build small apps that answer questions from your own documents." },
          { title: "Agents and automation", text: "Chain steps together so AI can handle multi-step work, with tools such as n8n or in code, and learn where a person still needs to check." },
        ],
      },
      { type: "h2", id: "using", text: "Using AI while you learn" },
      {
        type: "list",
        items: [
          "Ask AI to explain an error or an idea, then write the code yourself.",
          "Don't paste code you don't understand into a project. If you can't explain a line, you haven't learnt it yet.",
          "Check facts. Language models can be confidently wrong.",
          "Keep personal and confidential data out of public AI tools.",
        ],
      },
      { type: "h2", id: "projects", text: "Projects that teach the most" },
      {
        type: "list",
        items: [
          "A script that cleans up a messy spreadsheet and draws a chart from it.",
          "A model that predicts something you care about from a public dataset, with an honest note on how accurate it is.",
          "A chatbot that answers questions from a set of documents, such as your college's rules.",
          "An automation that saves you a real chore, like sorting form responses or drafting replies.",
        ],
      },
      {
        type: "note",
        text: "Prefer to learn with a mentor and a cohort? See [AI & Agentic AI Engineering](/programs/ai-agentic-ai) in Dewas: Python is taught from the start, so you don't need to know programming first.",
      },
    ],
  },
];

/** Reading time in minutes, at about 200 words a minute. */
export function readMinutes(g: Guide) {
  const text = g.blocks
    .map((b) => (b.type === "list" ? b.items.join(" ") : b.type === "steps" ? b.items.map((s) => `${s.title} ${s.text}`).join(" ") : b.text))
    .join(" ");
  return Math.max(3, Math.round(text.split(/\s+/).length / 200));
}

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
