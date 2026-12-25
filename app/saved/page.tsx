import type { Metadata } from 'next';
import SavedGuides from '@/components/SavedGuides';

export const metadata: Metadata = {
  title: 'Saved Guides',
  description: 'Guides you saved to read later on HomeRepairHow.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/saved/' },
};

export default function SavedPage() {
  return <SavedGuides />;
}
