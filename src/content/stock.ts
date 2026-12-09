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
const mk = (id: number, title: string): StockVideo => ({
  id: String(id),
  base: `https://assets.mixkit.co/videos/${id}/${id}`,
  title,
  credit: { name: "Mixkit", source: "Mixkit", url: `https://mixkit.co/free-stock-video/` },
});

export const photos = {
  // Code & screens
  codeChris: u("1515879218367-8466d910aaa4", "Code editor with colourful syntax on a dark screen", "Chris Ried"),
  macbookCode: u("1555066931-4365d14bab8c", "Laptop showing programming code", "Arnold Francisca"),
  laptopColour: u("1607799279861-4dd421887fb3", "Laptop screen displaying colourful code", "Mohammad Rahmani"),
  reactEditor: u("1619410283995-43d9134e7656", "Code editor showing React source code", "Juanjo Jaramillo"),
  javaMonitor: u("1461749280684-dccba630e2f6", "Monitor showing Java code", "Ilya Pavlov"),
  htmlLines: u("1542831371-29b0f74f9713", "Lines of HTML code", "Florian Olivo"),
  codeText: u("1627398242454-45a1465c2479", "Close-up of code on a screen", "Gabriel Heinzer"),
  colourfulJs: u("1516259762381-22954d7d3ad2", "Lines of colourful code on a dark screen", "Markus Spiske"),
  macbookProgramming: u("1484417894907-623942c8ee29", "Laptop showing a programming language", "Emile Perron"),
  pythonNote: u("1526379095098-d400fd0bf935", "Person holding a sticky note with the Python logo", "Hitesh Choudhary"),
  laptopTable: u("1587620962725-abab7fe55159", "Laptop with code on a table", "James Harrison"),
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
  marketingTeam: u("1582005450386-52b25f82d9bb", "Three people working on laptops at a table", "S O C I A L . C U T"),
  // Students & teams coding
  pairCoding: u("1629904853893-c2c8981a1dc5", "Two people working on code at monitors in a bright workspace", "Compagnons"),
  computerLab: u("1719159381981-1327b22aff9b", "Students working at computers in a school computer lab", "Haseeb Modi"),
  tableComputers: u("1723987135977-ae935608939e", "A group of people at a table with computers", "Anastassia Anufrieva"),
  classroomLaptop: u("1772971919691-598c37fe4b81", "Young man typing on a laptop in a classroom", "Mikhail Seleznev"),
  twoAtComputer: u("1514996937319-344454492b37", "Two people working together on a computer and laptop", "Alvaro Reyes"),
  hoodieHeadphones: u("1610484826917-0f101a7bf7f4", "Student in a hoodie and headphones at a computer", "Compare Fibre"),
  laptopTwo: u("1637073849667-91120a924221", "Two people sitting in front of a laptop", "Flipsnack"),
  // Hackathons & build events
  officeWorks: u("1504384308090-c894fdcc538d", "People working at desks with laptops", "Alex Kotliarskyi"),
  laptopsRoom: u("1563461660947-507ef49e9c47", "People sitting and using laptops", "Product School"),
  tablesLaptops: u("1731160807880-daf859b64420", "A group of people at tables with laptops", "Christine Erispe"),
  contestDesks: u("1631350397792-8e0c2de5b637", "A group of people at desks working on laptops", "algoleague"),
  // Workshops & community
  projectorRoom: u("1524178232363-1fb2b075b655", "A group of people in a room with a projector screen", "Quilia"),
  whiteboard: u("1557804506-669a67965ba0", "People with laptops watching a presenter at a whiteboard", "Austin Distel"),
  handsIn: u("1542323228-002ac256e7b8", "People with hands gathered in the middle", "Camylla Battani"),
  stickyNotes: u("1542626991-cbc4e32524cc", "Sticky notes on a corkboard", "Jo Szczepanska"),
  sticky: u("1623652554515-91c833e3080e", "Person holding yellow sticky notes", "FORTYTWO"),
  tableWriting: u("1686624386665-4cd01b96d0f6", "A group of students at a table writing on paper", "Aswin Thomas Bony"),
  campusGroup: u("1635246550194-11af93a2763f", "A group of people sitting in front of a building", "SURAJ ANANDAN"),
  // AI
  aiBrain: u("1677442135703-1787eea5ce01", "A circuit board with a glowing brain", "Steve A Johnson"),
  aiChip: u("1697577418970-95d99b5a55cf", "A computer chip marked AI", "Igor Omilaev"),
  aiSphere: u("1674027444485-cec3da58eef4", "Abstract sphere made of dots and lines", "Growtika"),
  robotToy: u("1620712943543-bcc4688e7485", "Robot toy on a table", "Andrea De Santis"),
} satisfies Record<string, StockPhoto>;

/**
 * Every clip below was checked on its mixkit.co page (Oct 2026) and is listed under the
 * "Mixkit Stock Video Free License" (commercial use allowed). Do NOT add clips marked
 * "Restricted License" — those are personal-use only.
 */
export const videos = {
  // Code on screen
  handsCoding: mk(41658, "Programming code on a screen, close up"),
  devScreen: mk(1728, "Software developer working on code, screen close up"),
  codeScreen: mk(41654, "Complex programming code on a programmer's screen"),
  powerProgrammer: mk(41656, "Experienced programmer working on a powerful computer"),
  bigScreen: mk(41642, "Professional programmer working on a big computer"),
  coffeeDev: mk(1749, "A software developer working and drinking coffee"),
  engineer: mk(29991, "Young engineer programming in his workshop, close up"),
  // People & learning
  studying: mk(4761, "Concentrated student studying at a laptop"),
  presentation: mk(4788, "Group of young people talking about their presentation"),
  classroomTeam: mk(4794, "Students discussing an assignment together"),
  campusWalk: mk(4519, "Students walking through a university"),
  college: mk(4560, "Students walking through a college"),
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
