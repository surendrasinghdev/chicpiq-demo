import PageShell from '@/components/PageShell';
import CartPage from '@/components/CartPage';

export const metadata = { title: 'Bag' };

export default function Cart() {
  return <PageShell title="Your bag" wide><CartPage /></PageShell>;
}
