'use client';

import Link from 'next/link';
import Icon from './Icon';
import { useCart } from './Providers';
import { asset, money } from '@/lib/store';

export default function CartPage() {
  const { items, subtotal, setQty } = useCart();
  if (!items.length) {
    return (
      <div className="py-16 text-center">
        <Icon name="bag" className="mx-auto size-10 text-muted" />
        <p className="display mt-5 text-2xl">Your bag is empty</p>
        <p className="mt-2 text-sm text-muted">Find something you love.</p>
        <Link className="btn btn-light mt-6" href="/shop/">Start shopping</Link>
      </div>
    );
  }
  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-start">
      <table className="shop_table cart">
        <thead>
          <tr><th className="hidden sm:table-cell" /><th>Product</th><th>Quantity</th><th className="text-right">Total</th></tr>
        </thead>
        <tbody>
          {items.map((l) => (
            <tr key={l.key}>
              <td className="hidden sm:table-cell"><Link href={`/product/${l.slug}/`}><img src={asset(l.image)} alt="" className="aspect-[4/5] object-cover" /></Link></td>
              <td>
                <Link href={`/product/${l.slug}/`} className="font-medium">{l.name}</Link>
                {l.meta && <p className="mt-1 text-xs text-muted">{l.meta}</p>}
                <p className="mt-1 text-xs text-muted">{money(l.price)}</p>
                <button type="button" className="mt-2 text-xs text-muted underline-offset-4 hover:text-paper hover:underline" onClick={() => setQty(l.key, 0)}>Remove</button>
              </td>
              <td>
                <div className="qty">
                  <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Decrease"><Icon name="minus" className="size-3.5" /></button>
                  <span>{l.qty}</span>
                  <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label="Increase"><Icon name="plus" className="size-3.5" /></button>
                </div>
              </td>
              <td className="text-right">{money(l.price * l.qty)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="cart_totals">
        <h2>Bag totals</h2>
        <div className="flex justify-between border-b border-line py-3 text-sm"><span className="text-muted">Subtotal</span><span>{money(subtotal)}</span></div>
        <div className="flex justify-between border-b border-line py-3 text-sm"><span className="text-muted">Shipping</span><span className="text-muted">Calculated at checkout</span></div>
        <div className="flex justify-between py-4 text-base font-semibold"><span>Total</span><span>{money(subtotal)}</span></div>
        <Link className="btn btn-red w-full" href="/checkout/">Proceed to checkout<Icon name="arrow" className="size-4" /></Link>
        <Link className="btn btn-ghost mt-2 w-full" href="/shop/">Continue shopping</Link>
      </div>
    </div>
  );
}
