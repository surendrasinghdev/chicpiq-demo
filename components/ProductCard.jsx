'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { useCart, useUI } from './Providers';
import { asset, catName, money, productUrl, quickOptions, salePercent, variationMeta } from '@/lib/store';

export function Price({ p, className = '' }) {
  return (
    <div className={`price ${className}`}>
      {p.from ? (
        <span>From {money(p.price)}</span>
      ) : p.regular ? (
        <>
          <del aria-hidden="true"><span className="amount">{money(p.regular)}</span></del>
          <ins><span className="amount">{money(p.price)}</span></ins>
        </>
      ) : (
        <span>{money(p.price)}</span>
      )}
    </div>
  );
}

/** Build a cart line for a product (+ optional variation). */
export function lineFor(p, variation) {
  return {
    key: variation ? `${p.id}-${variation.id}` : String(p.id),
    id: p.id,
    slug: p.slug,
    name: p.name,
    image: p.image,
    price: p.price,
    meta: variation ? variationMeta(p, variation.attrs) : '',
  };
}

export default function ProductCard({ p, eager = false }) {
  const { add } = useCart();
  const { open } = useUI();
  const [quick, setQuick] = useState(false);
  const [state, setState] = useState('');
  const ref = useRef(null);
  const opts = quickOptions(p);
  const pct = salePercent(p);

  useEffect(() => {
    if (!quick) return undefined;
    const off = (e) => { if (!ref.current?.contains(e.target)) setQuick(false); };
    document.addEventListener('click', off);
    return () => document.removeEventListener('click', off);
  }, [quick]);

  const doAdd = (variation) => {
    setState('is-loading');
    setTimeout(() => {
      add(lineFor(p, variation));
      setState('is-done');
      setQuick(false);
      open('cart');
      setTimeout(() => setState(''), 1600);
    }, 350);
  };

  const simple = p.type === 'simple' || opts.mode === 'single';

  return (
    <article ref={ref} className={`card group${quick ? ' is-quick-open' : ''}`}>
      <div className="card-media">
        <Link href={productUrl(p)} className="block h-full" tabIndex={-1} aria-hidden="true">
          {p.image && <img className="card-img" src={asset(p.image)} alt={p.name} loading={eager ? 'eager' : 'lazy'} decoding="async" />}
        </Link>

        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-wrap gap-1.5 md:left-3 md:top-3">
          {!p.inStock ? <span className="badge">Sold out</span> : pct ? <span className="badge badge-red">-{pct}%</span> : null}
        </div>

        {p.inStock && simple && (
          <button type="button" className={`quick-btn ${state}`} onClick={() => doAdd(opts.mode === 'single' ? opts.variation : null)} aria-label={`Add ${p.name} to bag`}>
            <Icon name="plus" className="size-4 quick-icon" />
          </button>
        )}
        {p.inStock && opts.mode === 'sheet' && (
          <>
            <button type="button" className={`quick-btn ${state}`} onClick={() => setQuick((v) => !v)} aria-expanded={quick} aria-label={`Choose options for ${p.name}`}>
              <Icon name="plus" className="size-4 quick-icon" />
            </button>
            <div className="quick-sheet">
              <p className="mb-2 text-[0.65rem] uppercase tracking-widest text-muted">Quick add</p>
              <div className="flex flex-wrap gap-1.5">
                {opts.options.map((o) => (
                  <button key={o.variation.id} type="button" className="swatch swatch-sm" onClick={() => doAdd(o.variation)}>{o.label}</button>
                ))}
              </div>
            </div>
          </>
        )}
        {p.inStock && opts.mode === 'link' && p.type === 'variable' && (
          <Link href={productUrl(p)} className="quick-btn" aria-label={`Choose options for ${p.name}`}>
            <Icon name="arrow" className="size-4 quick-icon" />
          </Link>
        )}
      </div>

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="card-title"><Link href={productUrl(p)}>{p.name}</Link></h3>
          <p className="mt-0.5 truncate text-[0.7rem] uppercase tracking-wider text-muted">{catName(p.cats[0])}</p>
        </div>
      </div>
      <Price p={p} className="mt-1.5 text-sm" />
    </article>
  );
}

export function ProductGrid({ items, eagerFirst = 0 }) {
  return (
    <ul className="product-grid" data-reveal-stagger>
      {items.map((p, i) => <li key={p.id}><ProductCard p={p} eager={i < eagerFirst} /></li>)}
    </ul>
  );
}
