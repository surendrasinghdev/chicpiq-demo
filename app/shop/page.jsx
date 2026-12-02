import Catalog from '@/components/Catalog';
import { products } from '@/lib/store';

export const metadata = { title: 'Shop' };

export default function Shop() {
  return <Catalog title="Shop" items={products} />;
}
