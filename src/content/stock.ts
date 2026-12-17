import type { MediaCredit } from "./types";

/**
 * LICENCE-FREE STOCK LIBRARY
 * --------------------------
 * Photos: Unsplash License (free for commercial use, no attribution required — we credit anyway).
 * Videos: Mixkit Free License (free for commercial use on websites, no attribution required).
 *
 * Every photo and clip below is now Skilastra's own, shot at the Dewas centre (public/media/real).
 * The u() and mk() helpers are kept for adding licence-free stock later, if ever needed.
 *
 * Self-hosting: run `npm run media:download` to copy every file below into /public/media/stock.
 * The site then serves the local copies automatically (see lib/media.ts).
 */

export interface StockPhoto {
  id: string;
  url: string; // images.unsplash.com base URL, no query
  alt: string;
  credit: MediaCredit;
}
export interface StockVideo {
  id: string;
  /** Base without resolution, e.g. https://assets.mixkit.co/videos/1728/1728 → -720.mp4 / -360.mp4 */
  base: string;
  title: string;
  credit: MediaCredit;
}

const u = (id: string, alt: string, name: string): StockPhoto => ({
  id,
  url: `https://images.unsplash.com/photo-${id}`,
  alt,
  credit: { name, source: "Unsplash" },
});
/** Skilastra's own photo, taken at the Dewas centre (public/media/real). */
const own = (file: string, alt: string): StockPhoto => ({
  id: file,
  url: `/media/real/${file}.jpg`,
  alt,
  credit: { name: "Skilastra", source: "Skilastra" },
});
/** Skilastra's own clip, filmed at the Dewas centre (public/media/real/video). */
const ownClip = (file: string, title: string): StockVideo => ({
  id: file,
  base: `/media/real/video/${file}.mp4`,
  title,
  credit: { name: "Skilastra", source: "Skilastra" },
});
const mk = (id: number, title: string): StockVideo => ({
  id: String(id),
  base: `https://assets.mixkit.co/videos/${id}/${id}`,
  title,
  credit: { name: "Mixkit", source: "Mixkit", url: `https://mixkit.co/free-stock-video/` },
});

