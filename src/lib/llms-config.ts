// @polsia:user-owned — per-app content for /llms.txt (route.ts is
// framework-owned). Applied only when the deploy is indexable (SEO_INDEXABLE).
//
// The SHAPE (types) is framework-owned in src/lib/llms.ts; here you declare the
// VALUE. The `## Pages` list is generated for you from the public
// routes in src/lib/nav.ts + src/lib/seo-routes.ts — enrich it here with an
// intro, per-page descriptions, extra curated sections, and an `## Optional`
// section. Example:
//
//   export const llmsConfig: LlmsConfig = {
//     intro: 'Acme helps teams ship faster with a hosted CI pipeline.',
//     pageDescriptions: {
//       '/': 'Product overview and sign-up.',
//       '/pricing': 'Plans, limits, and pricing.',
//     },
//     sections: [
//       {
//         title: 'Docs',
//         links: [
//           { label: 'API reference', href: '/docs/api', description: 'REST endpoints.' },
//           { label: 'Status', href: 'https://status.acme.com' }, // external URL, kept as-is
//         ],
//       },
//     ],
//     optional: [{ label: 'Changelog', href: '/changelog' }],
//   };
import type { LlmsConfig } from '@/lib/llms';

export const llmsConfig: LlmsConfig = {
  intro:
    'Inflow Desk LLC provides 24/7 AI text answering for owner-operated HVAC and plumbing shops in the Atlanta metro, including East Point, College Park, Hapeville, Atlanta, and nearby areas. It replies to customer texts, asks the right questions, separates emergencies from routine jobs, and sends the owner a clear job summary.',
  pageDescriptions: {
    '/': 'How Inflow Desk helps Atlanta-area HVAC and plumbing shops answer inquiries and prepare clear job summaries.',
    '/demo':
      'Scripted examples for no-heat emergency intake and a routine HVAC tune-up. The demo is not connected to a live service.',
    '/book-demo': 'Request a demo conversation for an owner-operated HVAC or plumbing shop.',
    '/careers':
      'Express interest as a trade-school graduate or independent 1099 sales representative.',
    '/privacy': 'How details submitted through this website are stored and used.',
    '/terms': 'Terms for this website, inquiry forms, and the simulated intake demo.',
    '/sample-summary':
      'Fictional text-intake summaries for HVAC and plumbing shops in the Atlanta metro, with urgent and routine requests.',
    '/areas/east-point':
      'AI text answering for HVAC and plumbing shops in East Point, Atlanta metro, with after-hours requests gathered for owner review.',
    '/areas/college-park':
      'AI text answering for HVAC and plumbing shops in College Park, Atlanta metro, with after-hours requests gathered for owner review.',
    '/areas/hapeville':
      'AI text answering for HVAC and plumbing shops in Hapeville, Atlanta metro, with after-hours requests gathered for owner review.',
    '/areas/atlanta':
      'AI text answering for HVAC and plumbing shops in Atlanta, with after-hours requests gathered for owner review.',
    '/faq':
      'Answers about AI text answering for Atlanta metro HVAC and plumbing shops, urgent requests, and how information is handled.',
  },
};
