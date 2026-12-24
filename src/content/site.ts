/**
 * ---------------------------------------------------------------------------
 *  Folio Lite content file
 * ---------------------------------------------------------------------------
 *  Every word and link on the site lives here: name, intro, about text,
 *  projects, contact, footer, the 404 page and the small accessibility labels.
 *  Edit this file, save, and the site updates. You do not need to touch the
 *  components for normal content changes.
 *
 *  PLACEHOLDERS: the Latin text, the projects and every example.com link below
 *  are filler. Replace them with your own before you publish.
 * ---------------------------------------------------------------------------
 */

export type Link = { label: string; href: string };

export type Project = {
  title: string;
  year: string;
  /** One or two sentences about the project. */
  summary: string;
  tags: string[];
  /**
   * External links (live site, source code, write-up, ...). The first link is
   * shown as the main button. Use [] for a project without links.
   */
  links: Link[];
};

export const site = {
  // -------------------------------------------------------------------------
  // Identity and SEO
  // -------------------------------------------------------------------------
  name: "tai2",
  role: "Software engineer",
  /** Your live address, used for SEO metadata. No trailing slash. */
  url: "https://tai2-dev.github.io",
  title: "tai2, software engineer",
  description:
    "Portfolio of tai2, software engineer.", // PLACEHOLDER: one line about what you do
  locale: "en",

  /** Links in the top bar (shown from tablet width up). */
  nav: [
    { label: "About", href: "#about" },
    { label: "Work", href: "#work" },
    { label: "Contact", href: "#contact" },
  ] satisfies Link[],

  // -------------------------------------------------------------------------
  // Hero (the first thing visitors read)
  // -------------------------------------------------------------------------
  hero: {
    /** Small line above the headline. */
    eyebrow: "tai2, software engineer",
    /** Big opening statement. `headlineHighlight` is set in the accent color. */
    headlineStart: "Lorem ipsum dolor sit amet,", // PLACEHOLDER
    headlineHighlight: "consectetur adipiscing", // PLACEHOLDER
    headlineEnd: ".",
    text: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.", // PLACEHOLDER
    primaryCta: { label: "See my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },

  // -------------------------------------------------------------------------
  // About
  // -------------------------------------------------------------------------
  about: {
    eyebrow: "About",
    title: "A little about me",
    paragraphs: [
      // PLACEHOLDER
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
      "Sunt in culpa qui officia deserunt mollit anim id est laborum. Curabitur pretium tincidunt lacus, nulla gravida orci a odio.",
    ],
    /** Short list of tools or skills shown as tags. Use [] to hide it. */
    skillsLabel: "Tools I use most",
    skills: ["Lorem", "Ipsum", "Dolor", "Amet", "Tempor", "Magna"], // PLACEHOLDER
  },

  // -------------------------------------------------------------------------
  // Projects (each card links out to your live site, code or write-up)
  // -------------------------------------------------------------------------
  work: {
    eyebrow: "Work",
    title: "Selected projects",
    subtitle: "Nemo enim ipsam voluptatem quia voluptas sit.", // PLACEHOLDER
  },

  projects: [
    {
      title: "Aurora Borealis", // PLACEHOLDER
      year: "2026",
      summary:
        "Integer in mauris eu nibh euismod gravida, duis ac tellus et risus vulputate vehicula.",
      tags: ["Lorem", "Ipsum", "Dolor"],
      links: [
        { label: "Live demo", href: "https://example.com" },
        { label: "Source code", href: "https://example.com" },
      ],
    },
    {
      title: "Terra Incognita", // PLACEHOLDER
      year: "2025",
      summary:
        "Praesent dapibus neque id cursus faucibus, tortor neque egestas augue eu vulputate.",
      tags: ["Tempor", "Magna", "Aliqua"],
      links: [{ label: "Documentation", href: "https://example.com" }],
    },
    {
      title: "Carpe Noctem", // PLACEHOLDER
      year: "2025",
      summary:
        "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae.",
      tags: ["Veniam", "Nostrud", "Ullamco"],
      links: [{ label: "Visit site", href: "https://example.com" }],
    },
    {
      title: "Ad Astra", // PLACEHOLDER
      year: "2024",
      summary:
        "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis.",
      tags: ["Labore", "Dolore"],
      links: [{ label: "Write-up", href: "https://example.com" }],
    },
  ] satisfies Project[],

  // -------------------------------------------------------------------------
  // Contact (no backend: a mailto link)
  // -------------------------------------------------------------------------
  contact: {
    eyebrow: "Contact",
    titleStart: "Quis custodiet ipsos?", // PLACEHOLDER
    titleAccent: "Scribe mihi.", // PLACEHOLDER
    text: "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.", // PLACEHOLDER
    email: "hello@example.com", // PLACEHOLDER
    buttonLabel: "Write an email",
  },

  // -------------------------------------------------------------------------
  // Folio Pro note (Lite only). Set `show: false` to remove it from your site.
  // Keeping it is not required by the MIT license; it just helps.
  // -------------------------------------------------------------------------
  proCallout: {
    show: false,
    eyebrow: "Folio Lite",
    title: "Want a case study for every project?",
    text: "This free edition ships a hero, about section, project list, contact and dark mode. Folio Pro adds a case-study page per project, generated cover art, a pinned sidebar with section navigation, an availability badge, an experience timeline, skills, a notes list and a copy-to-clipboard contact panel.",
    cta: { label: "See Folio Pro", href: "https://florentkastrati.gumroad.com/l/jrkmww" },
    demo: { label: "Pro live demo", href: "https://kastratidev.github.io/folio/" },
  },

  // -------------------------------------------------------------------------
  // Footer
  // -------------------------------------------------------------------------
  footer: {
    /** PLACEHOLDER URLs: replace with your own profiles, or use [] to hide. */
    social: [
      { label: "GitHub", href: "https://github.com/tai2-dev" },
      { label: "LinkedIn", href: "https://example.com/profile" },
      { label: "Email", href: "mailto:hello@example.com" },
    ] satisfies Link[],
    /** Delete this line once your own content is in. Use "" to hide it. */
    note: "",
    credit: { label: "Built with Folio Lite", href: "https://github.com/kastratidev/folio-lite" },
    backToTop: "Back to top",
  },

  // -------------------------------------------------------------------------
  // 404 page
  // -------------------------------------------------------------------------
  notFound: {
    eyebrow: "404",
    title: "This page does not exist.",
    text: "The link may be old, or the page has moved.",
    back: "Back to the homepage",
  },

  // -------------------------------------------------------------------------
  // Small labels for screen readers and buttons
  // -------------------------------------------------------------------------
  labels: {
    skipLink: "Skip to content",
    mainNav: "Main",
    toDark: "Switch to dark theme",
    toLight: "Switch to light theme",
    tags: "Tags",
    projectLinks: "Links",
    social: "Social links",
  },
};

export type Site = typeof site;
