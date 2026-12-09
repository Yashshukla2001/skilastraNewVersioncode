import type { Pathway } from "./types";

/**
 * Areas of focus in the ecosystem. A pathway is only shown as an active
 * enrolment opportunity when at least one linked program has
 * availability "open" (see lib/programs.ts → pathwayStatus).
 */
export const pathways: Pathway[] = [
  {
    slug: "programming-languages",
    title: "Programming languages",
    summary: "Strong fundamentals in C, C++, Python and Java — the base every other skill builds on.",
    builds: ["Console apps and small games", "File-handling and data tools", "Clean, well-structured OOP code"],
    tools: ["C", "C++", "Python", "Java", "GCC", "VS Code"],
    hue: 0.6,
  },
  {
    slug: "software-development",
    title: "Software development",
    summary: "Writing real software the way teams do: version control, reviews, testing and shipping.",
    builds: ["Command-line tools and small utilities", "Team codebases with Git and pull requests", "Bug fixes and features on shared projects"],
    tools: ["Git", "GitHub", "JavaScript", "Python", "VS Code"],
    hue: 0.58,
  },
  {
    slug: "dsa",
    title: "Data structures & algorithms",
    summary: "Problem-solving fundamentals that make you a sharper engineer and a calmer interviewee.",
    builds: ["Pattern-by-pattern problem sets", "Timed practice and peer explanations", "Your own reference notes and solutions repo"],
    tools: ["C++", "Java", "Python", "LeetCode-style practice"],
    hue: 0.62,
  },
  {
    slug: "full-stack",
    title: "Full-stack development",
    summary: "From database to deployed interface — building complete web products end to end.",
    builds: ["REST APIs with authentication", "Responsive front ends", "Deployed apps with real users"],
    tools: ["MongoDB", "Express", "React", "Node.js", "Tailwind CSS"],
    hue: 0.52,
  },
  {
    slug: "data-analytics",
    title: "Data analytics",
    summary: "Turning messy data into clear answers with spreadsheets, SQL, Python and dashboards.",
    builds: ["Cleaned datasets and reports", "SQL queries on real business data", "Interactive Power BI dashboards"],
    tools: ["Excel", "SQL", "Power BI", "Tableau", "Pandas"],
    hue: 0.55,
  },
  {
    slug: "data-science",
    title: "Data science",
    summary: "Statistics, machine learning and storytelling to make predictions from data.",
    builds: ["Exploratory analyses", "Predictive models", "Data stories for real decisions"],
    tools: ["Python", "NumPy", "Pandas", "scikit-learn", "Jupyter"],
    hue: 0.62,
  },
  {
    slug: "ai-ml",
    title: "AI & machine learning",
    summary: "How machines learn — from classic ML to deep learning, computer vision and NLP.",
    builds: ["Classification and regression models", "Neural networks", "Deployed ML web apps"],
    tools: ["scikit-learn", "TensorFlow", "PyTorch", "OpenCV", "Streamlit"],
    hue: 0.12,
  },
  {
    slug: "generative-ai",
    title: "Generative AI & AI agents",
    summary: "Using large language models as building blocks: prompting, retrieval, tools and agents.",
    builds: ["Chat assistants grounded in your own documents", "Agents that call APIs and tools", "AI features inside full-stack apps"],
    tools: ["LLM APIs", "Embeddings", "Vector search", "Agent frameworks"],
    hue: 0.12,
  },
  {
    slug: "cyber-security",
    title: "Cyber security",
    summary: "Protecting systems and networks — and learning to think like an attacker, ethically.",
    builds: ["Secured lab networks", "Vulnerability assessment reports", "SOC-style incident investigations"],
    tools: ["Linux", "Wireshark", "Nmap", "Burp Suite", "Metasploit", "SIEM tools"],
    hue: 0.62,
  },
  {
    slug: "placement-prep",
    title: "Placement & interview prep",
    summary: "Aptitude, core CS subjects, resumes and mock interviews — getting ready to be hired.",
    builds: ["Aptitude mock-test scores", "An ATS-friendly resume", "Mock interview feedback"],
    tools: ["Aptitude sets", "Mock tests", "LinkedIn", "GitHub portfolio"],
    hue: 0.1,
  },
  {
    slug: "digital-marketing",
    title: "Digital marketing & growth",
    summary: "Getting real work in front of real people — content, analytics and growth experiments.",
    builds: ["Launch plans for student projects", "Content and social campaigns", "Simple analytics dashboards"],
    tools: ["Analytics", "Content tools", "SEO basics", "Social platforms"],
    hue: 0.08,
  },
  {
    slug: "innovation",
    title: "Innovation & entrepreneurship",
    summary: "Spotting problems worth solving, testing ideas quickly and pitching them with evidence.",
    builds: ["Problem-discovery interviews", "Prototypes and quick experiments", "Pitches to mentors and peers"],
    tools: ["Lean canvas", "Prototyping", "No-code tools", "Pitch decks"],
    hue: 0.1,
  },
  {
    slug: "industry-projects",
    title: "Industry projects & collaborative builds",
    summary: "Team builds on problems that look like real work, with feedback from people who do it.",
    builds: ["Multi-week team projects", "Demo days and showcases", "Portfolio-ready case studies"],
    tools: ["Agile rituals", "Code review", "Project boards", "Demo presentations"],
    hue: 0.55,
  },
];

export const pathwayBySlug = (slug: string) => pathways.find((p) => p.slug === slug);
