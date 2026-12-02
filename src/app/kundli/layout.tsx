import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { canonicalUrl, pageAlternates } from '@/lib/utils/metadata';

const title = 'Free Kundli Calculator: Vedic Birth Chart and Navamsha';
const description = 'Calculate your Vedic birth chart from your birth date, time and place. Explore planetary positions, houses, nakshatras and your Navamsha (D9) chart.';

export const metadata: Metadata = {
  title,
  description,
  alternates: pageAlternates('/kundli'),
  openGraph: { title, description, url: canonicalUrl('/kundli') },
};

export default function KundliLayout({ children }: { children: ReactNode }) {
  return children;
}
