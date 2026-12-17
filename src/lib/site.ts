import type { NavItem } from "@/types/navigation";

export const site = {
  name: "TACTIC",
  description: "Mapping residential care realities.",
} as const;

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "TACTIC Narrative", href: "/narrative" },
  { label: "Pattern Explorer", href: "/pattern-explorer" },
  { label: "About Us", href: "/about" },
];

export const toolLink: NavItem = {
  label: "Get the Tool",
  href: "/tool",
};

type AboutContent = {
  eyebrow: string;
  name: string;
  bio: string;
  portraitAlt: string;
  /** Placeholder links until the real destinations are provided. */
  messageHref: string;
  linkedinHref: string;
  funding: {
    heading: string;
    eyebrow: string;
    organisation: string;
    logoAlt: string;
    contactHref: string;
  };
};

export const about: AboutContent = {
  eyebrow: "Author Profile",
  name: "Author Name",
  bio: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesettin",
  portraitAlt: "Portrait of the author",
  messageHref: "#",
  linkedinHref: "#",
  funding: {
    heading: "Funding & Governance Credit",
    eyebrow: "Funded and supported by",
    organisation: "Multicultural Communities Council of SA (MCCSA).",
    logoAlt: "MCCSA logo",
    contactHref: "#",
  },
};

export const footerNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
];

type HeroAction = {
  label: string;
  href: string;
};

type HeroContent = {
  titleLines: readonly string[];
  body: string;
  imageAlt: string;
  /** Dithered portrait from `npm run dither`. Null keeps the layout placeholder. */
  imageSrc: string | null;
  actions: readonly HeroAction[];
};

export const hero: HeroContent = {
  titleLines: ["Mapping Residential", "Care Realities"],
  body: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1966, when designers at Letraset and James Mosley, the librarian at St Bride Printing Library in London, took a 1914 Cicero translation and scrambled it to make dummy text for Letraset's Body Type sheets. It has survived not only many decades, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised thanks to these sheets and more recently with desktop publishing software like Aldus PageMaker and Microsoft Word including versions of Lorem Ipsum.",
  imageAlt: "Portrait accompanying the residential care realities introduction",
  imageSrc: "/images/dithered/author-portrait.png",
  actions: [
    { label: "Explore Ideas", href: "/narrative" },
    { label: "Get the Tool", href: "/tool" },
  ],
};

type NarrativeCardContent = {
  id: string;
  label: string;
  title: string;
  body: string;
};

type NarrativeContent = {
  title: string;
  cards: readonly NarrativeCardContent[];
};

export const narrative: NarrativeContent = {
  title: "The TACTiC Narrative",
  cards: Array.from({ length: 6 }, (_, index) => ({
    id: `research-note-${index + 1}`,
    label: "Research note · 024",
    title: "Evidence before ornament.",
    body: "This container establishes a calm, archival reading surface with strict geometry, a restrained hairline, and a barely perceptible shadow.",
  })),
};
