# Skilastra website

The Skilastra site: a tech, AI and marketing startup ecosystem in Dewas, powered by Exsora. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 and Motion.

```bash
npm install
npm run dev        # http://localhost:3000 (slow: each page compiles the first time you open it)
npm run preview    # build + start: the fast, real version. Use this to judge speed and animation
npm run build && npm start
npm run lint
npm run typecheck
```

Requires Node.js 20.9 or newer.

Home first screen: `components/home/HeroStart.tsx` (headline, buttons, the four "Start here" paths, the two taped founder photos). The cinematic walk-in (`Hero.tsx`) follows it, and `#walk-in` is its anchor.

People: the founder (Yash Shukla) and co-founder (Saloni Satpute, marketing and the lead team) live in `src/content/site.ts` (`founder`, `cofounder`); photos are in `public/media/team/`. They appear in the home hero, on `/about` ("The lead team", `components/about/LeadTeam.tsx`) and in the site's structured data. Add `bio` / `linkedin` there when they are ready.

### Motion is always on

The loader, scroll scenes and effects run on every device, **ignoring the device's "reduce motion" setting** (many laptops have it on without the owner knowing). Visitors who are sensitive to motion can switch it off with **Reduce motion** in the footer (saved in their browser only; the same link turns it back on). `lib/motion-pref.ts` holds this in one place. Run it through a server (`npm run dev`, or `npm run build && npm start`); opening files straight from the folder does not work. The loader plays on every full page load or refresh; `?nointro` skips it. `/motion-check` is a private page that shows what the browser is doing (scripts, window size, scene mode) and has a reset button.

## Wording rules

- Skilastra is a **tech, AI and marketing startup ecosystem**, never a "coding institute" or "coaching".
- Programmes are **cohorts**, never "courses", in anything visitors read. Code identifiers such as `programs`, `/programs` and `courseCount` stay as they are.
- **A national brand with one centre today.** Skilastra is building a tech, AI and startup ecosystem for India's cities, starting with Dewas (`site.ambition`). Keep three layers apart:
  - **Who we are** (footer, About and its "Where it's heading" line, which prints `site.ambition`, the homepage partner band, social previews, the closing branding, the loader credits): India's cities, with Dewas as where it started ("started in Dewas").
  - **Where you can study today** (hero line, ticker, info tape, fees, FAQs, cohort pages): exact and honest, "offline, at our first centre in Dewas", from `lib/where.ts`, next to "Online batches coming soon" and "Bring Skilastra to your city". Never claim cities or a number of centres that aren't open.
  - **Local pages** (`/dewas`, Contact, the map): full Dewas detail. Dewas also stays in page titles and structured data, because local search ("coding classes in Dewas") is how people find a real centre.
- The street address and landmark appear only where people need directions: the Contact page, the Dewas centre page and the address note.
- No fake reviews, counters or placement numbers. Stock media is labelled as stock.
- **Demo classes are open (changed Dec 2026).** Everyone can "Book your demo", then, if it feels right, start with one full month at a very affordable first-month price. The demo's length, price and timings, and the first-month price, are not written on the site until the team confirms them: they are shared on a visit, a call or WhatsApp. Never invent them. "Demo day", where students present their projects, is a different thing and stays.

## Before launch: what to fill in

Nothing on the site is invented. Every unconfirmed detail is `null` and the UI shows an honest fallback ("Shared on enquiry", "To be announced") or hides the action entirely.

| What | Where | Effect when empty |
| --- | --- | --- |
| Phone, WhatsApp, address, map | `src/content/site.ts` → `contact`, `location.mapEmbed` | **Done:** +91 83051 44924 (call + WhatsApp), Sendhav Building, Beema Road, Dewas 455001, the exact Google Maps embed and geo in JSON-LD |
| Email, opening hours | `src/content/site.ts` → `contact.email`, `contact.hours` | Email buttons and hours are hidden |
| Social profiles | `src/content/site.ts` → `social` | Social icons are hidden |
| Founder bio, LinkedIn | `src/content/site.ts` → `founder` (name **Yash** and photo set) | A short, factual default line is shown instead of a bio |
| Legal entity name, Grievance Officer | `src/content/legal.ts` → `LEGAL_ENTITY`, grievance section | Pages show "Skilastra (powered by Exsora)" and say a named officer is to follow |
| Logo | `src/content/site.ts` → `media.logo` (set to `public/media/brand/skilastra-mark.png`) | — |
| Exsora website link | `src/content/site.ts` → `poweredByUrl` | "Powered by Exsora" is plain text |
| Enquiries | **Done:** every form opens WhatsApp with the details filled in (see "Enquiries" below). `ENQUIRY_WEBHOOK_URL` is optional, for a copy in a Sheet or CRM | — |
| Public URL | Vercel → `NEXT_PUBLIC_SITE_URL`, once the domain is connected | Vercel's own production address is used for canonical links, the sitemap and share cards until then |
| Analytics | Vercel → enable Analytics; optionally `NEXT_PUBLIC_GA_ID` | Nothing is measured |
| Centre photos | `src/content/centre-tour.ts` → `stops` (real photos only) | The centre tour on `/dewas` is hidden; the homepage polaroid stays a labelled stock photo |
| Referral reward | `src/content/referral.ts` → `reward`, `friendReward`, `terms` | "Bring a friend" works but promises nothing |

### Courses (`src/content/programs.ts`)

**Location:** every course runs offline at the Dewas centre (`site.location`). Online is shown as "coming soon" everywhere. When it launches, set `flags.onlineProgramsLive` and add online batches. Add the street address in `contact.address` and the map and directions update automatically.

The catalogue has 24 courses across 9 categories:

- **Career tracks & bootcamps:** Launchpad (Full Stack + DSA), Java + DSA, Data Science & Analytics with GenAI, 100-Day Immersive Bootcamp
- **Programming:** C, C++, Python, Java
- **Web:** Web Foundations, Frontend & Creative Development, Backend with Node.js, MERN + GenAI, Java Full Stack, Python Full Stack
- **DSA:** DSA with C++, Java or JS
- **Data:** Data Analytics with AI, Data Science with GenAI
- **AI:** AI & ML, Generative AI & Agents
- **Security:** Cyber Security
- **Career skills:** Aptitude & Interview Prep, Digital Marketing
- **Projects & innovation:** BuildX, Spark Innovator

Each course has a module-by-module curriculum, outcomes, tools, projects, "what's included", batches, language, FAQs and a fee. **All curricula and fees are an indicative draft** (`feeStatus: "indicative"`, `contentStatus: "draft"`). The site shows "indicative — confirmed at enrolment" next to them. Edit the `program({...})` entries directly. To confirm a course, set `feeStatus: "confirmed"` and `contentStatus: "verified"` in the `program()` helper or per course.

