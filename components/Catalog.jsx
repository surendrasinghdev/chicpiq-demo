'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
import ProductCard from './ProductCard';
import { categories, categoryUrl } from '@/lib/store';

const PER_PAGE = 16;
const SORTS = [
  ['menu_order', 'Default sorting'],
  ['date', 'Sort by latest'],
  ['price', 'Sort by price: low to high'],
  ['price-desc', 'Sort by price: high to low'],
];

export default function Catalog({ title, items, current = '' }) {
  const [sort, setSort] = useState('menu_order');
  const [shown, setShown] = useState(PER_PAGE);
  const grid = useRef(null);
  const first = useRef(true);
  // After sorting or loading more, show the new cards straight away.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    grid.current?.querySelectorAll(':scope > li').forEach((li) => li.classList.add('is-in'));
  }, [sort, shown]);
  const sorted = useMemo(() => {
    const list = [...items];
    if (sort === 'price') list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'date') list.sort((a, b) => b.id - a.id);
    return list;
  }, [items, sort]);

  return (
    <section className="container-x pb-24 pt-32 md:pt-40">
      <header className="mb-8 md:mb-12" data-reveal>
        <p className="eyebrow mb-3">Shop</p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="display text-5xl md:text-8xl">{title}</h1>
          <p className="pb-2 text-sm text-muted">{items.length} products</p>
        </div>
      </header>

      <div className="sticky-toolbar" data-reveal>
        <ul className="no-scrollbar -ml-5 flex gap-2 overflow-x-auto pl-5 pr-2 md:ml-0 md:flex-wrap md:pl-0 md:pr-0">
          <li><Link className={`chip${current ? '' : ' is-active'}`} href="/shop/">All</Link></li>
          {categories.map((c) => (
            <li key={c.slug}><Link className={`chip${current === c.slug ? ' is-active' : ''}`} href={categoryUrl(c.slug)}>{c.name}</Link></li>
          ))}
        </ul>
        <div className="shrink-0">
          <form className="woocommerce-ordering" onSubmit={(e) => e.preventDefault()}>
            <select className="orderby bg-ink" aria-label="Shop order" value={sort} onChange={(e) => { setSort(e.target.value); setShown(PER_PAGE); }}>
              {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
          </form>
        </div>
      </div>

      <ul ref={grid} className="product-grid" data-reveal-stagger>
        {sorted.slice(0, shown).map((p, i) => <li key={p.id}><ProductCard p={p} eager={i < 4} /></li>)}
      </ul>

      {shown < sorted.length && (
        <div className="mt-14 text-center">
          <button type="button" className="btn btn-ghost" onClick={() => setShown((n) => n + PER_PAGE)}>Load more</button>
        </div>
      )}
    </section>
  );
}
