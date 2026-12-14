import type { MediaCredit } from "./types";

/**
 * LICENCE-FREE STOCK LIBRARY
 * --------------------------
 * Photos: Unsplash License (free for commercial use, no attribution required — we credit anyway).
 * Videos: Mixkit Free License (free for commercial use on websites, no attribution required).
 *
 * These are illustrative only. They are labelled "Illustrative" wherever they could be
 * mistaken for Skilastra's own sessions. Replace with real Skilastra photos/videos when available.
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
  codeChris: u("1515879218367-8466d910aaa4", "Code editor with colourful syntax on a dark screen", "Chris Ried"),
  macbookCode: own("laptop-code-close-up", "A student writing code on a laptop at Skilastra Dewas"),
  laptopColour: own("laptop-code-hands", "Hands typing code on a laptop in the Skilastra lab"),
  reactEditor: u("1619410283995-43d9134e7656", "Code editor showing React source code", "Juanjo Jaramillo"),
  javaMonitor: u("1461749280684-dccba630e2f6", "Monitor showing Java code", "Ilya Pavlov"),
  htmlLines: u("1542831371-29b0f74f9713", "Lines of HTML code", "Florian Olivo"),
  codeText: u("1627398242454-45a1465c2479", "Close-up of code on a screen", "Gabriel Heinzer"),
  colourfulJs: u("1516259762381-22954d7d3ad2", "Lines of colourful code on a dark screen", "Markus Spiske"),
  macbookProgramming: u("1484417894907-623942c8ee29", "Laptop showing a programming language", "Emile Perron"),
  pythonNote: u("1526379095098-d400fd0bf935", "Person holding a sticky note with the Python logo", "Hitesh Choudhary"),
  laptopTable: own("laptop-code-close-up-2", "Code open on a laptop during a Skilastra session"),
  // Security
  padlockKeys: u("1614064641938-3bbee52942c7", "Red padlock on a black keyboard", "FlyD"),
  padlockLaptop: u("1614064548237-096f735f344f", "Padlock on a laptop with light trails", "FlyD"),
  securityCode: u("1555949963-ff9fe0c870eb", "Close-up of code on a screen", "Shahadat Rahman"),
  // Data
  analyticsGraphs: u("1551288049-bebda4e38f71", "Performance analytics graphs on a laptop screen", "Luke Chesser"),
  dashboardLaptop: u("1460925895917-afdab827c52f", "Laptop showing a data dashboard", "Carlos Muza"),
  monitoringScreen: u("1526628953301-3e589a6a8b74", "Monitor showing charts", "Stephen Dawson"),
  dataScreen: u("1686061594225-3e92c0cd51b0", "A computer screen full of data", "1981 Digital"),
  // Marketing
  marketingBoard: u("1557838923-2985c318be48", "Digital marketing sketch on a wooden surface", "Diggity Marketing"),
  socialSigns: u("1562577309-4932fdd64cd1", "Colourful social media signs", "Merakist"),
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
  sticky: u("1623652554515-91c833e3080e", "Person holding yellow sticky notes", "FORTYTWO"),
  tableWriting: own("students-seated-lab", "Students and a visitor in the Skilastra lab"),
  campusGroup: own("students-and-visitor", "Students and a parent at the Skilastra centre"),
  // AI
  aiBrain: u("1677442135703-1787eea5ce01", "A circuit board with a glowing brain", "Steve A Johnson"),
  aiChip: u("1697577418970-95d99b5a55cf", "A computer chip marked AI", "Igor Omilaev"),
  aiSphere: u("1674027444485-cec3da58eef4", "Abstract sphere made of dots and lines", "Growtika"),
  // More of Skilastra's own photos
  yashTeaching: own("yash-teaching-python-2", "Yash Shukla explaining Python dictionaries to a Skilastra batch"),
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
  vMentor: own("video/mentor-teaching", "A mentor teaching a full batch at Skilastra"),
  vStudentBuild: own("video/student-build", "A student building at the lab computers"),
  vClassSession: own("video/class-session", "A Skilastra session in progress"),
  vDesks: own("video/students-desks", "Students at their desks in the Skilastra lab"),
  vPresents: own("video/student-presents", "A student presenting his work to the mentor"),
  vClassWide: own("video/class-wide", "The full Skilastra lab during a session"),
  vRoom: own("video/students-room", "Students and a visitor in the Skilastra lab"),
  vSmiling: own("video/students-smiling", "Students smiling during a session at Skilastra"),
  vProjector: own("video/class-projector", "A student raising a hand during a projector session"),
  robotToy: u("1620712943543-bcc4688e7485", "Robot toy on a table", "Andrea De Santis"),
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
  bigScreen: ownClip("mentor-teaching", "A mentor teaching a full batch at Skilastra"),
  coffeeDev: ownClip("student-build", "A student building at the lab computers"),
  engineer: ownClip("class-session", "A Skilastra session in progress"),
  // People & learning
  studying: ownClip("students-desks", "Students at their desks in the Skilastra lab"),
  presentation: ownClip("student-presents", "A student presenting his work to the mentor"),
  classroomTeam: ownClip("class-wide", "The full Skilastra lab during a session"),
  campusWalk: ownClip("students-room", "Students and a visitor in the Skilastra lab"),
  college: ownClip("students-smiling", "Students smiling during a session at Skilastra"),
  projectorClass: ownClip("class-projector", "A student raising a hand during a projector session"),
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
