// @polsia:user-owned — distinct, fact-light copy for Inflow Desk service-area pages.

export const serviceAreas = {
  'east-point': {
    name: 'East Point',
    description:
      'An HVAC or plumbing call from East Point may come in after the shop has closed, whether it concerns a no-heat problem or a leak. Inflow Desk can collect the reported details and send a summary for the shop owner to review.',
  },
  'college-park': {
    name: 'College Park',
    description:
      'For a shop serving College Park, an after-hours call might be a cooling issue, a water problem, or a routine service request. Inflow Desk gathers the details so the owner can review the request and choose the next step.',
  },
  hapeville: {
    name: 'Hapeville',
    description:
      'A Hapeville customer may reach an HVAC or plumbing shop after the workday with a repair question or a routine request. Inflow Desk can collect the issue and prepare a summary for owner review.',
  },
  atlanta: {
    name: 'Atlanta',
    description:
      'Shops serving Atlanta may receive heating, cooling, or plumbing inquiries outside normal office hours. Inflow Desk can collect the caller’s details and organize the request for the owner to review.',
  },
} as const;

export type ServiceAreaSlug = keyof typeof serviceAreas;

export function isServiceAreaSlug(slug: string): slug is ServiceAreaSlug {
  return Object.hasOwn(serviceAreas, slug);
}
