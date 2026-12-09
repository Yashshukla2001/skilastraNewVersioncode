import type { Project } from "./types";
import { photos } from "./stock";

/**
 * PROJECTS
 * --------
 * No verified Skilastra projects were supplied, so these are SAMPLE entries
 * (sample: true). They render with a visible "Sample entry" label and are
 * hidden entirely when site.flags.showSampleContent is false.
 *
 * Replace them with real builds. Only list builder names with permission.
 */
export const projects: Project[] = [
  {
    slug: "sample-campus-lost-and-found",
    title: "Campus lost & found",
    problem: "Lost items on campus end up in WhatsApp groups and are rarely returned.",
    summary: "A simple web app where students post and claim lost items, with photo uploads and verified claims.",
    description:
      "This sample shows how a project page is structured. A real entry would describe how the team interviewed students, what they built first, what changed after feedback, and what they would do next. Replace this text with the builders' own account.",
    tech: ["React", "Node.js", "MongoDB"],
    pathway: "full-stack",
    team: [],
    image: photos.tableComputers.url,
    video: null,
    liveUrl: null,
    repoUrl: null,
    year: null,
    sample: true,
    hue: 0.55,
  },
  {
    slug: "sample-notes-assistant",
    title: "Notes study assistant",
    problem: "Students struggle to revise from long, scattered class notes.",
    summary: "An AI assistant that answers questions using only a student's own uploaded notes.",
    description:
      "This sample illustrates a generative AI project. A real entry would include a demo video, the retrieval approach used, its limitations, and links to the repository and live demo.",
    tech: ["LLM API", "Embeddings", "Next.js"],
    pathway: "generative-ai",
    team: [],
    image: photos.aiBrain.url,
    video: null,
    liveUrl: null,
    repoUrl: null,
    year: null,
    sample: true,
    hue: 0.12,
  },
  {
    slug: "sample-dsa-visualiser",
    title: "Sorting visualiser",
    problem: "Algorithm steps are hard to picture from code alone.",
    summary: "An interactive tool that animates sorting algorithms step by step, with complexity notes.",
    description:
      "This sample represents a DSA-focused build. A real entry would credit the builder (with permission), show the visualiser in action, and explain the design decisions.",
    tech: ["JavaScript", "Canvas", "Algorithms"],
    pathway: "dsa",
    team: [],
    image: photos.javaMonitor.url,
    video: null,
    liveUrl: null,
    repoUrl: null,
    year: null,
    sample: true,
    hue: 0.62,
  },
  {
    slug: "sample-local-shop-launch",
    title: "Local shop launch kit",
    problem: "Small neighbourhood shops have no simple way to get found online.",
    summary: "A one-page site template plus a content plan that a team used to launch a local business online.",
    description:
      "This sample shows a growth-focused project mixing a small website with a marketing plan. Replace with a real team's case study, results they can verify, and screenshots.",
    tech: ["HTML/CSS", "SEO basics", "Analytics"],
    pathway: "digital-marketing",
    team: [],
    image: photos.laptopColour.url,
    video: null,
    liveUrl: null,
    repoUrl: null,
    year: null,
    sample: true,
    hue: 0.08,
  },
  {
    slug: "sample-idea-pitch-board",
    title: "Idea pitch board",
    problem: "Student ideas rarely get structured feedback before they fizzle out.",
    summary: "A board where teams post problem statements and collect feedback from mentors and peers.",
    description:
      "This sample represents an innovation-track build. A real entry would show the prototype, the feedback received, and what the team learned.",
    tech: ["No-code", "Forms", "Prototyping"],
    pathway: "innovation",
    team: [],
    image: photos.sticky.url,
    video: null,
    liveUrl: null,
    repoUrl: null,
    year: null,
    sample: true,
    hue: 0.1,
  },
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);