Batch dates are deliberately left empty, so no start date is promised before one is scheduled. For each confirmed batch set:

- `availability`: `open`, `upcoming`, `full`, `closed`, `announced` or `planned`
- `startDate`, `applyBy` (ISO dates), `duration`, `schedule`, `fee`, `seats`, `location`, `venue`
- `mentors` (only with consent), `applyUrl` if you use an external form
- `contentStatus: "verified"` — this also turns on Course structured data for search engines

Pathway status on the homepage ("Enrolling now", "Offered in a program", "Area of focus") is derived from program availability automatically.

### Dewas & Online pages

`/dewas` is the local landing page: courses, batch timings, why offline, map, the visit form (enquiries arrive tagged "Dewas centre: visit / first month") and local FAQs. `/online` is the coming-soon page with an online waitlist form. Waitlist enquiries arrive tagged "Online waitlist".

### Centres (`site.centres`, `src/lib/where.ts`)

`site.centres` lists the centres that are open, in the order they opened (just Dewas for now). Every line about where you can study is built from it: "our first centre in Dewas" today, "our centres in Dewas and Indore" once a second city is added. Brand lines don't change. When a new centre opens: add the city to `site.centres`, add its page (copy `/dewas`), and give it its own address, map and structured data. "First centre: Dewas" (info tape, footer, visit section) stays true for good.

### Book your demo, then the first month (`src/content/first-month.ts`)

This is the main promise, so it's said the same way everywhere from one file: the one-line version, the homepage section's headline, body and offer card, and the ticker line. Where it appears:

- The batch ticker above the navbar, the navbar button ("Book your demo", which goes to the homepage section), the hero's button and the line under it, the sticky note on Yash's polaroid ("Pehle ek mahina, phir decide karo."), the fee sheet, the homepage section `#first-month`, the video wall's closing line and the closing yellow call to action ("Give it a month.").
- Cohort pages (a note on both fee cards, the enquiry reply and the FAQ), `/programs`, `/dewas`, `/parents` (the letter, the steps and the FAQ), `/contact`, `/about`, the cohort finder, the general FAQs ("Do you offer a demo class?", "What does the first month cost?"), the enquiry form ("Start with the first month") and the WhatsApp messages (`site.whatsappMessages.firstMonth`, `visit`, `program`).
- Cohorts of about a month or less (Spark Innovator, 4 weeks) don't get the first-month note; their FAQ says to visit and meet a mentor instead (`startsWithFirstMonth`).
- The price isn't published. If the team wants it on the site, add it to `firstMonth.offer.price` and it shows wherever that line is used.

### Free DSA sheet (`src/content/dsa-sheet.ts`)

`/resources/dsa-sheet` has 388 problems in 23 steps, from warm-up maths to DP on strings. Each problem links to its public LeetCode page, and 102 are marked "must do" (our editorial pick).

- **Page layout:**
  - "The route": a metro line of the 23 steps that rides sideways and draws itself as you scroll, on desktop and on phones held upright (narrower stations on a shorter line, with the heading above it). Reduced motion gets a vertical line. Each stop shows your progress and opens that step.
  - The sheet: step cards with progress rings, search, filters (difficulty, must-do, unsolved, starred), "Continue" (next unsolved problem) and "Pick a random unsolved one". Problem names are never cut: on phones each problem's "Must do" and difficulty tags and its note and star buttons sit on a line under the name. The search and filter bar sticks under the header on a solid background, so nothing shows through it.
- **Progress:** visitors' ticks, stars and short notes are saved in their own browser only (`src/lib/dsa-progress.ts`; the storage key is unchanged, so earlier progress carries over).
- **Problem data:** ids are LeetCode slugs, and every slug was checked against a public LeetCode index. The list has no premium-only problems.
- **Company names:** `companies` is optional and empty. Only add names the team can back up, such as from students' own interviews. Never guess them.

### Projects, events and media

- `src/content/projects.ts` and `src/content/events.ts` contain **sample entries** (`sample: true`). They are visibly labelled, excluded from the sitemap and `noindex`ed. Replace them with real ones, or set `site.flags.showSampleContent = false` to hide all samples.
- Events move from "Upcoming" to "Past" automatically from their dates (pages revalidate hourly).
- `src/content/media.ts` holds the gallery. Every item is currently **licence-free stock** (see below) labelled "illustrative" with a credit. To add Skilastra's own media: drop a photo or MP4 into `public/media/…`, set `src` / `video`, write real alt text and set `placeholder: false`, `credit: null`.
- Team members (`ecosystem.ts → team`) and testimonials (`testimonials`) are empty, so those sections don't render. Add only with consent.

### Online programs

Set `site.flags.onlineProgramsLive = true` and add programs with `format: "online"` or `"hybrid"`. Until then they are hidden from listings and filters, and copy states that programs are offline.

## Enquiries (WhatsApp)

Every enquiry form (cohort pages, `/programs`, `/dewas`, `/online`, `/contact`, `/community`, `/partner`, `/talks`, `/institutions`, event pages) works the same way:

1. The visitor fills it in. Only name, phone and the essentials are required: email is optional except for institutions, and the message is optional for students and quick topics.
2. On submit, the form opens WhatsApp (`site.contact.whatsapp`) with **every detail already typed**: a one-line opener ("Hi Skilastra, I'd like to visit the centre."), then `*Name:*`, `*Phone:*`, `*Cohort:*`, `*Referred by:*` and so on in WhatsApp's bold, and the page it came from.
3. The page then says, honestly, "Almost done: press send in WhatsApp", shows the message, and offers *Open WhatsApp again*, *Copy message*, *Edit details* (nothing typed is lost) and the phone number for anyone without WhatsApp. It never claims the team has the enquiry, because only the visitor's send does that.
4. If the browser blocks the new window, the page says so and gives a big *Open WhatsApp* button instead.

Openers come from the form itself (topic, cohort) or a page's `intro` prop, e.g. `intro="we'd like to invite Yash Shukla for a talk."` on `/talks`. The builder is `whatsappMessage()` in `src/lib/enquiry.ts`.

