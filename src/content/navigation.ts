interface NavItem {
  href: string;
  label: string;
  menu?: boolean;
  badge?: string;
  /** Shown only in the mobile drawer. */
  drawerOnly?: boolean;
}

export const mainNav: NavItem[] = [
  { href: "/", label: "Home", drawerOnly: true },
  { href: "/programs", label: "Skilastra Missions", menu: true },
  { href: "/cohort-finder", label: "Find Your Mission", drawerOnly: true },
  { href: "/dewas", label: "Dewas centre" },
  { href: "/community", label: "404 Club" },
  { href: "/talks", label: "Talks", drawerOnly: true },
  { href: "/online", label: "Online", badge: "soon", drawerOnly: true },
  { href: "/experiences", label: "Inside Skilastra", drawerOnly: true },
  { href: "/parents", label: "For parents", drawerOnly: true },
  { href: "/partner", label: "City partnerships", drawerOnly: true },
  { href: "/institutions", label: "For institutions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/projects", label: "Projects", drawerOnly: true },
  { href: "/events", label: "Events", drawerOnly: true },
  { href: "/resources/dsa-sheet", label: "DSA sheet", drawerOnly: true },
  { href: "/guides", label: "Guides", drawerOnly: true },
];

export const footerNav = {
  /** Shown after the featured cohorts in the "Cohorts" column. */
  cohorts: [
    { href: "/cohort-finder", label: "Find Your Mission" },
    { href: "/resources/dsa-sheet", label: "Free DSA sheet" },
  ],
  learn: [
    { href: "/events", label: "Events & workshops" },
    { href: "/#tank", label: "Skilastra Tank" },
    { href: "/projects", label: "Projects" },
    { href: "/experiences", label: "Inside Skilastra" },
    { href: "/guides", label: "Guides" },
    { href: "/online", label: "Online interest list" },
  ],
  skilastra: [
    { href: "/about", label: "About" },
    { href: "/dewas", label: "Dewas centre" },
    { href: "/parents", label: "For parents" },
    { href: "/community", label: "404 Club" },
    { href: "/partner", label: "City partnerships" },
    { href: "/contact", label: "Contact" },
  ],
  institutions: [
    { href: "/talks", label: "Career & AI talks" },
    { href: "/institutions", label: "Institution partnerships" },
    { href: "/institutions#engagements", label: "Workshops & sessions" },
    { href: "https://forms.gle/XAKNgYLUhp9wDLzv5", label: "Partner With Skilastra" },
  ],
  legal: [
    { href: "/privacy", label: "Privacy policy" },
    { href: "/terms", label: "Terms & conditions" },
  ],
};
