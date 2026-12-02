'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useCart, useUI } from './Providers';
import { asset, money } from '@/lib/store';

const F = ({ label, name, type = 'text', half, req = true, ...rest }) => (
  <p className={`form-row ${half ? '' : 'sm:col-span-2'}`}>
    <label htmlFor={name}>{label} {req && <abbr className="required" title="required">*</abbr>}</label>
    <input id={name} name={name} type={type} required={req} {...rest} />
  </p>
);

export default function CheckoutPage() {
  const { items, subtotal } = useCart();
  const { toast } = useUI();
  const [pay, setPay] = useState('online');

  if (!items.length) {
    return (
      <div className="py-16 text-center">
        <p className="display text-2xl">Your bag is empty</p>
        <p className="mt-2 text-sm text-muted">Add something before checking out.</p>
        <Link className="btn btn-light mt-6" href="/shop/">Back to shop</Link>
      </div>
    );
  }

  return (
    <div className="woocommerce-checkout">
      <form className="checkout" noValidate onSubmit={(e) => { e.preventDefault(); toast('This is a design demo. No order was placed and no payment was taken.'); }}>
        <div id="customer_details">
          <div className="woocommerce-billing-fields">
            <h3>Billing &amp; shipping</h3>
            <div className="grid gap-x-4 sm:grid-cols-2">
              <F label="First name" name="first_name" half autoComplete="given-name" />
              <F label="Last name" name="last_name" half autoComplete="family-name" />
              <F label="Phone" name="phone" type="tel" half autoComplete="tel" />
              <F label="Email address" name="email" type="email" half autoComplete="email" />
              <F label="Street address" name="address" autoComplete="street-address" placeholder="House number and street name" />
              <F label="Town / City" name="city" half autoComplete="address-level2" />
              <F label="PIN code" name="pin" half autoComplete="postal-code" inputMode="numeric" />
              <F label="State" name="state" half autoComplete="address-level1" />
              <p className="form-row">
                <label htmlFor="country">Country</label>
                <input id="country" name="country" type="text" value="India" readOnly />
              </p>
            </div>
          </div>
        </div>

        <h3 id="order_review_heading">Your order</h3>
        <div id="order_review" className="woocommerce-checkout-review-order">
          <ul className="divide-y divide-line">
            {items.map((l) => (
              <li key={l.key} className="flex items-center gap-3 py-3 text-sm">
                <img src={asset(l.image)} alt="" className="aspect-[4/5] w-12 rounded object-cover" />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium">{l.name} <span className="text-muted">x {l.qty}</span></p>
                  {l.meta && <p className="truncate text-xs text-muted">{l.meta}</p>}
                </div>
                <span>{money(l.price * l.qty)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-2 flex justify-between border-t border-line pt-3 text-sm"><span className="text-muted">Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="flex justify-between py-2 text-sm"><span className="text-muted">Shipping</span><span className="text-muted">Shown after address</span></div>
          <div className="flex justify-between border-t border-line pt-3 text-lg font-semibold"><span>Total</span><span>{money(subtotal)}</span></div>

          <ul className="wc_payment_methods">
            {[['online', 'Pay online', 'UPI, cards and net banking through a secure payment gateway.'], ['cod', 'Cash on delivery', 'Pay with cash when your order arrives.']].map(([v, l, d]) => (
              <li key={v} className="wc_payment_method">
                <label><input type="radio" name="payment" value={v} checked={pay === v} onChange={() => setPay(v)} /> {l}</label>
                {pay === v && <div className="payment_box">{d}</div>}
              </li>
            ))}
          </ul>
          <button type="submit" id="place_order" className="button alt">Place order</button>
          <p className="mt-3 text-center text-xs text-muted">Demo checkout: nothing is charged.</p>
        </div>
      </form>
    </div>
  );
}
