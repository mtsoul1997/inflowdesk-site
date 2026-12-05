// @polsia:user-owned — Organization + Service structured data for the home page.
// Ported from Polsia's Nov 29 "search and sharing setup", reworded to describe
// text answering (Inflow Desk does not answer phone calls today).

const areaServed = ['East Point', 'College Park', 'Hapeville', 'Atlanta'].map((name) => ({
  '@type': 'City',
  name,
}));

const description =
  'Inflow Desk LLC offers 24/7 AI text answering for owner-operated HVAC and plumbing shops in the Atlanta metro. It replies to customer texts, asks the right questions, separates emergencies from routine jobs, and sends the owner a clear job summary.';

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': 'https://inflowdesk.net/#organization',
    name: 'Inflow Desk LLC',
    legalName: 'Inflow Desk LLC',
    url: 'https://inflowdesk.net',
    description,
    areaServed,
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://inflowdesk.net/#service',
    name: '24/7 AI text answering',
    serviceType: 'AI text answering and intake for HVAC and plumbing shops',
    description:
      'Replies to customer texts 24/7, asks the right questions, separates emergencies from routine jobs, and sends the owner a clear job summary.',
    provider: { '@id': 'https://inflowdesk.net/#organization' },
    areaServed,
  },
];

export function HomeJsonLd() {
  const jsonLd = JSON.stringify(schema)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026');
  // type="application/ld+json" is data, not executable script, so it needs no CSP nonce.
  return <script type="application/ld+json">{jsonLd}</script>;
}
