import SectionHead from '../SectionHead';
import { ProductGrid } from '../ProductCard';
import { categories, categoryUrl, inCategory } from '@/lib/store';

export default function CategoryRows() {
  return categories.filter((c) => c.slug !== 'neon-lights').map((c) => (
    <section key={c.slug} className="container-x py-14 md:py-20">
      <SectionHead title={c.name} url={categoryUrl(c.slug)} eyebrow="Best sellers" />
      <ProductGrid items={inCategory(c.slug).slice(0, 4)} />
    </section>
  ));
}
