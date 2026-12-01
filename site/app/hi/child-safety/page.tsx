import type { Metadata } from 'next';

import { PolicyPage } from '@/components/PolicyPage';
import { hi } from '@/content/copy';

export const metadata: Metadata = {
  title: hi.childSafety.metaTitle,
  description: hi.childSafety.metaDescription,
  alternates: { canonical: '/hi/child-safety', languages: { en: '/child-safety' } },
};

export default function Page() {
  return <PolicyPage lang="hi" doc="childSafety" path="/child-safety" />;
}
