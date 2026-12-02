// @polsia:user-owned — brand identity. Edit freely. `site.ts` re-exports
// siteName/siteDescription; `manifest.ts` + `opengraph-image.tsx` read `brandVisual`.

export const siteName = 'Inflow Desk';
export const siteDescription =
  '24/7 AI-powered customer intake for owner-operated HVAC and plumbing shops in the Atlanta metro.';

// PWA + social-share colors. HEX only (CSS variables aren't readable here) — set
// them to match the theme you define in src/app/brand-theme.css. The starter
// values are achromatic placeholders, not a palette.
export const brandVisual = {
  /** PWA browser-UI / status-bar color — usually your background or primary. */
  themeColor: '#F2EFE7',
  /** PWA splash + install background. */
  backgroundColor: '#F2EFE7',
  /** Social-share (OG/Twitter) image. */
  og: {
    background: '#14293A',
    foreground: '#F8F4EB',
    /** Second line under the site name; '' hides it. */
    tagline: 'AI text answering for Atlanta HVAC + plumbing shops',
    /** Optional https PNG/JPEG background photo; '' keeps the plain-color card. */
    image: '',
  },
} as const;
