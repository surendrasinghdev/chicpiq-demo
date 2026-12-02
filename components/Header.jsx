'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Icon from './Icon';
import { useCart, useUI } from './Providers';
import { ANNOUNCEMENTS, asset, categories, categoryUrl } from '@/lib/store';

export function Logo({ className = 'h-6 w-auto' }) {
  return <img src={asset('/img/logo-light.png')} alt="ChicPiq" className={className} width="674" height="150" decoding="async" />;
}

export function PrimaryLinks({ className }) {
  return (
    <ul className={className}>
      <li><Link href="/shop/">Shop</Link></li>
      {categories.slice(0, 3).map((c) => (
        <li key={c.slug}><Link href={categoryUrl(c.slug)}>{c.name}</Link></li>
      ))}
    </ul>
  );
}

function CartCount() {
  const { count, bump } = useCart();
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !bump) return;
    el.classList.remove('bump');
    void el.offsetWidth; // restart the animation
    el.classList.add('bump');
  }, [bump]);
  return <span ref={ref} className={`cart-count js-cart-count${count ? '' : ' is-empty'}`}>{count}</span>;
}

export default function Header() {
  const { open, overlay } = useUI();
  const pathname = usePathname();
  const onCartPage = pathname.startsWith('/cart') || pathname.startsWith('/checkout');
  const items = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <header className="site-header" data-header>
      <div className="announce" role="region" aria-label="Announcements">
        <div className="marquee" style={{ '--speed': '40s' }}>
          {[0, 1].map((i) => (
            <ul className="marquee-track" key={i} aria-hidden={i ? 'true' : undefined}>
              {items.map((msg, n) => <li key={n}><span className="dot" />{msg}</li>)}
            </ul>
          ))}
        </div>
      </div>

      <div className="nav-bar">
        <div className="container-x grid h-16 grid-cols-[1fr_auto_1fr] items-center md:h-[4.5rem]">
          <nav className="flex items-center" aria-label="Primary">
            <button className="icon-btn -ml-2 lg:hidden" type="button" onClick={() => open('menu')} aria-label="Open menu" aria-expanded={overlay === 'menu'}>
              <Icon name="menu" className="size-6" />
            </button>
            <PrimaryLinks className="nav-links hidden lg:flex" />
          </nav>

          <Link href="/" className="block" aria-label="ChicPiq">
            <Logo className="h-5 w-auto md:h-6" />
          </Link>

          <div className="flex items-center justify-end gap-1">
            <button className="icon-btn" type="button" onClick={() => open('search')} aria-label="Search" aria-expanded={overlay === 'search'}>
              <Icon name="search" />
            </button>
            <Link className="icon-btn hidden sm:grid" href="/my-account/" aria-label="Account">
              <Icon name="user" />
            </Link>
            <Link
              className="icon-btn relative -mr-2"
              href="/cart/"
              aria-label="Bag"
              onClick={(e) => { if (!onCartPage) { e.preventDefault(); open('cart'); } }}
            >
              <Icon name="bag" />
              <CartCount />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