export const photos = {
  // Code & screens
  codeChris: own("pair-at-laptop-2", "Two students coding on their laptops at Skilastra"),
  macbookCode: own("laptop-code-close-up", "A student writing code on a laptop at Skilastra Dewas"),
  laptopColour: own("laptop-code-hands", "Hands typing code on a laptop in the Skilastra lab"),
  reactEditor: own("video/pair-laptop", "Two students building an app together on a laptop at Skilastra"),
  javaMonitor: own("code-over-shoulder", "A student reviewing code on her laptop at Skilastra"),
  htmlLines: own("student-at-laptop", "A student building a web page on her laptop at Skilastra"),
  codeText: own("laptop-code-close-up-2", "Code open on a laptop during a Skilastra session"),
  colourfulJs: own("pair-at-laptop", "Two students working through code on a laptop at Skilastra"),
  macbookProgramming: own("yash-at-the-screen", "Yash Shukla working through a problem on the screen with the cohort"),
  pythonNote: own("python-dictionaries-class-2", "Students at their computers during a Python session at Skilastra"),
  laptopTable: own("laptop-code-close-up-2", "Code open on a laptop during a Skilastra session"),
  // Security
  padlockKeys: own("lab-rows", "Rows of computers in the Skilastra lab, Dewas"),
  padlockLaptop: own("lab-front-view", "The Skilastra computer lab in Dewas"),
  securityCode: own("lab-side-view", "Lab computers at the Skilastra centre in Dewas"),
  // Data
  analyticsGraphs: own("students-at-desks", "Students working at their desks in the Skilastra lab"),
  dashboardLaptop: own("student-coding-laptop-2", "A student writing Python code at Skilastra"),
  monitoringScreen: own("lab-lectern", "The mentor's desk at the front of the Skilastra lab"),
  dataScreen: own("class-with-projector-2", "Students following a session on the projector at Skilastra"),
  // Marketing
  marketingBoard: own("video/student-presenting", "A student presenting to the cohort at Skilastra"),
  socialSigns: own("batch-group-cheer", "A Skilastra cohort cheering together at the Dewas centre"),
  marketingTeam: own("mentor-guiding-class-2", "A mentor guiding students in the Skilastra lab"),
  // Students & teams coding
  pairCoding: own("students-coding-row", "Students in Skilastra T-shirts coding at the lab computers"),
  computerLab: own("dewas-lab-class-in-session", "A class in session in the Skilastra computer lab, Dewas"),
  tableComputers: own("students-at-desks", "Students working at their desks in the Skilastra lab"),
  classroomLaptop: own("student-coding-laptop", "A student writing code on her laptop at Skilastra"),
  twoAtComputer: own("students-coding-row-2", "Students typing code side by side at Skilastra"),
  hoodieHeadphones: own("student-at-monitor", "A student working at a lab computer at Skilastra"),
  laptopTwo: own("students-team-laptop", "A group of students working together on a laptop at Skilastra"),
  // Hackathons & build events
  officeWorks: own("students-at-desks-2", "Students working on laptops and lab computers at Skilastra"),
  laptopsRoom: own("class-with-projector", "Students at their computers with the session on the projector at Skilastra"),
  tablesLaptops: own("students-in-the-lab", "Students together in the Skilastra lab"),
  contestDesks: own("python-dictionaries-class", "A Python session in progress at Skilastra Dewas"),
  // Workshops & community
  projectorRoom: own("python-session-projector", "The full Skilastra lab during a projector session"),
  whiteboard: own("yash-teaching-python", "Mentor Yash Shukla teaching a Python session at Skilastra"),
  handsIn: own("students-together-lab", "Students together in the Skilastra lab, Dewas"),
  stickyNotes: own("mentor-guiding-class", "A mentor leading a session for students at Skilastra"),
  sticky: own("video/student-presents-batch", "A student presenting his idea to the cohort at Skilastra"),
  tableWriting: own("students-seated-lab", "Students and a visitor in the Skilastra lab"),
  campusGroup: own("students-and-visitor", "Students and a parent at the Skilastra centre"),
  // AI
  aiBrain: own("ai-agents-explains", "A student presenting an AI agent design at the whiteboard"),
  aiChip: own("ai-agents-pointing", "A student pointing to the coding agent in an AI workflow diagram"),
  aiSphere: own("ai-agents-whiteboard", "A student explaining an AI automation workflow on the whiteboard"),
  // More of Skilastra's own photos
  yashTeaching: own("yash-teaching-python-2", "Yash Shukla explaining Python dictionaries to a Skilastra cohort"),
  yashExplaining: own("yash-explaining-class", "Yash Shukla explaining a concept to the class"),
  yashExplaining2: own("yash-explaining-class-2", "Yash Shukla teaching a Python session at Skilastra"),
  classBanner: own("class-with-banner", "A Skilastra class with the Skilastra banner beside the screen"),
  yashScreen: own("yash-at-the-screen", "Yash Shukla at the screen during a Python session"),
  mentorBanner: own("mentor-session-banner", "A mentor-led session in the Skilastra lab"),
  projectorClass2: own("class-with-projector-2", "Students following a session on the projector at Skilastra"),
  pythonClass2: own("python-dictionaries-class-2", "Students at their computers during a Python session"),
  studentLaptop: own("student-at-laptop", "A student working on her laptop at Skilastra"),
  studentCoding2: own("student-coding-laptop-2", "A student writing Python code at Skilastra"),
  // Video stills (posters)
  vHandsCoding: own("video/hands-coding", "Hands typing code on a laptop"),
  vLaptopCode: own("video/laptop-code", "Code on a laptop screen in the Skilastra lab"),
  vBoard: own("video/board-explain", "Yash Shukla explaining code on the projector screen"),
  vStudentCoding: own("video/student-coding", "A student coding at a lab computer"),
  vMentor: own("video/mentor-teaching", "A mentor teaching a full cohort at Skilastra"),
  vStudentBuild: own("video/student-build", "A student building at the lab computers"),
  vClassSession: own("video/class-session", "A Skilastra session in progress"),
  vDesks: own("video/students-desks", "Students at their desks in the Skilastra lab"),
  vPresents: own("video/student-presents", "A student presenting his work to the mentor"),
  vClassWide: own("video/class-wide", "The full Skilastra lab during a session"),
  vRoom: own("video/students-room", "Students and a visitor in the Skilastra lab"),
  vSmiling: own("video/students-smiling", "Students smiling during a session at Skilastra"),
  vProjector: own("video/class-projector", "A student raising a hand during a projector session"),
  // New photos (December 2026)
  pairLaptop: own("pair-at-laptop", "Two students working through code on a laptop at Skilastra"),
  aiAgentsBoard: own("ai-agents-whiteboard", "A student explaining an AI agent workflow on the whiteboard"),
  aiAgentsTalk: own("ai-agents-explains-2", "A student walking through the research agent in her AI workflow"),
  sessionListening: own("session-listening", "Students listening during a session at Skilastra"),
  sessionListening2: own("session-listening-2", "Students and a visitor listening during a session at Skilastra"),
  labEmpty: own("lab-empty-wide", "The Skilastra computer lab in Dewas, ready for the next cohort"),
  labRows: own("lab-rows", "Rows of computers in the Skilastra lab, Dewas"),
  batchGroup: own("batch-group-photo", "A Skilastra cohort together at the Dewas centre"),
  batchCheer: own("batch-group-cheer", "A Skilastra cohort cheering together at the Dewas centre"),
  vAiAgents: own("video/ai-agents-board", "A student explaining an AI agent workflow on the whiteboard"),
  vPairLaptop: own("video/pair-laptop", "Two students building together on a laptop"),
  vPresenting: own("video/student-presenting", "A student presenting to the cohort at Skilastra"),
  vLabPan: own("video/lab-pan", "The Skilastra computer lab in Dewas"),
  vListening: own("video/batch-listening", "Students listening during a session at Skilastra"),
  vPresentsBatch: own("video/student-presents-batch", "A student presenting his idea to the cohort"),
  robotToy: own("lab-empty-wide", "The Skilastra computer lab in Dewas, ready for the next cohort"),
} satisfies Record<string, StockPhoto>;

