export type ContactMethod = {
  label: string;
  value: string;
  href: string;
  icon: 'twitter' | 'github' | 'linkedin' | 'email';
  color: string;
};

export const contactMethods: ContactMethod[] = [
  {
    label: 'Twitter',
    value: '@ehgp93',
    href: 'https://twitter.com/ehgp93',
    icon: 'twitter',
    color: 'var(--brand-twitter)'
  },
  {
    label: 'Email',
    value: 'ehgp95@gmail.com',
    href: 'mailto:ehgp95@gmail.com',
    icon: 'email',
    color: 'var(--brand-medium-gold)'
  },
  {
    label: 'GitHub',
    value: 'ehgp',
    href: 'https://github.com/ehgp',
    icon: 'github',
    color: 'var(--brand-mono)'
  },
  {
    label: 'LinkedIn',
    value: 'ehgp',
    href: 'https://www.linkedin.com/in/ehgp',
    icon: 'linkedin',
    color: 'var(--brand-linkedin)'
  }
];
