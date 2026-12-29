export type SocialLink = {
  label: string;
  href: string;
  icon: "twitter" | "github" | "linkedin" | "email" | "portfolio" | "paper";
  color: string;
};

export const primarySocials: SocialLink[] = [
  {
    label: "Resume",
    href: "https://ehgp.github.io/resumes",
    icon: "paper",
    color: "var(--brand-mono)",
  },
  {
    label: "@ehgp93",
    href: "https://twitter.com/ehgp93",
    icon: "twitter",
    color: "var(--brand-twitter)",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ehgp/",
    icon: "linkedin",
    color: "var(--brand-linkedin)",
  },
  {
    label: "📫 Reach me",
    href: "mailto:ehgp95@gmail.com",
    icon: "email",
    color: "var(--brand-medium-gold)",
  },
  {
    label: "👨\u200d💻 Projects",
    href: "https://ehgp.github.io/my-work/",
    icon: "portfolio",
    color: "var(--brand-mono)",
  },
];

export const contactLinks: SocialLink[] = [
  {
    label: "@ehgp93",
    href: "https://twitter.com/ehgp93",
    icon: "twitter",
    color: "var(--brand-twitter)",
  },
  {
    label: "ehgp",
    href: "https://github.com/ehgp",
    icon: "github",
    color: "var(--brand-mono)",
  },
  {
    label: "ehgp",
    href: "https://www.linkedin.com/in/ehgp/",
    icon: "linkedin",
    color: "var(--brand-linkedin)",
  },
  {
    label: "Mail EHGP",
    href: "mailto:ehgp95@gmail.com",
    icon: "email",
    color: "var(--brand-medium-gold)",
  },
];
