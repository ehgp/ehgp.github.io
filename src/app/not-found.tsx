import SectionCard from '@/components/section-card';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: '404' };

// Next's built-in 404 follows the device only, so it ignores the theme toggle.
export default function NotFound() {
  return <SectionCard title="This page could not be found." eyebrow="404" eyebrowVariant="h4">{null}</SectionCard>;
}
