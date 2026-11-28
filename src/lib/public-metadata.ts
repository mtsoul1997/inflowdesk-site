// @polsia:user-owned — shared page metadata for public Inflow Desk routes.
import type { Metadata } from 'next';
import { siteName } from '@/lib/brand';

type PublicMetadataInput = {
  title: string;
  description: string;
  path: string;
};

export function publicMetadata({ title, description, path }: PublicMetadataInput): Metadata {
  const fullTitle = `${title} · ${siteName}`;
  const imageAlt = 'Inflow Desk pipe-flow schematic for Atlanta HVAC and plumbing shops';

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName,
      title: fullTitle,
      description,
      url: path,
      images: [{ url: '/og-card', width: 1200, height: 630, alt: imageAlt }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['/og-card'],
    },
  };
}