**Optional copy for your records.** If `ENQUIRY_WEBHOOK_URL` is set (a Google Apps Script web app writing to a Sheet, Make/Zapier/n8n, a CRM inbox), every enquiry is also POSTed there as JSON through `/api/enquiry`, with validation, spam protection (honeypot, minimum fill time, per-IP rate limit) and an optional `X-Enquiry-Secret` header from `ENQUIRY_WEBHOOK_SECRET`. The page mentions it ("A copy has also reached the team") only when the webhook answered 2xx. The payload includes a readable `summary` and `context` (page, cohort or event, referrer, UTM tags, referred by). The rate limiter is in memory; on Vercel's many instances it's best-effort.

If the WhatsApp number is ever removed from `site.ts`, forms fall back to the webhook, then to a ready-to-send summary with copy and email buttons.

## Structure

```
src/
  app/                 routes (/, /programs, /programs/[slug], /experiences, /projects,
                       /projects/[slug], /institutions, /about, /events, /events/[slug],
                       /contact, /privacy, /terms), api/enquiry, sitemap, robots, OG image
  content/             all copy and data — edit here, not in components
  components/
    home/              homepage sections (Beema Road hero, fee sheet, video wall, Skilastra Tank…)
    programs/          program row, discovery (search/filter/sort), mobile action bar
    media/             MediaFrame (image/video/placeholder), mosaic, gallery + viewer
    enquiry/           form (client) + server wrapper
    centre/            centre tour and "Bring a friend" (on /dewas)
    guides/            guide body renderer and "On this page"
    shell/             header, footer, contact actions, JSON-LD
    ui/                buttons, plate placeholders, reveal motion, accordion, marquee
  lib/                 helpers: contact links, program logic, dates, enquiry schema, SEO,
                       search wording (search.ts), share cards (og.tsx), analytics, referral
  instrumentation-client.ts   runs before hydration: stores a ?ref= name, tidies the URL
```

## Stock photos & videos

`src/content/stock.ts` lists every stock asset used on the site, with its credit:

- **Photos:** Unsplash (Unsplash License — free for commercial use, no attribution required; credited anyway).
- **Videos:** Mixkit. Every clip in `stock.ts` was checked on its mixkit.co page (Oct 2026) and is under the **Mixkit Stock Video Free License** (commercial use allowed). Many Mixkit clips are under a *Restricted* (personal-use) licence instead — those were removed. Check the page of any clip you add before using it.

They are hotlinked from the Unsplash and Mixkit CDNs by default. You can self-host them instead (run it on your computer, then commit the files):

```bash
npm run media:photos     # photos only, about 15 MB: the usual choice
npm run media:download   # photos and the videos (videos add roughly 100–200 MB to the repo)
npm run build            # the site now serves the local copies automatically
```

Downloaded photos go through Next's image optimiser (resized per screen, AVIF/WebP), so self-hosting doesn't make phones download big files. Re-running skips files that are already there. Leaving the videos on Mixkit's CDN keeps the repo small for GitHub and Vercel.

Wherever stock could be mistaken for a real Skilastra session it is labelled "illustrative". Replace it with your own photos and videos as soon as you have them. If a remote file fails to load, the site falls back to the poster image, then to a generated brand visual.

## Design & motion

**Idea: "screen and notebook".** Dark navy sections are the screen (code, video). Light sections are a page from a student's notebook: ruled lines, a red margin, blue ballpoint handwriting and the teacher's red pen. Sticky notes and masking tape hold things down. The logo's blue → violet → magenta gradient is kept for the logo, the loader and the closing wordmark only (`--brand-grad`). Tokens and the paper/tape/sticky-note/polaroid classes live in `src/app/globals.css`.