/**
 * Every clip below was checked on its mixkit.co page (Oct 2026) and is listed under the
 * "Mixkit Stock Video Free License" (commercial use allowed). Do NOT add clips marked
 * "Restricted License" — those are personal-use only.
 */
export const videos = {
  // Code on screen
  handsCoding: ownClip("hands-coding", "Hands typing code on a laptop at Skilastra"),
  devScreen: ownClip("laptop-code", "Code on a laptop screen in the Skilastra lab"),
  codeScreen: ownClip("board-explain", "Yash Shukla explaining code on the projector screen"),
  powerProgrammer: ownClip("student-coding", "A student coding at a lab computer"),
  bigScreen: ownClip("mentor-teaching", "A mentor teaching a full cohort at Skilastra"),
  coffeeDev: ownClip("student-build", "A student building at the lab computers"),
  engineer: ownClip("class-session", "A Skilastra session in progress"),
  // People & learning
  studying: ownClip("students-desks", "Students at their desks in the Skilastra lab"),
  presentation: ownClip("student-presents", "A student presenting his work to the mentor"),
  classroomTeam: ownClip("class-wide", "The full Skilastra lab during a session"),
  campusWalk: ownClip("students-room", "Students and a visitor in the Skilastra lab"),
  college: ownClip("students-smiling", "Students smiling during a session at Skilastra"),
  projectorClass: ownClip("class-projector", "A student raising a hand during a projector session"),
  // New clips (December 2026)
  aiAgents: ownClip("ai-agents-board", "A student explaining an AI agent workflow on the whiteboard"),
  pairLaptop: ownClip("pair-laptop", "Two students building together on a laptop at Skilastra"),
  presenting: ownClip("student-presenting", "Students presenting their work to the cohort at Skilastra"),
  labPan: ownClip("lab-pan", "A look across the Skilastra computer lab in Dewas"),
  listening: ownClip("batch-listening", "Students listening during a session at Skilastra"),
  presentsBatch: ownClip("student-presents-batch", "A student presenting his idea to the cohort"),
} satisfies Record<string, StockVideo>;

export type PhotoKey = keyof typeof photos;
export type VideoKey = keyof typeof videos;

/** Video + matching poster photo pairs used behind page headers (one per page, cycled). */
export const heroReel: { video: VideoKey; photo: PhotoKey }[] = [
  { video: "codeScreen", photo: "codeChris" },
  { video: "devScreen", photo: "macbookCode" },
  { video: "powerProgrammer", photo: "laptopColour" },
  { video: "handsCoding", photo: "htmlLines" },
  { video: "bigScreen", photo: "javaMonitor" },
  { video: "coffeeDev", photo: "macbookProgramming" },
  { video: "engineer", photo: "reactEditor" },
  { video: "studying", photo: "classroomLaptop" },
  { video: "presentation", photo: "laptopsRoom" },
  { video: "classroomTeam", photo: "computerLab" },
  { video: "campusWalk", photo: "campusGroup" },
  { video: "college", photo: "tableComputers" },
];
