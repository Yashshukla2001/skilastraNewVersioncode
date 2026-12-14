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

/** Skilastra's own photo or clip from the Dewas centre: no stock label, no credit line. */
const ours = (id: string, category: MediaCategory, title: string, caption: string, photo: PhotoKey, video?: VideoKey, hue = 0.58): MediaItem => ({
  ...stock(id, category, title, caption, photo, video, hue),
  alt: photos[photo].alt,
  location: "Skilastra, Dewas",
  placeholder: false,
  credit: null,
  videoCredit: null,
});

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
  ours("m1", "sessions", "A class in session", "Laptops open, everyone writing code.", "computerLab", "classroomTeam"),
  ours("m2", "sessions", "Python, explained on the big screen", "Dictionaries and key-value storage, one example at a time.", "whiteboard", "codeScreen", 0.1),
  ours("m3", "projects", "Writing the code yourself", "Practice at your own desk, straight after the explanation.", "classroomLaptop", "handsCoding", 0.12),
  ours("m4", "workshops", "The full lab", "A session on the projector for the whole batch.", "projectorRoom", undefined, 0.55),
  ours("m5", "community", "The people in the room", "Students who learn, build and help each other.", "handsIn", "college", 0.08),
  ours("m6", "projects", "Explaining your work", "A student talks the mentor through what he built.", "classBanner", "presentation", 0.62),
  ours("m7", "sessions", "Mentor at the front", "Questions welcome, mid-session.", "yashScreen", "bigScreen", 0.52),
  ours("m8", "sessions", "Side by side", "Working through the same problem together.", "twoAtComputer", undefined, 0.6),
  ours("m9", "behind-the-scenes", "Code on the screen", "Close-up of a work in progress.", "macbookCode", "devScreen", 0.12),
  ours("m10", "workshops", "A mentor-led session", "A mentor guides the batch through the next step.", "stickyNotes", undefined, 0.58),
  ours("m11", "community", "Visitors welcome", "Parents and students see the centre for themselves.", "campusGroup", "campusWalk", 0.1),
  ours("m12", "sessions", "Questions from the batch", "Hands up when something isn't clear.", "laptopsRoom", "projectorClass", 0.55),
];
