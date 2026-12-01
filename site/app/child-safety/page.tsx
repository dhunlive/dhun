import type { Metadata } from 'next';

import { PolicyPage } from '@/components/PolicyPage';
import { en } from '@/content/copy';

export const metadata: Metadata = {
  title: en.childSafety.metaTitle,
  description: en.childSafety.metaDescription,
  alternates: { canonical: '/child-safety', languages: { hi: '/hi/child-safety' } },
};

export default function Page() {
  return <PolicyPage lang="en" doc="childSafety" path="/child-safety" />;
}