- **Type:** Anek Latin / Anek Devanagari (Ek Type, an Indian foundry) for everything, using its width axis for condensed headlines; Kalam (Indian Type Foundry) for short handwritten notes. No code-style labels. Gradient text appears in two places only: the second line of the homepage headline and the closing wordmark.
- **Copy:** plain, specific to the Dewas centre, with a little Hinglish where it fits. Stock media is labelled "Stock footage" / "Stock photo" in one small line.
- **Homepage, top to bottom** (`components/home/`):
  - `Hero` ("Window on Beema Road"): the building at night under a flickering neon SKILASTRA sign, every lit window playing stock coding footage, with AC units, the "Sendhav Building" board, a green Beema Road sign, a lamp post and passing headlights (`BeemaBuilding.tsx`). The headline is "Code it. Train it. / Ship it. Pitch it.": in four verbs, what happens here (write code, train AI, ship products, pitch startups). Each word rises out of its own mask, one after another, and every few seconds a slow light passes along the second line (`CineLine` in `Hero.tsx`, `.hero-lit` in `globals.css`). Above it sits a small line ("Coding, AI and startups. Offline, at our first centre in Dewas.", built from `lib/where.ts`; on narrow screens it breaks between the two sentences) with a hairline that draws in. Under it, one paragraph spells the verbs out (write real code, train AI models, ship real apps, pitch your idea on stage at Skilastra Tank; every concept explained properly first, then built with your own hands, with mentors in the room), then a three-beat strip, "Theory → Practice → Project", with a light moving from one beat to the next (`Beats`; on phones narrower than 360px the connecting lines are left out so it stays on one line). The social preview image (`app/opengraph-image.tsx`) uses the same headline. The buttons are "Start with one month" (to `#first-month`) and "See cohorts and fees", with one quiet line under them: "No demo classes. Your first month is priced to be an easy yes." On short laptop screens (up to 820px tall) the copy starts nearer the top, spacing tightens and the scroll hint is left out, so nothing runs onto the street; the road sign only shows from 1280px wide. Film grain (`.grain`, a static tile) and a soft vignette sit over the scene. The inside part is headed "Explained by a mentor. Built by you.", with "Visit the centre", WhatsApp and the fees as buttons. There is deliberately no dig at YouTube: Skilastra plans its own channel. On desktop the section pins and, as you scroll, the camera dives into the middle window (the zoom is measured from the window's real position, so it lands exactly) and you end up inside: full-screen classroom footage, the course summary, the buttons and Yash's polaroid. On a phone held upright the headline comes first, then the street pins and the camera makes the same dive, sized so the whole building fits the screen; the course summary and Yash's polaroid follow in the flow of the page. Reduced motion and phones held sideways get the two parts stacked, with no camera move.
  - `InfoTape`: a strip of tape across the diagonal with address, phone, batches and language; it straightens as you scroll.
  - `FeeSheet`: every course and fee on a notebook page that slides up over the hero and settles flat, with red ticks for good starting points and a torn top edge. A blue-pen line says there's no demo class and links to the next section.
  - `FirstMonth` (`#first-month`): the no-demo promise, told like a film timeline. "Two days can't tell you. / A month can." A thin amber sliver marks the two days a demo gives you, then a playhead runs on through 30 days, the bar filling in the brand colours behind it while the day count climbs (also as a giant outlined number behind the headline), the second line of the headline rises in, "now you know." appears at day 30 and the offer card's edge lights up. The card says how everyone starts (one month first, then decide) and offers "Visit the centre", WhatsApp ("Ask for the price") and a call. It plays once, on a clock rather than the scroll, so it also plays out when you jump to it from a button; the server HTML, no-JS and reduced motion show the finished state. One 0→1 motion value drives it all, moving only transforms and opacity.
  - `ClassSteps`: "What happens in a class" as stacked cards. Each one pins and the next slides over it.
  - `BuildScene` (`#build`, content in `content/build-scene.ts`): "From a blank screen to an app that runs." One small project goes through the three beats every module follows (Theory, Practice, Project) as you scroll. A plan in plain words types itself out, then the code, in a small editor window, while the app beside it takes shape: dashed wireframe first, each part filling in as the line that makes it is typed, then the tasks tick off and it shows "Running". It pins on laptops and on phones held upright (the code scrolls as it types, and the floating buttons step aside); reduced motion, phones held sideways and very short screens get the finished state, still. It's an illustration and says so under the picture ("It isn't a student's real work"), and it carries no numbers. The code window is the one place the site uses a monospace font. Keep every code line to about 32 characters so none runs past the window on a small phone, and if you add or remove a line, update `marks` (which line builds which part of the app).
  - `VideoWall`: opens out of a small window to full screen, the tilted wall of screens flattens, then the camera dives into the centre screen and closes on "Real classes. Not a staged demo." Phones get a three-column wall that makes the same moves. The wall is sized by the screen's height as well as its width, so all three rows fit on a short laptop, and the captions fade just before the dive so no words are carried off the edge.
  - `CrossTapes`: two strips of course names cross in an X over the section join, moving in opposite directions.
  - `BeyondPosters`: "More than classes" — hackathons, startup build, idea pitching, real project building and coding competitions as event posters (screen, notebook and sticky-note styles). The section pins on desktop and the row slides sideways as you scroll, each poster straightening as it reaches the middle. Phones held upright get the heading first, then the same pinned slide with slightly smaller posters and type (on very short phones the photos shrink, never the words). Reduced motion gets a swipeable row. On screens up to 900px tall the heading, the WhatsApp button and the progress line move into a column on the left and the posters slide in beside it, so they get the full height of the screen. In every poster the photo takes whatever height the words leave, so the words are never cut off. Content: `beyondClass` in `src/content/ecosystem.ts`.
  - `TankStage` (`#tank`): Skilastra Tank, the pitch event, cut like a film trailer. On wide screens it pins: black bars close in to a widescreen frame, and three title cards ("Your idea." "One stage." "Real questions.", from `tank.cards`) play in brushed silver over slow camera moves on stock footage (a push in, a pan, a pull back), each cut dipping through black. Then the title tracks in letter by letter over a line of light, a light passes across it once, and the end card comes up: the tagline in spaced capitals, the synopsis, the three steps set like the credits block on a film poster, and the "Register your idea" (WhatsApp) and events buttons. A soft shadow pools behind each card so the words stay crisp over any shot. Only one clip loads, around its own shot; tabbing into the end card jumps to the point where it's on screen. On a phone held upright the trailer plays the same way under the title (with letterbox bars sized for a tall screen) and the synopsis, credits and buttons follow below it. Phones held sideways, short windows and reduced motion get the same end card as a still poster, with the three cards as teaser lines above the title. Keep the cards true to the format: no pitch length, prizes or dates until they're confirmed for an edition. Content: `tank` in `src/content/ecosystem.ts`.
  - `VisitArch`: an arched section with the map taped on and poking up over the curve, and a pinned photo.
  - `CircleCta`: a yellow circle grows from the middle of the screen into the closing call to action, "Give it a month." (call, WhatsApp, plan a visit), on phones too. Reduced motion shows the yellow block in place.
- **Above the footer** (`shell/BrandFinale.tsx`): a closing title card, like the end of a film. As it arrives, the SKILASTRA letters rise and tip up into place one after another in the brand gradient. A line of light spreads out from the centre beneath them like a horizon, with a soft bloom, and the word settles over a faint reflection. While it's on screen, a glint travels along the letters now and then and a thin anamorphic flare drifts along the horizon (`.finale-glint` and `.finale-flare` in `globals.css`; both pause when the band is off screen). The tagline row underneath reads "Evolving Tech Ecosystem. Powered by Exsora." and "started in Dewas, MP". The word is sized to fit inside the gutters down to 320px wide. Reduced motion shows it all still, straight away.
- **Footer** (`shell/Footer.tsx`): an ordinary block at the very bottom (it no longer sticks under the page or takes over the screen). Brand and contact on the left, four short link columns (Cohorts, Learn and build, Skilastra, Colleges and schools, from `footerNav` in `content/navigation.ts`), legal line underneath with a "Back to top" link. On phones the columns sit two by two.
- **Batch ticker** (`shell/AnnouncementBar.tsx`): the yellow bar above the navbar at the top of every page. Its lines come from real program data (`announcement()` in `lib/programs.ts`: open or dated batches first, otherwise "new cohorts being planned", then always-true facts) and move slowly right to left; it pauses on hover, sits still for reduced motion, and the "Ask for dates" link and the close button stay put. It scrolls away with the page; the navbar then stays at the top.
- **Navbar** (`shell/Header.tsx`): stays in place while you scroll (it never hides). It sits on a solid band with a short fade underneath, so page content never shows through it or touches it; the bar has a sliding hover pill and a hand-drawn underline on the current page. No backdrop blur (it was recalculated on every scrolled frame). `--header-h` in `globals.css` is the header's height, and everything is laid out below it:
  - Page heroes start below the header with their own top padding (no more sliding underneath it).
  - Pinned scroll sections use the `.stage` class (sticky at `top: var(--header-h)`, height `100svh − header`), so their content never sits behind the navbar. Don't put a position utility such as `relative` on a `.stage` element: utilities win over it and it stops pinning.
  - Anchor links land below the header (`scroll-padding-top`, which Lenis also uses), and the cohort page's section tabs stick just under it.
- **Floating buttons** (`shell/FloatingContact.tsx`): back to top (its ring fills as you scroll down the page), call (shows the number on hover) and WhatsApp. They step aside while the footer is on screen (it carries the same links), so they never sit on its last lines. Pinned scenes keep their content out of that corner (`.clear-float`, below).
- **Buttons** (`.btn`): one line on most screens; below 400px wide a long label wraps onto two balanced lines instead of running off the screen.
- **Inner pages:** `ui/PageHero.tsx` puts footage behind the title (starting below the header), cut on a diagonal, with a handwritten note under the title; the first card (address note, fee note, a notebook page) overlaps up across the cut.
- **Intro loader** (`shell/Loader.tsx`): once per browser session, staged like a film's opening titles (the closing title card above the footer is its bookend). A line of light grows out from the centre of a dark screen, and it is the progress bar. Below it a fine grid floor glides towards the horizon (`.loader-grid`, a 3D-tilted grid whose transform loops on the compositor); above it the logo comes up with a soft bloom and SKILASTRA tracks in, its silver letters gliding together from wide apart before a light passes across them (`.loader-letter`). "Evolving Tech Ecosystem" settles under the line in spaced capitals, with small credits in the corners (powered by Exsora, started in Dewas, the skip hint and a 000–100 count). When loading finishes, a flare runs along the line and the screen splits open along it: the top half lifts, the bottom half drops, and the page appears from the middle as its own entrance starts. Progress follows window load + fonts (1.9s minimum, 3.6s maximum) and runs on a motion value, so it doesn't re-render React every frame. The loader's logo isn't preloaded (its markup is on every page but hidden on return visits). Click, tap, Esc or Enter skips it; an inline head script means repeat visits never flash it; reduced motion, `?nointro` and no-JS never see it; a CSS failsafe removes it after 7s regardless.
- **Other motion:** Lenis smooth scrolling, a quick 0.28s page-change fade (`app/template.tsx`), course cards play their clip on hover, photos wipe in as they appear (`MediaFrame`, opt out with `reveal={false}`) and can parallax (`parallax={px}`, opt-in: frames without it don't track the scroll).
- **Small interactions** (all transforms and opacity only; every one is off for reduced motion):
  - *Card glow and tilt* (`fx/CardFx.tsx`, `.card-hover` in `globals.css`): on cards marked `card-hover` a soft glow follows the pointer and, with a mouse, the card leans a few degrees towards it. On touch the glow shows under a finger held on the card and goes when it lifts. One listener serves the whole site and writes once per frame. To give a card the effect, add the `card-hover` class (and `overflow: clip` comes with it).
  - *Buttons* (`.btn`): a light sweep crosses the button when a mouse arrives (once per hover), it lifts a pixel on hover and presses in on tap (a tiny silent touch listener makes iOS show the press). The floating WhatsApp button rings three times the first time the buttons appear, then rests.
  - *Section joins* (`fx/SectionJoins.tsx`, "Section joins" in `globals.css`): the first time a section arrives on screen, a thin light line draws across its top edge and a soft wash of colour settles under it, cycling brand blue, violet and sky. It marks existing sections and never adds elements. It skips the first section on a page, sections that carry `data-no-join` (arched or overlapped tops), sections that aren't already positioned, and sections that draw their own `::before`/`::after`. Reduced motion shows the line, still.
- **Keeping it smooth** (measured by wheel-scrolling each page and timing frames; the homepage went from about 36% slow frames to about 5%):
  - Lenis runs lerp-based (`lerp: 0.11`, it follows the wheel closely instead of drifting on) and is driven from Motion's frame loop, so scroll position and scroll-linked animations update in the same frame (`fx/SmoothScroll.tsx`).
  - Video budget (`MediaFrame`): only the two clips taking up the most of the screen play (one on phones); every other clip rests on its poster. Clips that are hidden until later (the hero's classroom footage) load only when they're about to show.
  - Anything that moves with the scroll gets `will-change` (or switches it on only while it moves, where a big zoom would otherwise blur), so the browser moves it as a layer instead of repainting it.
  - Avoid on scrolled or fixed elements: backdrop blur, blend modes, animated filters, animated masks or clip-paths, animating `left`/`top`, and small rotations on large sticky cards (the slight tilt on the class-step cards was the most expensive thing on the homepage).
- **Short screens and pinned scenes.** A laptop shows less than its screen size: the browser's bars take 100–130px, so a 1366 × 768 laptop gives the page about 650px and a 1280 × 720 one about 600px. Every pinned scene is checked down to 470px tall (a 1280 × 720 Windows laptop at 150% scaling shows about 560px):
  - A scene only pins when the screen is wide enough and at least 460px tall (`PIN` and `PIN_MD` in `lib/use-media.ts`); narrower windows (phones, tablets, zoomed-in laptop browsers) use the phone version when at least 460px tall (`PIN_PHONE` and `PIN_PHONE_SM`). Phones held sideways get the stacked layout. At 460–520px a few lines can sit up to about 25px past the edge of a scene.
  - `short:` (up to 820px tall) and `low:` (up to 680px) are Tailwind variants for tightening spacing and type on those screens (defined at the top of `globals.css`).
  - `useFit` (`lib/use-fit.ts`) is the safety net: it measures a block against the space it has and shrinks it (never below 72%) if it still doesn't fit. Used for the hero's second act, the reel copy, the Tank end card, the name-tag wall, the parents' steps and the partner room's step list.
  - Layouts that adapt rather than shrink: the career map draws itself at whatever height the words leave; the posters' heading moves to a side column under 900px; the DSA route's heading rides at the start of the line under 760px.
  - The hero's second act sits above the strip of tape that overlaps the bottom of the hero, and the stock-footage labels in pinned scenes sit at the top, clear of moving content.
  - Content in a pinned scene keeps out of the floating buttons' corner (`.clear-float` adds right padding from 768px up), because it stays under them for a long stretch of scrolling. The partner page's slide counter stays hidden on short screens for the same reason. On a phone held sideways (under 500px tall) only the WhatsApp button floats; the header carries the phone number and the footer has "Back to top".
  - Where one thing in a scene makes way for another (one Tank title card leaving before the next arrives), the second only appears once the first has gone, so words never cross mid-scroll.
  - Sticky and fixed bars (the DSA filter bar, the cohort page's bottom bar) are fully opaque, so text scrolling underneath never ghosts through.
  - When you change a page, check it at these sizes (browser window size, not screen size): phones 320 × 640, 360 × 780, 390 × 844 and 430 × 932; a phone held sideways, 844 × 390; tablets 768 × 1024 and 1024 × 768; laptops 1280 × 600, 1366 × 657, 1280 × 720, 1366 × 768 and 1536 × 754; desktop 1440 × 900 and 1920 × 969. Scroll through every pinned scene from start to finish at each one: nothing should be cut at an edge, hidden under something else, or sitting under the floating buttons.
- **Scroll scenes on phones.** Every pinned scene also has a phone version, for phones (and tablets) held upright:
  - `useSceneMode()` (`lib/scene-mode.ts`) says which version runs: `"wide"`, `"phone"` or `"static"` (reduced motion, phones held sideways, very short screens; also the server render, so hydration always matches).
  - The pattern: the exported component reads the mode and renders its body with `key={mode}`. A phone version moves the heading (and any long copy) out of the pinned stage into the page above or below it, and pins a separate box (`pinBox`) instead of the whole section. Keying by mode remounts the body when a phone is turned or a window resized, so `useScroll` always follows the element that's on the page (Motion keeps tracking the old one otherwise).
  - While a phone scene is pinned, the floating buttons step aside (`useImmersive` in `lib/immersive.ts`), because on a phone they'd cover a fifth of the picture. They come back as soon as the scene lets go.
  - Text that has to fit a phone's height is fitted with `useFit` (drawn smaller on short screens, never cut). Don't put `overflow-hidden` on a section around a pinned stage: it stops the stage from sticking (use `overflow-x-clip`).
  - Check phone scenes at 360 × 640, 375 × 553 (a small phone with the browser's bars), 390 × 700, 393 × 786, 430 × 860 and 768 × 1024, and turn the phone mid-page: the scene should switch to the stacked layout and back without a jump or an error.
  - The site has one look whatever the device's theme: `color-scheme: dark` (in `globals.css` and the viewport settings) tells browsers the page is already dark, so it renders the same in light mode, dark mode and Chrome's forced dark mode.
  - Nothing is truncated with an ellipsis or a line clamp anywhere: long names (cohorts, DSA problems, project problems) wrap.
- **Reduced motion:** with `prefers-reduced-motion`, nothing pins or auto-plays, Lenis is off and everything shows in its final state (`lib/use-reduced-motion.ts` is hydration-safe). Reduced motion wins over everything below: no pinned scene runs for it, on any screen.
  - For Motion entrances, keep `initial` the same on every render and switch `animate` between the hidden and shown states, with `{ duration: 0 }` as the transition for reduced motion (see `BrandFinale`). The preference only arrives after hydration, so swapping `initial` to `false` at that point, or leaving `animate` undefined until something happens, can leave an element stuck invisible.
- **Hydration-safe client state:** anything the browser knows but the server doesn't (reduced motion, whether the intro loader is playing, the partner city, DSA progress, `?for=child`) is read with `useSyncExternalStore` and a fixed server value, so the first browser render matches the server HTML and React updates straight after. Don't read `window`, `document`, storage or the clock while rendering, or the dev overlay will show "A tree hydrated but some attributes… didn't match". `useMedia` starts `false` and updates in an effect for the same reason. `<html>` and `<body>` carry `suppressHydrationWarning` only because the head script and browser extensions change their attributes before React loads.

## Community and talks

Two pages with their own look, both content-driven from `src/content/community.ts` (formats and intentions only; no member counts, dates, venues or partners are stated):

- **`/community`: the 404 Club, Dewas's tech & AI community (open), started by Yash Shukla.** Members join with a form (`ClubJoinForm`) that opens WhatsApp straight away: the club group when `NEXT_PUBLIC_CLUB_WHATSAPP_URL` is set to its `chat.whatsapp.com` invite link, otherwise a chat with the team with the details filled in (the page never says "you're in" before WhatsApp opens). With `ENQUIRY_WEBHOOK_URL` set, a copy also goes to your member list. A meetup look:
  - The hero has meetup footage duotoned into the logo colours, "Hello, I'm…" name tags that lean towards the mouse, and a "Now open" rubber stamp that slams down under the buttons. The tags are placed from the right edge so they never run off the screen; the lower two only appear from 1280px wide, where there's room beside the copy. The homepage teaser's tags appear from 1024px wide for the same reason.
  - `NameTagWall`: twelve name tags (from "in 10th, picked maths" to "building a startup") fly in from all sides and stick to the wall as you scroll. On a phone the heading comes first and smaller tags fill a three-column wall (full-size tags on tablets held upright).
  - `FlapBoard`: "What you'll get" on a railway-station split-flap board that shuffles and settles on networking, meetups, hackathons, projects, referrals, opportunities, startups and mentors.
  - "Who's behind it" with Yash's photo.
  - `EarlyAccessPass`: a holographic member pass that tilts towards the mouse, next to the join form.
- **`/talks`: career and AI talks by Yash Shukla for schools and colleges.** A classroom chalkboard look:
  - The headline is chalked on and a projector screen rolls down playing video.
  - `CareerMap`: "Where can tech take you?" — 10th → 12th / any stream / diploma / self-taught → BCA, BTech → developer, data, AI/ML, design → founder, chalked onto the board as you scroll (dashed lines are the less obvious routes). On a phone held upright the board is drawn tall and the camera pans along it with the chalk, holding on two columns at a time so every label is read whole (`LOOK` in `CareerMap.tsx`).
  - `TopicCards`: eight talk topics as index cards that drop and get pinned.
  - A chalked formats table and audience list, then booking steps and the institution form pre-set to "Career clarity & AI talk by Yash Shukla".
- **Links:** homepage teaser (`CommunityTeaser`) after Skilastra Tank; a talks note in the homepage institutions section; a chalkboard band on `/institutions`; "404 Club" in the navbar; footer links; WhatsApp messages `community` and `talk` in `site.ts`.

## Cohort finder and parents page

- **`/cohort-finder`: "Which cohort is right for me?"** (the old `/course-finder` URL redirects here) Five questions (stage, experience, interest, time, budget) laid out as an OMR answer sheet:
  - Each answer is a bubble that fills with ink. A tap moves on by itself; keyboard users choose with the arrow keys and press Next.
  - The answer strip on the right fills in as you go and lets you jump back to any question.
  - At the end the sheet is "checked" in red pen and a result slip names the best fit, with up to three plain reasons, the level, duration, schedule and indicative fee, and two alternatives.
  - "Send my answers on WhatsApp" opens WhatsApp with the answers and the suggestion already typed. Nothing is sent or stored otherwise; it all runs in the browser.
  - "Answering for: Myself / My child" changes the wording. `/cohort-finder?for=child` opens it in parent mode (the parents page links there).
  - **Edit:** questions and how each interest leans towards courses are in `src/content/cohort-finder.ts`; the scoring is in `src/lib/cohort-finder.ts`. A course slug that no longer exists is ignored.
- **`/parents`: for parents.** English, with a few Hindi words as handwritten accents. Content is in `src/content/parents.ts`:
  - A handwritten letter from the team ("नमस्ते,"), then "six things parents ask first" (where, language, timings, fees, jobs, certificate) on a notebook page that settles flat as you scroll.
  - The fee range is worked out from the course data.
  - School and college course lists.
  - `ParentStory`: on desktop, the four steps from first visit to certificate as a pinned scroll story. A video screen opens up and switches clips for each step while the steps light up beside it; on a phone held upright the screen sits on top and the steps light up under it, drawn smaller on short screens rather than cut. Reduced motion gets stacked cards.
  - Trust points, a tickable "questions to ask when you visit" list that sends the ticked questions on WhatsApp, FAQs and the visit section.
  - Every statement comes from what's already on the site (course data, terms, privacy policy). Don't add promises such as progress reports, CCTV or pick-up and drop until the team confirms them.
- **Links:**
  - In the courses menu ("Help me choose"), the fee sheet on the homepage, the course list's sticky note, and next to the homepage FAQs.
  - In the mobile menu, the footer and the sitemap.

## Instagram reels and video reviews

- **`ReelRoom` ("Our builders, on camera"):** builders teach what they've learned in Instagram reels.
  - On desktop the section pins: a deck of phones fans out into a hand as you scroll, then the spotlight moves from phone to phone, each playing its reel. Phones held upright get the same hand, held a little tighter, and it drifts towards the reel that's playing so that one is never off the edge. Reduced motion gets a swipeable row.
  - Edit reels in `src/content/reels.ts`. The current entries are labelled samples (stock footage, generic captions), shown while `showSampleContent` is on. Real reels go in `/public/media/reels/` with `sample: false`.
  - **Instagram link:** add `{ platform: "instagram", label: "Instagram", href: "https://www.instagram.com/<handle>/" }` to `site.social` in `src/content/site.ts`. That turns on the "Follow us on Instagram" button and the footer icon.
- **`ReviewScreen` ("In their own words"):** vertical video reviews played like a story.
  - The screen tilts into place as you scroll in, and shows segmented progress, a sound toggle, word-by-word captions synced to playback, and a lower-third name tag.
  - The section glows with the clip's colours. Beside it: "Before → Now" in red pen and blue ink, and thumbnails of the other reviews.
  - Edit reviews in `src/content/reviews.ts`. **Real builders only, with written permission.** While the list is empty, the section shows a camera viewfinder ("first reviews are being recorded") with "reserved" spots and a WhatsApp button for builders to record theirs.

## Partner cities (`/partner`)

"Bring Skilastra to your city: you bring the infrastructure, we bring everything else." Content is in `src/content/partner.ts`. The partner provides the **infrastructure only**: the space, computer systems, furniture, internet and power. Skilastra does the rest.

The page reads like a presentation (no icons, no code-style labels): deep navy, Skilastra blue, big type, real footage, and calm motion. Pieces: `src/components/partner/*` and the `.tx-*` / `.bp-*` classes in `globals.css`; all motion stops under reduced motion.

1. **Cover (`PartnerHero`):** coding footage behind a Skilastra sign for the visitor's city (`CityLockup`). Each letter rises in as they type; "Preview" confirms it (a light passes over the sign) and the main button becomes "Apply for {city}". The city is remembered for the session and pre-fills the form.
2. **The split (`YouUs`):** "One thing from you. Twelve from us." A spec sheet: You provide the infrastructure (Space, Computer systems, Furniture, Internet and power); Skilastra brings and runs the 12 items. Rows build in like a slide.
3. **The room (`RoomFill`):** "From an empty room to a working centre", drawn as a blueprint. On desktop and on phones held upright it pins; each part is sketched in line, then fills with colour and comes alive (on a phone the current step's name and note sit under the drawing). Steps 1–2 (space; furniture and systems) are "You", the rest "Us". Ends on "Live · Skilastra {city}".
4. **The case (`PartnerDeck`):** an 8-slide deck that pins on desktop. Each scroll step changes the words in place and wipes the picture across: three slides on what the city gets, four on why it works for the partner, and a closing "Plain terms, in writing" (no income or ROI promises). On a phone held upright the picture sits on top and the words change under it. Reduced motion gets the slides as a list. All pictures are labelled stock.
5. **How it works (`PartnerSteps`):** "From application to opening day". On desktop the 8 steps travel sideways with a rail that fills; on a phone held upright they come one card at a time, each holding still before the next slides in; each says who does it (You / You and us / Us).
6. **Apply:** FAQs and the form (topic "Partner centre in my city", with a city field).

On desktop a small counter (`DeckHud`) shows "03 / 06 The room" while you scroll and fades when you stop.

- **Homepage:** `PartnerBand` shows the same sign; typing a city sets it live, and "Preview" carries it to `/partner`. It never cycles real city names. The page is also in the menu, footer and sitemap.
- **Current assumptions, to confirm with the team:**
  - mentors are hired and trained by Skilastra
  - money terms are "shared on a call"
  - the space size and number of systems are checked together
  - "infrastructure" means space, computer systems, furniture, internet and power (internet and power were added as "and all"; confirm)
  - the page asks people to apply or register interest, without saying how many centres exist
  - Never add income, ROI or centre-count claims unless they're true and signed off.

## "Started in Dewas. Built to travel." (the reach scene)

On `/dewas`, between the visit section and "Bring a friend" (`components/centre/ReachScene.tsx`, words in `content/reach.ts`). A scroll scene: Dewas glows in the middle of the picture, rings spread out from it, then lines draw out to empty places and the last one lights up in yellow as "your city?", with a "Bring Skilastra to your city" button to `/partner`. It pins on laptops (words beside the picture) and on phones held upright (heading first, then the pinned picture; the floating buttons step aside while it plays). Reduced motion, phones held sideways and very short screens get the finished picture, still.

Rules for it, so it stays honest:
- **It is an illustration, not a map, and says so under the picture.** It deliberately has no outline of India. An official boundary has to be exact, and an invented one would be wrong (and boundary mistakes are a real problem in India). Only add an outline if it comes from an official source.
- **Dewas is the only place named, and the only centre.** Don't label any other city, and don't add counts, dates or "coming soon" lines until they're real. When a second centre opens, add it to `site.centres` and review this copy.
- A partner only provides the infrastructure (space, systems and furniture). No income or return claims.

## Legal pages

`/terms` (14 sections: website use, indicative fees, enrolment, fees/instalments/refunds, centre conduct, IP in student projects, certificates & internships, no placement guarantee, minors, third parties, liability, governing law — courts at Dewas) and `/privacy` (11 sections written around India's DPDP Act, 2023: data collected, purposes, children's data, sharing, cookies/local storage/embeds, retention, security, your rights, grievance) are rendered from `src/content/legal.ts` with sticky contents and scroll-spy.

They are marked as drafts on the page. Before launch: add the registered legal entity name and an official email, name a Grievance Officer, confirm the retention periods and make sure the refund wording matches the written fee terms you give students. Then have a lawyer review both.

The privacy policy reads the analytics settings at build time, so its cookies section always matches what actually runs (Google Analytics, Vercel Web Analytics, or nothing), and it covers the WhatsApp step and the 30-day "Referred by" name.

## Centre tour (`src/content/centre-tour.ts`)

A walk through the real Dewas centre on `/dewas`, right after "Why learn in person?". On a desktop it pins and each stop pushes in like a camera walking from room to room, with a route line filling from the door to the last stop; phones held upright get the same walk in a taller frame, with the route as dots. Reduced motion gets a walking path down the page. **It stays hidden until you add real photos** (never stock: this section is the proof the place exists).

1. Put landscape photos, at least 1600px wide, in `public/media/centre/`.
2. List 3–6 `stops` in walking order: a short `name` for the route line ("Front desk"), a `title`, a one- or two-sentence `caption`, the `photo` path and real `alt` text. A stop can also have a short silent `video` clip.
3. Optional: `film` (a one-minute walk-through with sound, shown after the stops) and `day` (a typical day, only with times you actually keep).

Once there's a first stop, the homepage's "Come to the centre" polaroid switches from the labelled stock photo to it, and the photos are added to the centre's structured data.

## Bring a friend (`src/content/referral.ts`)

On `/dewas` (linked from the homepage's first-month card and closing call to action): anyone types their name and sends a friend a link on WhatsApp, by copying it, or through the phone's share sheet. The link carries `?ref=Name`. When the friend opens it, `src/instrumentation-client.ts` stores the name on their device for 30 days and tidies it out of the address bar (so it never reaches analytics); any cohort form then fills in **Referred by**, which they can change, and it arrives in the WhatsApp message.

No reward is promised while `reward` and `friendReward` are `null`. To run an offer, set what each side gets and the `terms` in plain words; the panel and the first-month card then show them. Keep them in step with what the team actually gives.

## Guides (`/guides`, `src/content/guides.ts`)

Five plain-language articles that answer what people search for and end at the cohorts and the first month: options after 12th, a BCA plan year by year, DSA in 30 days (its numbers are computed from the DSA sheet, so they stay right), why there are no demo classes (with a first-month checklist), and learning AI from zero. Each has "On this page", related cohorts, its own share card and BlogPosting structured data, and is in the sitemap.

To add one, append an entry with blocks (`p`, `h2`, `list`, `steps`, `note`); text supports `**bold**` and `[links](/path)`. Write as "the Skilastra team", no salary figures or statistics you can't source, "cohort" for our programmes, and point to official sources for admission rules and dates rather than quoting them.

## Search (SEO)

- **Titles say what people type.** Cohort pages are "Python Programming classes in Dewas", the Dewas page "Coding, AI & digital marketing classes in Dewas", `/programs` "Coding & AI classes in Dewas: cohorts and fees" (`src/lib/search.ts`). "Classes" and "training" are used in search results because they're true and searched; the pages still say cohorts.
- **Descriptions** are cut at a sentence or word, never mid-word, at about 155 characters.
- **Structured data:** the organisation (`#org`, with contact point and languages), the Dewas centre as a local business with the cohorts it teaches, a Course for every cohort (fees and dates only once confirmed), the cohort list on `/programs`, breadcrumbs on every inner page, and BlogPosting for guides.
- **Share cards:** every page has one; cohort and guide pages get their own (cohort name, category, "In person in Dewas", the first-month line), set in the site's display font.
- **Local FAQs** on `/dewas` answer "which coding class suits a beginner", "AI and data science in Dewas" and "practical internship" in plain words.
- After launch: add the site to Google Search Console (DNS or `GOOGLE_SITE_VERIFICATION`), submit `/sitemap.xml`, and make sure the Google Business listing's website link points to `/dewas`.

## Analytics

Nothing is measured until you switch it on, and never in development or on Vercel preview deployments (`src/lib/analytics-config.ts`).

- **Vercel Web Analytics** (cookieless visitor counts): in the Vercel project, open **Analytics → Enable**. It runs on the production deployment automatically. `NEXT_PUBLIC_VERCEL_ANALYTICS=0` turns it off in the code.
- **Google Analytics 4** (deeper reports, free): create a GA4 property and a web data stream, copy the measurement ID (`G-…`) into `NEXT_PUBLIC_GA_ID` for Production, and redeploy. Google signals and ad personalisation are off, ad storage is denied, and it stays off for browsers that send Global Privacy Control.

Events sent to GA (no names, phone numbers or emails, ever): `generate_lead` (a form opened WhatsApp, with the form type and cohort), `contact_whatsapp`, `contact_call`, `contact_email`, `get_directions`, `cohort_finder_complete` (with the suggested cohort), `referral_share`, `cta_click` (any element with `data-track="Label"`), and `web_vitals`. In GA, mark `generate_lead`, `contact_whatsapp` and `contact_call` as key events.

## Deploying on Vercel and connecting the domain

1. Push the project to GitHub (without `node_modules`, `.next` or any `.env*.local`), then in Vercel choose **Add New → Project** and import it. The Next.js preset needs no changes.
2. **Environment variables** (Project → Settings → Environment Variables), see `.env.example`: `NEXT_PUBLIC_GA_ID` (optional), `ENQUIRY_WEBHOOK_URL` and `ENQUIRY_WEBHOOK_SECRET` (optional). Leave `NEXT_PUBLIC_SITE_URL` until step 4.
3. Deploy. Until a domain is connected, canonical links, the sitemap and share cards use Vercel's production address automatically. Preview deployments (other branches) are kept out of search results and analytics.
4. **Domain:** Project → Settings → Domains → add your domain, and follow Vercel's DNS instructions at your registrar. Add both `www` and the bare domain, pick one as primary and let the other redirect. Then set `NEXT_PUBLIC_SITE_URL` to the primary, exactly as visitors see it (for example `https://www.skilastra.com`, no trailing slash), and redeploy.
5. Turn on Analytics (above), add the site to Google Search Console and submit `https://<your domain>/sitemap.xml`.
6. Test on a real phone: send an enquiry to WhatsApp, tap Call and Directions, open a shared link in WhatsApp to see the share card.
