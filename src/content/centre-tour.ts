/**
 * CENTRE TOUR (on /dewas, and the photo on the homepage's "Come to the centre")
 * ---------------------------------------------------------------------------------
 * A walk through the real Dewas centre, stop by stop, in the order a visitor sees it.
 *
 * Real photos of the centre only, never stock: this section is the proof that the place
 * exists. Put the files in public/media/centre/ (landscape, at least 1600px wide; the site
 * resizes them) and list them below. While `stops` is empty the tour is hidden, so nothing
 * here is shown until it's real.
 *
 * Three to six stops read best. For example: the entrance and front desk, the main lab, a
 * batch in class, the project or whiteboard wall, the demo-day corner.
 */

export interface TourStop {
  /** Short name for the route line, one or two words, e.g. "Front desk". */
  name: string;
  /** Heading for the stop, e.g. "Where every visit starts". */
  title: string;
  /** One or two sentences: what happens here. */
  caption: string;
  /** Photo path, e.g. "/media/centre/front-desk.jpg". */
  photo: string;
  /** What the photo shows, for people who can't see it. */
  alt: string;
  /** Optional short, silent clip of the same spot (an MP4 in public/media/centre/). It plays in place of the photo. */
  video?: string;
}

export interface TourFilm {
  /** MP4 in public/media/centre/, e.g. a one-minute phone video walking through. */
  src: string;
  /** Still frame shown before it plays. */
  poster: string;
  title: string;
  /** e.g. "1 min". */
  duration?: string;
}

export const centreTour = {
  title: "Walk through the centre",
  note: "the real one, on Beema Road",
  intro: "This is where the cohorts happen: the room, the desks and the wall the projects end up on. Have a look, then come and see it in person.",
  stops: [] as TourStop[],
  /** Optional walk-through film, with sound, shown after the stops. */
  film: null as TourFilm | null,
  /**
   * Optional: a typical day at the centre. Only times you actually keep, e.g.
   * { time: "10:00", what: "Morning batch" }. Leave empty to hide.
   */
  day: [] as { time: string; what: string }[],
};

/** True once there is anything real to show. */
export const hasCentreTour = () => centreTour.stops.length > 0 || Boolean(centreTour.film);
