import { notFound } from 'next/navigation';
import PageShell from '@/components/PageShell';
import { pages } from '@/lib/store';

const INFO = {
  'about-us': 'About us',
  'return-and-refund-policy': 'Return & refund policy',
  'privacy-policy': 'Privacy policy',
  'terms-and-conditions': 'Terms & conditions',
};

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(INFO).map((page) => ({ page }));
}
export async function generateMetadata({ params }) {
  const { page } = await params;
  return { title: INFO[page] };
}

export default async function InfoPage({ params }) {
  const { page } = await params;
  if (!INFO[page]) notFound();
  // The first heading repeats the page title on the source pages.
  const html = (pages[page] || '').replace(/^\s*(<h2>[^<]*<\/h2>\s*)+(?=<h2>Welcome)/, '').replace(/^\s*<h2>(About us|Privacy Policy for ChicPiq|Terms &amp; Conditions|Terms & Conditions)<\/h2>/, '');
  return (
    <PageShell title={INFO[page]}>
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </PageShell>
  );
}
