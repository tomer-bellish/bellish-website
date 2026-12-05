// JSON-LD and hreflang for a service page, shared by the English and Hebrew routes.
import { type Service, servicePath } from '../data/services';
import type { Lang } from '../i18n';
import { SITE } from '../data/site';

export function serviceMeta(service: Service, lang: Lang) {
  const t = service[lang];
  const path = servicePath(service.slug, lang);
  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: lang === 'he' ? 'דף הבית' : 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: lang === 'he' ? 'תחומים' : 'Expertise', item: SITE + (lang === 'he' ? '/he/services/' : '/services/') },
        { '@type': 'ListItem', position: 3, name: t.name, item: SITE + path },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: t.name,
      serviceType: service.en.name,
      description: t.description,
      url: SITE + path,
      inLanguage: lang === 'he' ? 'he-IL' : 'en',
      provider: { '@type': 'ProfessionalService', name: 'Bellish Architects', url: `${SITE}/` },
      areaServed: { '@type': 'Country', name: 'Israel' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: lang === 'he' ? 'he-IL' : 'en',
      mainEntity: t.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ];
  return { t, path, jsonLd };
}
