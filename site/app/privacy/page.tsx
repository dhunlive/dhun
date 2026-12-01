import type { Metadata } from 'next';

import { PolicyPage } from '@/components/PolicyPage';
import { en } from '@/content/copy';

export const metadata: Metadata = {
  title: en.privacy.metaTitle,
  description: en.privacy.metaDescription,
  alternates: { canonical: '/privacy', languages: { hi: '/hi/privacy' } },
};

export default function Page() {
  return <PolicyPage lang="en" doc="privacy" path="/privacy" />;
}
