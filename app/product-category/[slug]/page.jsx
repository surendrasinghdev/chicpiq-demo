import { notFound } from 'next/navigation';
import Catalog from '@/components/Catalog';
import { categories, getCategory, inCategory } from '@/lib/store';

export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: getCategory(slug)?.name };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();
  return <Catalog title={cat.name} items={inCategory(slug)} current={slug} />;
}
