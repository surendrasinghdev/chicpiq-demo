'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';

/* ------------------------------------------------------------------ */
/* UI: overlays + toast                                                */
/* ------------------------------------------------------------------ */
const UICtx = createContext(null);
export const useUI = () => useContext(UICtx);

/* ------------------------------------------------------------------ */
/* Demo cart (localStorage)                                            */
/* ------------------------------------------------------------------ */
const CartCtx = createContext(null);
export const useCart = () => useContext(CartCtx);
const KEY = 'chicpiq-demo-cart';

export default function Providers({ children }) {
  const pathname = usePathname();
  const [overlay, setOverlay] = useState(null);
  const [toastMsg, setToastMsg] = useState({ text: '', error: false, show: false });
  const timer = useRef(0);

  const toast = useCallback((text, error = false) => {
    setToastMsg({ text, error, show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToastMsg((t) => ({ ...t, show: false })), 2800);
  }, []);

  // Close overlays on navigation.
  useEffect(() => { setOverlay(null); }, [pathname]);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') setOverlay(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const [items, setItems] = useState([]);
  const [bump, setBump] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try { setItems(JSON.parse(localStorage.getItem(KEY) || '[]')); } catch { /* empty */ }
    setReady(true);
  }, []);
  // Save only after the stored bag was read, so the first render never wipes it.
  useEffect(() => {
    if (ready) localStorage.setItem(KEY, JSON.stringify(items));
  }, [items, ready]);

  const add = useCallback((line) => {
    setItems((list) => {
      const i = list.findIndex((l) => l.key === line.key);
      if (i >= 0) {
        const next = [...list];
        next[i] = { ...next[i], qty: next[i].qty + (line.qty || 1) };
        return next;
      }
      return [...list, { ...line, qty: line.qty || 1 }];
    });
    setBump((b) => b + 1);
  }, []);
  const setQty = useCallback((key, qty) => {
    setItems((list) => (qty <= 0 ? list.filter((l) => l.key !== key) : list.map((l) => (l.key === key ? { ...l, qty } : l))));
    setBump((b) => b + 1);
  }, []);
  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((n, l) => n + l.qty, 0);
  const subtotal = items.reduce((n, l) => n + l.qty * l.price, 0);

  const ui = useMemo(() => ({ overlay, open: setOverlay, close: () => setOverlay(null), toast }), [overlay, toast]);
  const cart = useMemo(() => ({ items, count, subtotal, add, setQty, clear, bump }), [items, count, subtotal, add, setQty, clear, bump]);

  return (
    <UICtx.Provider value={ui}>
      <CartCtx.Provider value={cart}>
        {children}
        <div className={`toast${toastMsg.show ? ' is-show' : ''}${toastMsg.error ? ' is-error' : ''}`} role="status" aria-live="polite">{toastMsg.text}</div>
      </CartCtx.Provider>
    </UICtx.Provider>
  );
}
