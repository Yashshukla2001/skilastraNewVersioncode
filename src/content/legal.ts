import { gaId, vercelAnalytics } from "@/lib/analytics-config";
import { site } from "./site";

/**
 * LEGAL CONTENT — Terms & Conditions and Privacy Policy.
 * ------------------------------------------------------
 * Written in plain language for an offline training institute in India, with the
 * Digital Personal Data Protection Act, 2023 ("DPDP Act") and the Information
 * Technology Act, 2000 in mind.
 *
 * ⚠ DRAFT. This is a careful starting point, not legal advice. Before launch:
 *   1. add the registered legal name of the entity that runs Skilastra (see LEGAL_ENTITY),
 *   2. add an official email and name a Grievance Officer,
 *   3. have a lawyer review both documents against your actual fee/refund terms and practices.
 */

export type LegalBlock = string | { list: string[] } | { note: string };
export interface LegalSection {
  id: string;
  title: string;
  body: LegalBlock[];
}
export interface LegalDoc {
  title: string;
  summary: string;
  updated: string;
  sections: LegalSection[];
}

/** Replace with the registered name (e.g. "Exsora Technologies Pvt. Ltd.") once confirmed. */
export const LEGAL_ENTITY = `${site.name} (powered by ${site.poweredBy})`;
const UPDATED = "13 October 2026";

const a = site.contact.address;
const addressLine = a ? `${a.line1}, ${a.line2 ? `${a.line2}, ` : ""}${a.city}, ${a.state} ${a.postalCode}, India` : `${site.location.city}, ${site.location.region}, India`;
const phone = site.contact.phoneDisplay ?? "the number on our contact page";
const email = site.contact.email;
const reach = `by phone or WhatsApp on ${phone}${email ? `, by email at ${email}` : ""}, or in writing to ${addressLine}`;

