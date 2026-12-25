import type { Metadata } from 'next';
import ProfileClient from '@/components/ProfileClient';

export const metadata: Metadata = {
  title: 'Profile',
  description: 'Your HomeRepairHow account and saved guides.',
  robots: { index: false, follow: false },
  alternates: { canonical: '/profile/' },
};

export default function ProfilePage() {
  return <ProfileClient />;
}
