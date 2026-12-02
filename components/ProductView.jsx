'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { lineFor, Price } from './ProductCard';
import { useCart, useUI } from './Providers';
import { SHIPPING_TEXT, asset, catName, categoryUrl, waUrl } from '@/lib/store';

export default function ProductView({ p }) {
  const router = useRouter();
  const { add } = useCart();
  const { open, close, overlay, toast } = useUI();
  const [pick, setPick] = useState(() => Object.fromEntries(p.attrs.filter((a) => a.options.length === 1).map((a) => [a.name, a.options[0].slug])));
  const [qty, setQty] = useState(1);
  const [busy, setBusy] = useState('');
  const [stickyOn, setStickyOn] = useState(false);
  const form = useRef(null);
  const isVariable = p.type === 'variable' && p.attrs.length > 0;
  const isTee = p.cats.includes('t-shirts');

  // Which options are still possible given the other picks.
  const available = (name, slug) => {
    if (!p.variations.length) return true;
    return p.variations.some((v) => v.attrs[name] === slug && Object.entries(pick).every(([k, val]) => k === name || !val || v.attrs[k] === val));
  };
  const variation = isVariable && p.variations.length
    ? p.variations.find((v) => p.attrs.every((a) => v.attrs[a.name] === pick[a.name]))
    : null;
  const ready = !isVariable || (p.variations.length ? !!variation : p.attrs.every((a) => pick[a.name]));

  const choose = (name, slug) => {
    setPick((cur) => {
      const next = { ...cur, [name]: cur[name] === slug ? '' : slug };
      // Clear picks that no longer combine.
      if (next[name] && p.variations.length && !p.variations.some((v) => Object.entries(next).every(([k, val]) => !val || v.attrs[k] === val))) {
        return { [name]: slug };
      }
      return next;
    });
  };

  const submit = (buyNow) => {
    if (!ready) { toast('Please choose your options first.', true); return; }
    setBusy(buyNow ? 'buy' : 'add');
    const v = variation || (isVariable ? { id: Object.values(pick).join('-'), attrs: pick } : null);
    setTimeout(() => {
      add({ ...lineFor(p, v), qty });
      setBusy('');
      if (buyNow) router.push('/checkout/');
      else open('cart');
    }, 350);
  };

  useEffect(() => {
    const el = form.current;
    if (!el || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver(([e]) => setStickyOn(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const attrLabel = (a) => a.options.map((o) => o.name).join(', ');

  return (
    <div className={`pdp product product-type-${p.type}`}>
      <div className="container-x pt-28 md:pt-36">
        <div className="grid gap-8 md:grid-cols-12 md:gap-10 lg:gap-16">
          <div className="md:col-span-7">
            <div className="images pdp-gallery is-single">
              <figure className="pdp-shot">
                <img src={asset(p.image)} alt={p.name} fetchPriority="high" />
              </figure>
            </div>
          </div>

          <div className="md:col-span-5">
            <div className="summary entry-summary pdp-summary">
              <Link className="eyebrow mb-3 inline-block hover:text-paper" href={categoryUrl(p.cats[0])}>{catName(p.cats[0])}</Link>
              <h1 className="product_title entry-title">{p.name}</h1>
              <Price p={p} className="mt-4 mb-5 text-xl" />
              {p.short && <div className="woocommerce-product-details__short-description" dangerouslySetInnerHTML={{ __html: p.short }} />}
              {!p.inStock && <p className="stock out-of-stock">Out of stock</p>}

              <form ref={form} className={`cart${isVariable ? ' variations_form' : ''}`} onSubmit={(e) => { e.preventDefault(); submit(false); }}>
                {isVariable && (
                  <table className="variations" role="presentation">
                    <tbody>
                      {p.attrs.map((a) => (
                        <tr key={a.name}>
                          <th className="label">{a.name}{pick[a.name] ? `: ${a.options.find((o) => o.slug === pick[a.name])?.name || ''}` : ''}</th>
                          <td className="value">
                            <div className="cp-swatches" role="radiogroup" aria-label={a.name}>
                              {a.options.map((o) => (
                                <button
                                  key={o.slug}
                                  type="button"
                                  role="radio"
                                  aria-checked={pick[a.name] === o.slug}
                                  className={`swatch${available(a.name, o.slug) ? '' : ' is-disabled'}`}
                                  onClick={() => choose(a.name, o.slug)}
                                >
                                  {o.name}
                                </button>
                              ))}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}

                {p.inStock && (
                  <div className={isVariable ? 'single_variation_wrap' : ''}>
                    <div className={isVariable ? 'woocommerce-variation-add-to-cart' : 'flex flex-wrap gap-2'}>
                      <div className="quantity">
                        <button type="button" className="qty-step" aria-label="Decrease quantity" onClick={() => setQty((n) => Math.max(1, n - 1))}><Icon name="minus" className="size-3.5" /></button>
                        <input type="number" className="input-text qty text" value={qty} min="1" aria-label="Quantity" onChange={(e) => setQty(Math.max(1, parseInt(e.target.value, 10) || 1))} />
                        <button type="button" className="qty-step" aria-label="Increase quantity" onClick={() => setQty((n) => n + 1)}><Icon name="plus" className="size-3.5" /></button>
                      </div>
                      <button type="submit" className={`single_add_to_cart_button button alt${ready ? '' : ' disabled'}${busy === 'add' ? ' is-loading' : ''}`}>Add to bag</button>
                      <button type="button" className={`btn btn-red js-buy-now w-full${busy === 'buy' ? ' is-loading' : ''}`} onClick={() => submit(true)}>Buy it now</button>
                    </div>
                  </div>
                )}
              </form>

              {isTee && (
                <button type="button" className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-muted underline-offset-4 hover:text-paper hover:underline" onClick={() => open('sizechart')}>
                  <Icon name="ruler" className="size-4" />Size chart
                </button>
              )}

              <div className="accordion mt-8 border-t border-line">
                {p.desc && (
                  <details className="acc" open>
                    <summary>Description<span className="acc-icon" /></summary>
                    <div className="acc-body prose-cp prose-sm" dangerouslySetInnerHTML={{ __html: p.desc }} />
                  </details>
                )}
                {p.attrs.length > 0 && (
                  <details className="acc">
                    <summary>Details<span className="acc-icon" /></summary>
                    <div className="acc-body">
                      <table className="woocommerce-product-attributes shop_attributes">
                        <tbody>
                          {p.attrs.map((a) => (
                            <tr key={a.name} className="woocommerce-product-attributes-item">
                              <th>{a.name}</th>
                              <td><p>{attrLabel(a)}</p></td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </details>
                )}
                <details className="acc">
                  <summary>Shipping &amp; returns<span className="acc-icon" /></summary>
                  <div className="acc-body text-sm leading-relaxed text-muted">
                    <p>{SHIPPING_TEXT}</p>
                    <p className="mt-3"><Link className="link-underline text-paper" href="/return-and-refund-policy/">Return &amp; refund policy</Link></p>
                  </div>
                </details>
                <details className="acc" id="reviews-acc">
                  <summary>Reviews (0)<span className="acc-icon" /></summary>
                  <div className="acc-body" id="reviews">
                    <p className="woocommerce-noreviews">There are no reviews yet.</p>
                  </div>
                </details>
              </div>

              <a className="mt-6 flex items-center gap-3 rounded-sm border border-line p-4 text-sm transition hover:border-paper/40" href={waUrl(`Hi! I have a question about ${p.name}`)} target="_blank" rel="noopener">
                <Icon name="whatsapp" className="size-5 text-red" />
                <span>Questions or want it customised? Chat with us on WhatsApp.</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {p.inStock && (
        <div className={`sticky-buy md:hidden${stickyOn ? ' is-visible' : ''}`}>
          <div className="min-w-0">
            <p className="truncate text-xs text-muted">{p.name}</p>
            <Price p={p} className="text-sm" />
          </div>
          <button
            type="button"
            className="btn btn-red shrink-0"
            onClick={() => {
              if (!ready) {
                window.lenis ? window.lenis.scrollTo(form.current, { offset: -140 }) : form.current?.scrollIntoView({ behavior: 'smooth' });
                toast('Please choose your options first.');
                return;
              }
              submit(false);
            }}
          >
            Add to bag
          </button>
        </div>
      )}

      {isTee && (
        <div className={`overlay overlay-cart${overlay === 'sizechart' ? ' is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Size chart" aria-hidden={overlay !== 'sizechart'} inert={overlay === 'sizechart' ? undefined : true}>
          <div className="overlay-backdrop" onClick={close} />
          <aside className="overlay-panel cart-panel">
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 md:px-7">
              <p className="text-sm font-semibold uppercase tracking-widest">Size chart</p>
              <button className="icon-btn -mr-2" type="button" onClick={close} aria-label="Close"><Icon name="close" className="size-6" /></button>
            </div>
            <div className="prose-cp prose-sm flex-1 overflow-y-auto p-5 md:p-7" data-lenis-prevent>
              <p>Oversized fit, available in {p.attrs.find((a) => a.name === 'Size')?.options.map((o) => o.name).join(', ') || 'multiple sizes'}.</p>
              <p>Exact chest and length measurements for each size are added from the store admin. Need help picking a size? Message us on WhatsApp and we will help you choose.</p>
              <p><a href={waUrl(`Hi! Which size should I pick for ${p.name}?`)} target="_blank" rel="noopener">Ask about sizing on WhatsApp</a></p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
