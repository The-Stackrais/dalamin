import type { Texts } from '@/content';
import type { Service } from '@/content/en/services';
import { site } from '@/content/site';
import { languageInfo, localPath, type Language } from './language';

const organizationId = `${site.url}/#organization`;

type Faq = { question: string; answer: string };
export type Crumb = { label: string; href: string };

const address = (language: Language, path: string) => `${site.url}${localPath(language, path).replace(/^\/$/, '')}`;
const us = { '@type': 'Organization', '@id': organizationId, name: site.name, url: site.url };

export const faqPage = (list: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: list.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

export const breadcrumbList = (language: Language, crumbs: Crumb[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.label,
    item: address(language, crumb.href),
  })),
});

/** JSON-LD for the homepage. Only facts we have, so there is no street address or rating yet. */
export function homeStructuredData(language: Language, { ui, services, home }: Texts) {
  const { email, phone } = site.contact;

  return [
    {
      ...us,
      alternateName: site.fullName,
      logo: `${site.url}/brand/icon-512.png`,
      description: ui.meta.description,
      address: { '@type': 'PostalAddress', addressLocality: site.city, addressRegion: site.region, addressCountry: site.country },
      ...(email && { email }),
      ...(phone && { telephone: phone }),
      ...(site.social.length > 0 && { sameAs: site.social.map((link) => link.href) }),
      makesOffer: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.name, description: service.summary, url: address(language, `/services/${service.slug}`) },
      })),
    },
    {
      '@type': 'WebSite',
      '@id': `${address(language, '/')}/#website`,
      url: address(language, '/'),
      name: site.name,
      inLanguage: languageInfo[language].tag,
      publisher: { '@id': organizationId },
    },
    { ...faqPage(home.faqs), '@id': `${address(language, '/')}/#faq` },
  ];
}

export function serviceStructuredData(language: Language, service: Service, questions: Faq[]) {
  return [
    { '@type': 'Service', name: service.name, description: service.intro, url: address(language, `/services/${service.slug}`), provider: us },
    faqPage(questions),
  ];
}

export function contactStructuredData(language: Language, { ui, contact }: Texts) {
  return [{ '@type': 'ContactPage', url: address(language, '/contact'), name: ui.contactPage.meta.title, inLanguage: languageInfo[language].tag, about: us }, faqPage(contact.contactFaqs)];
}

export function aboutStructuredData(language: Language, { ui, about }: Texts) {
  return [
    { '@type': 'AboutPage', url: address(language, '/about'), name: ui.aboutPage.meta.title, inLanguage: languageInfo[language].tag, about: { ...us, description: ui.meta.description } },
    faqPage(about.aboutFaqs),
  ];
}
