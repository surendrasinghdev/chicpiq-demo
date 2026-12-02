import DemoForm from '@/components/DemoForm';
import PageShell from '@/components/PageShell';

export const metadata = { title: 'Track your order' };

export default function Tracking() {
  return (
    <PageShell title="Track your order" wide>
      <DemoForm className="max-w-xl" message="Demo only: order tracking connects to the live store.">
        <p className="mb-6 text-muted">To track your order please enter your Order ID and the billing email you used at checkout.</p>
        <p className="form-row"><label htmlFor="orderid">Order ID</label><input id="orderid" type="text" placeholder="Found in your order confirmation email" required /></p>
        <p className="form-row"><label htmlFor="order_email">Billing email</label><input id="order_email" type="email" placeholder="Email you used during checkout" required /></p>
        <button type="submit" className="button">Track</button>
      </DemoForm>
    </PageShell>
  );
}
