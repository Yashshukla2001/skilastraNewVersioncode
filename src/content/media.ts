import type { MediaCategory, MediaItem } from "./types";
import { photos, videos, type PhotoKey, type VideoKey } from "./stock";

/**
 * MEDIA LIBRARY: drives the home mosaic, the /experiences gallery and the /events gallery.
 * Everything here is Skilastra's own photo or video from the Dewas centre.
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

/** A photo or clip from a Skilastra activity session (files in /public/media/events). */
const act = (id: string, title: string, caption: string, alt: string, file: string, clip = false, hue = 0.58): MediaItem => ({
  id,
  kind: clip ? "video" : "image",
  category: "community",
  title,
  caption,
  src: `/media/events/${file}.jpg`,
  video: clip ? `/media/events/${file}.mp4` : null,
  alt,
  date: null,
  location: "Skilastra, Dewas",
  placeholder: false,
  credit: null,
  videoCredit: null,
  hue,
});

/** The events page gallery: Skilastra's own activity sessions. */
export const activity: MediaItem[] = [
  act("a3", "Acting it out", "Teams bring their scenario to life in front of the cohort.", "Students acting out a scene in front of the class", "activity-high-five", true, 0.1),
  act("a13", "His turn at the front", "A student speaks to the whole cohort.", "A student speaking to the cohort in the Skilastra lab", "activity-sharing", true, 0.62),
  act("a1", "Talking to the room", "A mentor opens the activity session with the cohort.", "A mentor speaking to students seated at the lab computers", "activity-mentor-talk", true, 0.55),
  act("a2", "Team photo", "One of the teams after their round.", "A team of students standing together in the Skilastra lab", "activity-team-photo", false, 0.6),
  act("a4", "Her turn to speak", "Every student takes the floor at least once.", "A student speaking to the cohort", "activity-speaking-up", true, 0.62),
  act("a5", "All smiles", "Between rounds.", "Three students smiling in the lab", "activity-all-smiles", false, 0.08),
  act("a6", "At the lectern", "Presenting to the whole room.", "A student speaking from the lectern", "activity-at-the-lectern", true, 0.52),
  act("a7", "Team huddle", "Working out the plan before going up.", "A team of students talking it over", "activity-team-huddle", true, 0.12),
  act("a8", "Standing up", "First time in front of the cohort.", "A student standing in front of the class, smiling", "activity-standing-up", false, 0.58),
  act("a9", "One on one", "Two students talk it through in front of the room.", "Two students in conversation in front of the class", "activity-one-on-one", true, 0.6),
  act("a10", "Making her point", "Clear, short and to the point.", "A student explaining her point to the cohort", "activity-her-turn", true, 0.1),
  act("a11", "Face to face", "The round gets going.", "Two students facing each other while the team watches", "activity-face-off", true, 0.55),
  act("a12", "Front row", "Watching the next team go up.", "Students watching from their seats in the lab", "activity-front-row", false, 0.6),
];

export const media: MediaItem[] = [
  ours("m1", "sessions", "A class in session", "Laptops open, everyone writing code.", "computerLab", "classroomTeam"),
  ours("m2", "sessions", "Python, explained on the big screen", "Dictionaries and key-value storage, one example at a time.", "whiteboard", "codeScreen", 0.1),
  ours("m3", "projects", "Writing the code yourself", "Practice at your own desk, straight after the explanation.", "classroomLaptop", "handsCoding", 0.12),
  ours("m4", "workshops", "The full lab", "A session on the projector for the whole cohort.", "projectorRoom", undefined, 0.55),
  ours("m5", "community", "The people in the room", "Students who learn, build and help each other.", "handsIn", "college", 0.08),
  ours("m6", "projects", "Explaining your work", "A student talks the mentor through what he built.", "classBanner", "presentation", 0.62),
  ours("m7", "sessions", "Mentor at the front", "Questions welcome, mid-session.", "yashScreen", "bigScreen", 0.52),
  ours("m8", "sessions", "Side by side", "Working through the same problem together.", "twoAtComputer", undefined, 0.6),
  ours("m9", "behind-the-scenes", "Code on the screen", "Close-up of a work in progress.", "macbookCode", "devScreen", 0.12),
  ours("m10", "workshops", "A mentor-led session", "A mentor guides the cohort through the next step.", "stickyNotes", undefined, 0.58),
  ours("m11", "community", "Visitors welcome", "Parents and students see the centre for themselves.", "campusGroup", "campusWalk", 0.1),
  ours("m12", "sessions", "Questions from the cohort", "Hands up when something isn't clear.", "laptopsRoom", "projectorClass", 0.55),
];
