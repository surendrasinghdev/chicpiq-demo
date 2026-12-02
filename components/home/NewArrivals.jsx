import SectionHead from '../SectionHead';
import { ProductGrid } from '../ProductCard';
import { products } from '@/lib/store';

export default function NewArrivals() {
  // The catalogue is newest first already.
  return (
    <section className="container-x pb-20 md:pb-32">
      <SectionHead title="Fresh drops" url="/shop/" eyebrow="New arrivals" />
      <ProductGrid items={products.slice(0, 8)} />
    </section>
  );
}
