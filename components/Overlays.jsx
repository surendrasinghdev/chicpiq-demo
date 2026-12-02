'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import Icon from './Icon';
import { Logo, PrimaryLinks } from './Header';
import { useCart, useUI } from './Providers';
import { asset, catName, categories, categoryUrl, money, productUrl, products } from '@/lib/store';
import { SocialLinks } from './Social';

function Overlay({ name, label, className = '', children }) {
  const { overlay, close } = useUI();
  const isOpen = overlay === name;
  return (
    <div className={`overlay ${className}${isOpen ? ' is-open' : ''}`} aria-hidden={!isOpen} role="dialog" aria-modal="true" aria-label={label} inert={isOpen ? undefined : true}>
      <div className="overlay-backdrop" onClick={close} />
      {children}
    </div>
  );
}

export function MenuOverlay() {
  const { close } = useUI();
  return (
    <Overlay name="menu" label="Menu" className="overlay-menu">
      <div className="overlay-panel menu-panel" data-lenis-prevent>
        <div className="flex h-16 items-center justify-between px-5">
          <Logo className="h-5 w-auto" />
          <button className="icon-btn -mr-2" type="button" onClick={close} aria-label="Close menu"><Icon name="close" className="size-6" /></button>
        </div>
        <div className="px-5 pb-10 pt-6">
          <PrimaryLinks className="menu-big" />
          <p className="eyebrow mb-4 mt-12">Categories</p>
          <ul className="flex flex-wrap gap-2">
            {categories.map((c) => <li key={c.slug}><Link className="chip" href={categoryUrl(c.slug)}>{c.name}</Link></li>)}
          </ul>
          <div className="mt-12 flex items-center justify-between border-t border-line pt-6 text-sm">
            <Link href="/my-account/" className="inline-flex items-center gap-2"><Icon name="user" className="size-4" />Account</Link>
            <SocialLinks />
          </div>
        </div>
      </div>
    </Overlay>
  );
}

export function SearchOverlay() {
  const { overlay, close } = useUI();
  const [q, setQ] = useState('');
  const input = useRef(null);
  useEffect(() => {
    if (overlay === 'search') setTimeout(() => input.current?.focus({ preventScroll: true }), 80);
  }, [overlay]);

  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (s.length < 2) return null;
    return products.filter((p) => `${p.name} ${p.cats.map(catName).join(' ')}`.toLowerCase().includes(s)).slice(0, 8);
  }, [q]);

  return (
    <Overlay name="search" label="Search" className="overlay-search">
      <div className="overlay-panel search-panel" data-lenis-prevent>
        <div className="container-x py-6 md:py-10">
          <form role="search" onSubmit={(e) => e.preventDefault()} className="flex items-center gap-4 border-b border-line pb-4">
            <Icon name="search" className="size-6 shrink-0 text-muted" />
            <label className="sr-only" htmlFor="cp-search-input">Search products</label>
            <input ref={input} id="cp-search-input" className="search-input" type="search" placeholder="Search tees, neon, rugs..." autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
            <button className="icon-btn shrink-0" type="button" onClick={close} aria-label="Close search"><Icon name="close" className="size-6" /></button>
          </form>

          <div className="mt-6" aria-live="polite">
            {hits && !hits.length && <p className="text-sm text-muted">Nothing found.</p>}
            {hits && hits.length > 0 && (
              <ul className="grid grid-cols-2 gap-x-3 gap-y-6 sm:grid-cols-4 lg:grid-cols-8">
                {hits.map((p) => (
                  <li key={p.id}>
                    <Link href={productUrl(p)} className="search-hit group block">
                      <span className="block aspect-[4/5] overflow-hidden rounded bg-ink-2"><img src={asset(p.image)} alt="" loading="lazy" className="size-full object-cover" /></span>
                      <span className="card-title mt-2 block">{p.name}</span>
                      <span className="price mt-1 text-xs">{p.from ? 'From ' : ''}{money(p.price)}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {!hits && (
            <div className="mt-6">
              <p className="eyebrow mb-3">Popular</p>
              <ul className="flex flex-wrap gap-2">
                {categories.map((c) => <li key={c.slug}><Link className="chip" href={categoryUrl(c.slug)}>{c.name}</Link></li>)}
              </ul>
            </div>
          )}
        </div>
      </div>
    </Overlay>
  );
}

export function CartLines({ compact = true }) {
  const { items, setQty } = useCart();
  return (
    <ul className={`flex-1 divide-y divide-line overflow-y-auto overscroll-contain ${compact ? 'px-5 md:px-7' : ''}`} data-lenis-prevent>
      {items.map((l) => (
        <li key={l.key} className="cart-line flex gap-4 py-5">
          <Link href={`/product/${l.slug}/`} className="block w-20 shrink-0 overflow-hidden bg-ink-2">
            <img src={asset(l.image)} alt="" className="aspect-[4/5] w-full object-cover" />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col">
            <div className="flex items-start justify-between gap-3">
              <Link href={`/product/${l.slug}/`} className="text-sm font-medium leading-snug">{l.name}</Link>
              <span className="shrink-0 text-sm">{money(l.price * l.qty)}</span>
            </div>
            {l.meta && <div className="mt-1 text-xs text-muted cart-meta">{l.meta}</div>}
            <div className="mt-auto flex items-center justify-between pt-3">
              <div className="qty">
                <button type="button" onClick={() => setQty(l.key, l.qty - 1)} aria-label="Decrease"><Icon name="minus" className="size-3.5" /></button>
                <span>{l.qty}</span>
                <button type="button" onClick={() => setQty(l.key, l.qty + 1)} aria-label="Increase"><Icon name="plus" className="size-3.5" /></button>
              </div>
              <button type="button" className="text-xs text-muted underline-offset-4 hover:text-paper hover:underline" onClick={() => setQty(l.key, 0)}>Remove</button>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CartDrawer() {
  const { close } = useUI();
  const { items, subtotal } = useCart();
  return (
    <Overlay name="cart" label="Your bag" className="overlay-cart">
      <aside className="overlay-panel cart-panel">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 md:h-[4.5rem] md:px-7">
          <p className="text-sm font-semibold uppercase tracking-widest">Your bag</p>
          <button className="icon-btn -mr-2" type="button" onClick={close} aria-label="Close bag"><Icon name="close" className="size-6" /></button>
        </div>
        <div className="flex min-h-0 flex-1 flex-col">
          {!items.length ? (
            <div className="grid flex-1 place-items-center p-8 text-center">
              <div>
                <Icon name="bag" className="mx-auto size-10 text-muted" />
                <p className="display mt-5 text-2xl">Your bag is empty</p>
                <p className="mt-2 text-sm text-muted">Find something you love.</p>
                <Link className="btn btn-light mt-6" href="/shop/">Start shopping</Link>
              </div>
            </div>
          ) : (
            <>
              <CartLines />
              <div className="shrink-0 border-t border-line p-5 md:p-7">
                <div className="flex items-center justify-between text-sm">
                  <span className="uppercase tracking-widest text-muted">Subtotal</span>
                  <span className="text-base font-semibold">{money(subtotal)}</span>
                </div>
                <p className="mt-1 text-xs text-muted">Shipping and taxes calculated at checkout.</p>
                <div className="mt-5 grid gap-2">
                  <Link className="btn btn-red w-full" href="/checkout/">Checkout<Icon name="arrow" className="size-4" /></Link>
                  <Link className="btn btn-ghost w-full" href="/cart/">View bag</Link>
                </div>
              </div>
            </>
          )}
        </div>
      </aside>
    </Overlay>
  );
}