export const terms: LegalDoc = {
  title: "Terms & Conditions",
  summary: `The rules for using this website and for joining cohorts, workshops and events run by ${site.name} at our ${site.location.city} centre.`,
  updated: UPDATED,
  sections: [
    {
      id: "about",
      title: "1. Who we are and what these terms cover",
      body: [
        `${LEGAL_ENTITY} ("${site.name}", "we", "us") runs offline technology cohorts, workshops and events from our centre at ${addressLine}. Participants are called Future Builders ("you").`,
        `These Terms & Conditions apply when you use this website, send us an enquiry, enrol in a cohort, attend a workshop, event or campus session, or use any material we provide. By doing any of these, you agree to these terms. If you do not agree, please do not use the website or our services.`,
        `Our Privacy Policy explains how we handle personal data and forms part of these terms.`,
      ],
    },
    {
      id: "website",
      title: "2. Using this website",
      body: [
        "You may browse, share links to and print pages for personal, non-commercial use. You must not:",
        {
          list: [
            "copy, resell or republish our cohort content, curriculum structure, text or design as your own;",
            "try to break, overload, scrape at scale or gain unauthorised access to the website or its systems;",
            "submit false, misleading or someone else's details through our forms;",
            "use the website for anything unlawful, harmful or abusive.",
          ],
        },
        "We try to keep the website accurate and available, but it is provided “as is”. Pages may be updated, moved or temporarily unavailable without notice.",
      ],
    },
    {
      id: "information",
      title: "3. Cohort information, fees and imagery",
      body: [
        "Cohort names, curricula, durations, batch types, tools and fees shown on this website describe what we plan to offer and may change as cohorts are improved.",
        {
          note: "Fees shown on this website are indicative. The final fee, what it includes, taxes (if any) and payment options are confirmed in writing — on your enrolment form or fee receipt — before you pay. That written confirmation takes precedence over anything on the website.",
        },
        "Batch start dates are announced on enquiry. A batch may be rescheduled, merged or cancelled if there are too few participants or for reasons outside our control; if that happens before your batch starts we will offer you another batch or follow the refund terms you were given.",
        "Some photos and videos on this website are licence-free stock footage, labelled “illustrative”. They show the kind of environment we aim for and are not photos of our own sessions or participants unless stated.",
        `Online batches are not yet available. Anything said on this website about online learning describes future plans, which may change.`,
      ],
    },
    {
      id: "enrolment",
      title: "4. Enquiries, visits and enrolment",
      body: [
        "Sending an enquiry, requesting a callback or visiting the centre does not create any obligation for you or for us. A place in a batch is confirmed only when you complete enrolment and the first payment is acknowledged in writing.",
        "To enrol you may be asked for your name, contact details, educational background and, for participants under 18, a parent or guardian's details and consent. You confirm that what you provide is accurate.",
        "We may decline or cancel an enrolment if information provided is false, if a cohort is not suitable for you (we will tell you why), or for a breach of these terms.",
      ],
    },
    {
      id: "fees",
      title: "5. Fees, instalments and refunds",
      body: [
        "Fees are payable as set out in your written fee terms — in full or in instalments where offered. Payments should be made only through the methods listed on your enrolment form or receipt. Always ask for a receipt.",
        "If an instalment is overdue, we may pause access to classes or material until it is paid, after reminding you.",
        "Refunds, batch transfers and cohort changes are governed by the written refund terms given to you before you pay. Please read them carefully and ask us if anything is unclear. Where those terms do not cover a situation, we will handle requests fairly and in good faith.",
        "Approved refunds are made to the original payment method (or as agreed in writing) within a reasonable time.",
      ],
    },
    {
      id: "conduct",
      title: "6. At the centre: conduct and safety",
      body: [
        "Our centre is a shared learning space. We expect every Future Builder, mentor and visitor to:",
        {
          list: [
            "treat others with respect — no harassment, bullying, discrimination or abusive language, in person or in cohort groups;",
            "follow instructions from mentors and staff, including safety and timing instructions;",
            "use centre computers, networks and equipment only for learning, and never to access illegal or harmful content;",
            "do your own work in assessments and give credit when you use others' code or ideas;",
            "take care of the premises — damage caused deliberately or through negligence may have to be paid for.",
          ],
        },
        "You are responsible for your own belongings, including laptops and phones. We may suspend or remove a participant for serious or repeated breaches, after giving them a chance to explain. Fees for a removal due to misconduct are handled under your written refund terms.",
        "Attendance matters for learning. Missed classes may be covered through recordings, notes or doubt sessions where available, but we cannot guarantee a repeat of any session.",
      ],
    },
    {
      id: "work",
      title: "7. Your projects and our material",
      body: [
        "You own the code, designs and projects you create during a cohort, except for starter code, templates or assets we provide, which remain ours or our licensors'.",
        "Cohort notes, slides, problem sets, recordings and other material we provide are for your personal learning. Please do not share, sell or publish them without our written permission.",
        `With your permission (and a parent or guardian's, if you are under 18), we may showcase your project on our website or social media with credit to you. You can ask us to remove it at any time.`,
        "Photos or videos taken at sessions and events are used for promotion only with consent. Tell the team if you do not want to appear in them.",
      ],
    },
    {
      id: "certificates",
      title: "8. Certificates, internships and careers",
      body: [
        "Certificates are issued to participants who meet the completion criteria explained at the start of the cohort (for example attendance, assignments and a final project). A Skilastra certificate confirms that you completed our cohort; it is not a university degree or a government-recognised qualification unless explicitly stated.",
        "Where a cohort includes a practical internship, live project or project-based work experience, its nature, duration, eligibility and any stipend are described to you in writing. An internship is a learning opportunity, not an offer of employment.",
        {
          note: "We do not guarantee jobs, placements, internships with any particular company, salaries or interview results. Career support such as resume reviews, mock interviews and referrals depends on your effort and on opportunities available at the time.",
        },
      ],
    },
    {
      id: "minors",
      title: "9. Participants under 18",
      body: [
        "Many cohorts welcome school students. If you are under 18, a parent or legal guardian must agree to these terms and complete enrolment on your behalf, and they remain responsible for fee payments and for your travel to and from the centre.",
      ],
    },
    {
      id: "third-party",
      title: "10. Third-party services and links",
      body: [
        "This website links to and embeds third-party services such as Google Maps, WhatsApp, LeetCode and stock media providers. Those services have their own terms and privacy policies, and we are not responsible for their content or how they work.",
        "Cohorts may use free or paid third-party tools (for example code editors, cloud platforms or AI tools). You agree to follow their terms when you use them.",
      ],
    },
    {
      id: "liability",
      title: "11. Our responsibility to you",
      body: [
        "We deliver our cohorts with reasonable skill and care. To the extent permitted by law:",
        {
          list: [
            "we are not liable for indirect or consequential losses, such as lost opportunities, income or data;",
            "our total liability for any claim relating to a cohort is limited to the fees you paid for that cohort;",
            "we are not responsible for delays or interruptions caused by events beyond our reasonable control, such as power or internet outages, natural events, illness or government orders.",
          ],
        },
        "Nothing in these terms limits any right you have under the Consumer Protection Act, 2019 or any other law that cannot be excluded.",
      ],
    },
    {
      id: "changes",
      title: "12. Changes to these terms",
      body: [
        "We may update these terms from time to time. The date at the top shows when they last changed. Changes do not affect fees or refund terms you have already agreed to in writing.",
      ],
    },
    {
      id: "law",
      title: "13. Governing law and disputes",
      body: [
        `These terms are governed by the laws of India. If a concern comes up, please talk to us first — most issues can be solved quickly. If a dispute cannot be resolved, the courts at ${site.location.city}, ${site.location.region} will have jurisdiction, subject to any rights you have to approach a consumer commission.`,
      ],
    },
    {
      id: "contact",
      title: "14. Contact",
      body: [`Questions about these terms? Reach the ${site.name} team ${reach}.`],
    },
  ],
};

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  summary: `What personal data ${site.name} collects through this website and at our ${site.location.city} centre, why we use it, who we share it with and the rights you have under the Digital Personal Data Protection Act, 2023.`,
  updated: UPDATED,
  sections: [
    {
      id: "who",
      title: "1. Who is responsible for your data",
      body: [
        `${LEGAL_ENTITY} decides how and why your personal data is used, which makes us the “Data Fiduciary” under India's Digital Personal Data Protection Act, 2023 (“DPDP Act”). Our address is ${addressLine}.`,
        "This policy covers this website, enquiries you send us (by form, phone, WhatsApp or in person), enrolment in our cohorts, and attendance at our workshops, events and campus sessions.",
      ],
    },
    {
      id: "collect",
      title: "2. What we collect",
      body: [
        "We only collect what we need. Depending on how you interact with us this may include:",
        {
          list: [
            "Enquiry details — your name, email, phone number, city, who you are (student, parent, professional), the cohort or session you're interested in, and your message.",
            "Institution enquiries — your institution's name, your designation, the type of session, expected audience size and a tentative date.",
            "Enrolment details — your contact details, educational background, date of birth or age, a parent or guardian's details for participants under 18, and fee and payment records (we do not store card or UPI PINs).",
            "Learning records — attendance, assignments, project submissions, feedback and certificates.",
            "Context about your enquiry — the page you sent it from, the referring website and campaign tags (UTM parameters) if present, and the name of the friend who referred you if you fill that in.",
            "Technical data — when you visit, the servers that host this website record standard information such as your IP address, browser type and the pages requested, to keep the site secure and working.",
            ...(gaId || vercelAnalytics ? ["Usage data — how the website is used (pages viewed, device and browser, approximate location, and buttons tapped), through the analytics described in section 6."] : []),
          ],
        },
        "The enquiry form opens WhatsApp with the details you typed already filled in. They reach us only when you press send in WhatsApp, and WhatsApp's own terms and privacy policy apply to that message.",
        "Please do not send us sensitive information we haven't asked for (such as health or financial details) through the enquiry form.",
      ],
    },
    {
      id: "use",
      title: "3. Why we use it",
      body: [
        "We process personal data on the basis of your consent, or for legitimate uses permitted by the DPDP Act (for example when you voluntarily give us information for a specific purpose, or to meet a legal obligation). We use it to:",
        {
          list: [
            "respond to your enquiry and arrange visits and callbacks;",
            "enrol you, run your batch, track progress and issue certificates;",
            "manage fees, receipts and instalments, and meet tax and accounting requirements;",
            "plan workshops and sessions with institutions;",
            "tell you about batches, events or online launches you asked about — you can opt out at any time;",
            "keep our website, centre and systems secure, and prevent spam or misuse.",
          ],
        },
        "We do not sell your personal data, and we do not use it for automated decisions that have legal or similarly significant effects on you.",
      ],
    },
    {
      id: "children",
      title: "4. Children's data",
      body: [
        "Under the DPDP Act a child is anyone under 18. We collect a child's personal data only with verifiable consent from a parent or lawful guardian, use it only to provide our cohorts safely, and never use it for tracking, behavioural monitoring or targeted advertising.",
        "If you believe a child has given us data without a guardian's consent, contact us and we will delete it.",
      ],
    },
    {
      id: "share",
      title: "5. Who we share it with",
      body: [
        "We share personal data only when needed, and only with:",
        {
          list: [
            `service providers who help us run things — website hosting, the form delivery service connected to this website, messaging (such as WhatsApp), email, ${gaId ? "website analytics (Google Analytics), " : ""}payment and accounting providers — bound to use it only for our purposes;`,
            "institutions you attend a campus session through, limited to attendance and participation details where they organised the session;",
            "authorities, when the law requires it, or to protect the rights, safety or property of our participants and team.",
          ],
        },
        "Some providers may store data on servers outside India. Where that happens we rely on providers with appropriate safeguards and follow any restrictions notified under the DPDP Act.",
      ],
    },
    {
      id: "cookies",
      title: gaId || vercelAnalytics ? "6. Cookies, analytics, local storage and embedded content" : "6. Cookies, local storage and embedded content",
      body: [
        `This website does not set advertising cookies${gaId ? "" : " or tracking cookies of its own"}. It uses your browser's storage for a few small conveniences, which stay on your device and are never sent to us:`,
        {
          list: [
            "a session flag so the intro animation plays only once per visit;",
            "your progress and starred problems on the free DSA sheet;",
            "if you opened a link a friend shared with you, their name, kept for 30 days so the enquiry form can fill in “Referred by” (you can change or clear it there).",
          ],
        },
        ...(gaId
          ? [
              "We use Google Analytics to understand how the website is used: which pages are visited, the device and browser, roughly where visitors are (city level), how they found us, and which buttons are tapped (for example WhatsApp, Call or Directions). It sets first-party cookies (named _ga) that can last up to two years. Google signals and advertising features are switched off, we never send it your name, phone number, email or anything you type into a form, and it does not run if your browser sends a Global Privacy Control signal. You can also block it in your browser settings or with Google's opt-out browser add-on.",
            ]
          : []),
        ...(vercelAnalytics ? ["We use Vercel Web Analytics, which counts page views without cookies and without identifying you."] : []),
        "Some pages load content from third parties — the Google Maps embed of our centre, and licence-free photos and videos from Unsplash and Mixkit. When those load, the provider receives your IP address and may set its own cookies under its own privacy policy. Clicking a WhatsApp, phone or email link hands the conversation to that app.",
        ...(gaId || vercelAnalytics ? [] : ["This website does not use analytics. If we add them, we will update this section first."]),
      ],
    },
    {
      id: "retention",
      title: "7. How long we keep it",
      body: [
        "We keep personal data only as long as it is needed for the purpose it was collected for:",
        {
          list: [
            "enquiries that don't lead to enrolment — up to 12 months after our last contact, unless you ask us to delete them sooner;",
            "enrolment and learning records — for the duration of your cohort and a reasonable period after, so we can verify certificates;",
            "fee and payment records — for as long as tax and accounting laws require.",
          ],
        },
        "After that, data is deleted or anonymised.",
      ],
    },
    {
      id: "security",
      title: "8. How we protect it",
      body: [
        "We use reasonable security safeguards — limited access for staff who need it, secure (HTTPS) connections, spam protection on forms and trusted service providers. No system is perfectly secure; if a personal data breach occurs we will act promptly and notify you and the Data Protection Board of India as the law requires.",
      ],
    },
    {
      id: "rights",
      title: "9. Your rights",
      body: [
        "Under the DPDP Act you have the right to:",
        {
          list: [
            "get a summary of the personal data we hold about you and how we use it;",
            "have inaccurate or incomplete data corrected and updated;",
            "have your data erased when it is no longer needed (some records, like fee receipts, must be kept by law);",
            "withdraw consent at any time — this won't affect anything done before, but we may not be able to continue a service that depends on it;",
            "nominate someone to exercise these rights for you in case of death or incapacity;",
            "have your grievances addressed by us, and then approach the Data Protection Board of India if you are not satisfied.",
          ],
        },
        `To use any of these rights, contact us ${reach}. We may need to confirm your identity first, and we aim to respond within 30 days.`,
      ],
    },
    {
      id: "grievance",
      title: "10. Grievance redressal",
      body: [
        `If you have a concern about how your data is handled, please contact our team ${reach}, marked “Privacy / Grievance”. We will acknowledge it and try to resolve it promptly.`,
        { note: "A named Grievance Officer and official email address will be published here once confirmed." },
      ],
    },
    {
      id: "changes",
      title: "11. Changes to this policy",
      body: [
        "We may update this policy as our services change — for example when online batches launch. The date at the top shows the latest version. If a change significantly affects how we use data you've already given us, we'll tell you and ask for consent where required.",
      ],
    },
  ],
};
