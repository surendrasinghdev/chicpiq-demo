import { notFound } from 'next/navigation';
import ProductView from '@/components/ProductView';
import SectionHead from '@/components/SectionHead';
import { ProductGrid } from '@/components/ProductCard';
import { categoryUrl, getProduct, inCategory, products } from '@/lib/store';

export const dynamicParams = false;
export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: getProduct(slug)?.name };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const related = inCategory(p.cats[0]).filter((x) => x.id !== p.id).slice(0, 4);
  return (
    <>
      <ProductView p={p} />
      {related.length > 0 && (
        <section className="container-x pb-10 pt-24 md:pt-36">
          <SectionHead title="Pair it with" url={categoryUrl(p.cats[0])} eyebrow="You may also like" />
          <ProductGrid items={related} />
        </section>
      )}
    </>
  );
}
