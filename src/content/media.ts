import type { MediaCategory, MediaItem } from "./types";
import { photos, videos, type PhotoKey, type VideoKey } from "./stock";

/**
 * MEDIA LIBRARY — drives the home mosaic and the /experiences gallery.
 *
 * Every item below is licence-free STOCK media (placeholder: true) and is shown with an
 * "Illustrative" label + credit, so nothing is presented as a real Skilastra event.
 * To add Skilastra's own media: put the file in /public/media/events, set `src` (and `video`),
 * write real alt text and set placeholder: false, credit: null.
 */
export const mediaCategories: { id: MediaCategory; label: string }[] = [
  { id: "sessions", label: "Offline sessions" },
  { id: "workshops", label: "Workshops & bootcamps" },
  { id: "hackathons", label: "Hackathons" },
  { id: "projects", label: "Project demos" },
  { id: "community", label: "Community" },
  { id: "institutional", label: "Institutional events" },
  { id: "behind-the-scenes", label: "Behind the scenes" },
];

const stock = (id: string, category: MediaCategory, title: string, caption: string, photo: PhotoKey, video?: VideoKey, hue = 0.58): MediaItem => {
  const p = photos[photo];
  const v = video ? videos[video] : null;
  return {
    id,
    kind: v ? "video" : "image",
    category,
    title,
    caption,
    src: p.url,
    video: v ? v.base : null,
    alt: v ? v.title : p.alt,
    date: null,
    location: null,
    placeholder: true,
    credit: p.credit,
    videoCredit: v?.credit ?? null,
    hue,
  };
};

export const media: MediaItem[] = [
  stock("m1", "sessions", "Building in the classroom", "Laptops open, everyone writing code.", "computerLab", "classroomTeam"),
  stock("m2", "hackathons", "Build sprint", "Teams heads-down against the clock.", "contestDesks", undefined, 0.1),
  stock("m3", "projects", "Shipping the demo", "The moment a build finally runs.", "pairCoding", "devScreen", 0.12),
  stock("m4", "workshops", "Hands-on workshop", "Concepts on the screen, practice at the desk.", "projectorRoom", undefined, 0.55),
  stock("m5", "community", "Better together", "Future Builders backing each other.", "handsIn", undefined, 0.08),
  stock("m6", "institutional", "Campus session", "A technology session for a full room of students.", "whiteboard", "campusWalk", 0.62),
  stock("m7", "behind-the-scenes", "Planning the build", "Ideas, sticky notes and whiteboards.", "stickyNotes", "coffeeDev", 0.52),
  stock("m8", "sessions", "Mentor check-in", "Feedback on a work in progress.", "twoAtComputer", undefined, 0.6),
  stock("m9", "hackathons", "Late-night debugging", "When the bug finally gives up.", "hoodieHeadphones", undefined, 0.12),
  stock("m10", "projects", "Code review", "Reading each other’s code, line by line.", "reactEditor", "codeScreen", 0.58),
  stock("m11", "community", "Study circle", "Working through problems as a group.", "tableWriting", undefined, 0.1),
  stock("m12", "workshops", "Team presentation", "Explaining what you built and why.", "laptopsRoom", "presentation", 0.55),
];
