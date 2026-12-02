'use client';

/**
 * Port of the theme's app.js motion layer: Lenis smooth scroll, one rAF loop
 * (header hide/show, hero --p, media band --o/--t, word fill, velocity marquee),
 * scroll reveals, drag rails and the cursor-following eye. Re-scans the page on
 * every route change.
 */
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { useUI } from './Providers';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export default function Motion() {
  const pathname = usePathname();
  const { overlay } = useUI();
  const st = useRef({ lenis: null, overlayOpen: false, els: null, lastY: -1, dir: 1, io: null, reduce: false });

  // Boot once.
  useEffect(() => {
    const s = st.current;
    const root = document.documentElement;
    window.__cpReady = true;
    s.reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (!s.reduce) {
      s.lenis = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false });
      window.lenis = s.lenis;
    }
    const scrollY = () => (s.lenis ? s.lenis.scroll : window.scrollY);

    s.io = 'IntersectionObserver' in window
      ? new IntersectionObserver((entries) => {
        let n = 0;
        entries.filter((e) => e.isIntersecting).forEach((e) => {
          e.target.style.transitionDelay = `${Math.min(n++, 6) * 80}ms`;
          e.target.classList.add('is-in');
          s.io.unobserve(e.target);
          setTimeout(() => { e.target.style.transitionDelay = ''; }, 1600);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 })
      : null;

    let raf = 0;
    const frame = (time) => {
      if (s.lenis) s.lenis.raf(time);
      const e = s.els;
      const y = scrollY();
      const vh = window.innerHeight;
      const delta = s.lastY < 0 ? 0 : y - s.lastY;
      if (delta > 0.5) s.dir = 1; else if (delta < -0.5) s.dir = -1;
      if (e && (delta !== 0 || s.lastY < 0)) {
        // Header
        if (e.header) {
          const navH = e.navBar ? e.navBar.offsetHeight : 64;
          e.header.classList.toggle('is-top', y < 10);
          e.header.classList.toggle('is-scrolled', y > 40);
          let hidden = e.header.classList.contains('is-hidden');
          if (!s.overlayOpen) {
            if (delta > 4 && y > 320) hidden = true;
            else if (delta < -4 || y < 320) hidden = false;
          }
          e.header.classList.toggle('is-hidden', hidden);
          root.style.setProperty('--hdr-visible', hidden ? '0px' : `${navH}px`);
        }
        // Hero
        if (e.hero) {
          const r = e.hero.getBoundingClientRect();
          e.hero.style.setProperty('--p', clamp(-r.top / Math.max(1, r.height - vh)).toFixed(4));
        }
        // Media bands
        e.bands.forEach((b) => {
          const r = b.el.getBoundingClientRect();
          const near = r.bottom > -vh * 0.5 && r.top < vh * 1.5;
          if (b.video) {
            const want = near && !s.reduce;
            if (want && !b.playing) { b.video.play().catch(() => {}); b.playing = true; } else if (!want && b.playing) { b.video.pause(); b.playing = false; }
          }
          if (!near || s.reduce) return;
          b.el.style.setProperty('--o', clamp((vh - r.top) / vh).toFixed(4));
          b.el.style.setProperty('--t', clamp((-r.top + vh * 0.15) / Math.max(1, r.height - vh)).toFixed(4));
        });
        // Word fill
        e.fills.forEach((f) => {
          const r = f.el.getBoundingClientRect();
          if (r.bottom < -200 || r.top > vh + 200) return;
          const lit = Math.round(clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3)) * f.words.length);
          if (lit === f.lit) return;
          f.words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
          f.lit = lit;
        });
      }
      // Marquees
      if (e) {
        const velocity = s.lenis ? s.lenis.velocity : delta;
        const speed = s.reduce ? 0 : 0.6 + Math.min(Math.abs(velocity) * 0.35, 18);
        e.marquees.forEach((m) => {
          if (!m.w || !m.track) return;
          m.x -= speed * s.dir;
          if (m.x <= -m.w) m.x += m.w;
          if (m.x > 0) m.x -= m.w;
          m.track.style.transform = `translate3d(${m.x.toFixed(2)}px,0,0)`;
        });
      }
      s.lastY = y;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    const measure = () => { s.els?.marquees.forEach((m) => { m.w = m.track ? m.track.scrollWidth / 4 : 0; }); };
    s.measure = measure;
    const onResize = () => { measure(); s.lastY = -1; };
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('load', () => { measure(); s.lenis?.resize(); });

    // Eye follows the cursor.
    let eyeRaf = 0;
    const onMove = (ev) => {
      if (!finePointer || s.reduce || eyeRaf) return;
      eyeRaf = requestAnimationFrame(() => {
        eyeRaf = 0;
        root.style.setProperty('--ex', ((ev.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        root.style.setProperty('--ey', ((ev.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    // Drag-to-scroll rails (mouse), delegated so it works on every page.
    let drag = null;
    const onDown = (ev) => {
      const rail = ev.target.closest?.('[data-rail]');
      if (!finePointer || !rail || ev.pointerType !== 'mouse' || ev.target.closest('button')) return;
      drag = { rail, startX: ev.clientX, startLeft: rail.scrollLeft, moved: false };
    };
    const onDragMove = (ev) => {
      if (!drag) return;
      const dx = ev.clientX - drag.startX;
      if (Math.abs(dx) > 5) { drag.moved = true; drag.rail.classList.add('is-dragging'); }
      drag.rail.scrollLeft = drag.startLeft - dx;
    };
    const onUp = () => {
      if (!drag) return;
      const d = drag;
      setTimeout(() => d.rail.classList.remove('is-dragging'), 0);
      if (d.moved) {
        const block = (e2) => { e2.preventDefault(); e2.stopPropagation(); };
        d.rail.addEventListener('click', block, { capture: true, once: true });
        setTimeout(() => d.rail.removeEventListener('click', block, { capture: true }), 50);
      }
      drag = null;
    };
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onDragMove);
    window.addEventListener('pointerup', onUp);

    const loaded = () => requestAnimationFrame(() => root.classList.add('is-loaded'));
    if (document.fonts?.ready) Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]).then(loaded);
    else loaded();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onDragMove);
      window.removeEventListener('pointerup', onUp);
      s.io?.disconnect();
      s.lenis?.destroy();
    };
  }, []);

  // Re-scan on every route.
  useEffect(() => {
    const s = st.current;
    const header = $('[data-header]');
    if (s.lenis) s.lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo(0, 0);
    s.els = {
      header,
      navBar: header ? $('.nav-bar', header) : null,
      hero: $('[data-hero]'),
      bands: $$('[data-band]').map((el) => ({ el, video: $('[data-band-video]', el), playing: false })),
      fills: $$('[data-word-fill]').map((el) => ({ el, words: $$('span', el), lit: -1 })),
      marquees: $$('[data-scroll-marquee]').map((el) => ({ el, track: $('[data-track]', el), x: 0, w: 0 })),
    };
    s.lastY = -1;
    s.measure?.();
    const els = $$('[data-reveal], [data-reveal-stagger] > *');
    if (!s.io || s.reduce) els.forEach((el) => el.classList.add('is-in'));
    else els.forEach((el) => { if (!el.classList.contains('is-in')) s.io.observe(el); });
    // Content that renders a beat later (client components) gets picked up too.
    const t = setTimeout(() => {
      $$('[data-reveal], [data-reveal-stagger] > *').forEach((el) => { if (!el.classList.contains('is-in')) { if (s.io && !s.reduce) s.io.observe(el); else el.classList.add('is-in'); } });
      s.measure?.();
      s.lenis?.resize();
    }, 300);
    document.body.classList.toggle('cp-home', pathname === '/');
    document.body.classList.toggle('single-product', pathname.startsWith('/product/'));
    return () => clearTimeout(t);
  }, [pathname]);

  // Overlays stop the smooth scroll and keep the header in place.
  useEffect(() => {
    const s = st.current;
    s.overlayOpen = !!overlay;
    if (overlay) { s.lenis?.stop(); document.documentElement.style.overflow = 'hidden'; } else { s.lenis?.start(); document.documentElement.style.overflow = ''; }
  }, [overlay]);

  return null;
}

/** Observe reveals inside a container after client-side additions (load more, search). */
export function revealIn(container) {
  if (!container) return;
  requestAnimationFrame(() => {
    $$('[data-reveal], [data-reveal-stagger] > *', container).forEach((el) => el.classList.add('is-in'));
  });
}
