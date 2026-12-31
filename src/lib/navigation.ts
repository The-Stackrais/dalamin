import type { Texts } from '@/content';

export type NavItem = {
  label: string;
  href: string;
  /** What the link to the whole list is called in the mobile menu. */
  all?: string;
  children?: { label: string; note: string; href: string }[];
};

export const navigation = ({ ui, services, industries }: Texts): NavItem[] => [
  {
    label: ui.common.services,
    href: '/services',
    all: ui.nav.allServices,
    children: services.map(({ name, short, slug }) => ({ label: name, note: short, href: `/services/${slug}` })),
  },
  {
    label: ui.common.whoWeHelp,
    href: '/who-we-help',
    all: ui.nav.allIndustries,
    children: industries.map(({ name, short, slug }) => ({ label: name, note: short, href: `/who-we-help/${slug}` })),
  },
  { label: ui.common.projects, href: '/projects' },
  { label: ui.common.howWeWork, href: '/how-we-work' },
  { label: ui.common.about, href: '/about' },
];
