import PageShell from '@/components/PageShell';
import CheckoutPage from '@/components/CheckoutPage';

export const metadata = { title: 'Checkout' };

export default function Checkout() {
  return <PageShell title="Checkout" wide><CheckoutPage /></PageShell>;
}
