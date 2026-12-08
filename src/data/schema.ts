export const faqSchema = (items: { q: string; a: string }[]) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

export const serviceSchema = (name: string, description: string, url: string) => ({
  '@type': 'Service',
  name,
  description,
  url,
  provider: { '@id': 'https://alternativehvacs.com/#business' },
  areaServed: { '@type': 'AdministrativeArea', name: 'San Francisco Peninsula, CA' },
});
