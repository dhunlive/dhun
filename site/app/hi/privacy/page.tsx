import type { Metadata } from 'next';

import { PolicyPage } from '@/components/PolicyPage';
import { hi } from '@/content/copy';

export const metadata: Metadata = {
  title: hi.privacy.metaTitle,
  description: hi.privacy.metaDescription,
  alternates: { canonical: '/hi/privacy', languages: { en: '/privacy' } },
};

export default function Page() {
  return <PolicyPage lang="hi" doc="privacy" path="/privacy" />;
}
