import data from '@/data/store.json';

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
/** Prefix a /public path with the deploy sub-path (GitHub Pages). */
export const asset = (p) => (p ? BASE + p : '');

// Sizes come alphabetically from WooCommerce (2XL, L, M...); show them small to large.
const SIZE_ORDER = ['XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL', 'XXL', '3XL', '4XL'];
const sizeRank = (n) => { const i = SIZE_ORDER.indexOf(String(n).toUpperCase()); return i < 0 ? 99 : i; };
data.products.forEach((p) => p.attrs.forEach((a) => {
  if (a.name === 'Size') a.options.sort((x, y) => sizeRank(x.name) - sizeRank(y.name));
}));

export const products = data.products;
export const categories = data.categories;
export const pages = data.pages;

export const WHATSAPP = '14375577494';
export const EMAIL = 'contact@chicpiq.com';
export const waUrl = (text = '') => `https://wa.me/${WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const ANNOUNCEMENTS = ['Live the cult.', 'Anime tees, neon lights & rugs', 'Custom orders on WhatsApp', 'Premium prints that last'];

// Genuine customer reviews (from the theme defaults, taken from chicpiq.com).
export const REVIEWS = [
  ['Amazing print quality and detailing.', 'The T-shirt looks even better in real life than in the photos. Very comfortable to wear and fits perfectly.', 'Aadarsh'],
  ['Super happy with the print quality.', 'The design is clean, vibrant, and exactly as shown. The fit is spot on and the fabric is comfortable.', 'Kiara'],
  ['Loved the print quality!', 'The design looks exactly like the pictures. Perfect fit and super comfortable.', 'Sanjay J'],
];

export const SHIPPING_TEXT = 'Every order is packed with care. You can track it any time from the Track Order page. For returns and exchanges, see our Return & Refund Policy.';

// Media generated for the demo (category tiles + lifestyle strip).
export const CATEGORY_IMAGES = {
  'neon-lights': '/media/life-desk.jpg',
  't-shirts': '/media/life-tee.jpg',
  rugs: '/media/life-rug.jpg',
};
export const LIFESTYLE = ['/media/life-cozy.jpg', '/media/life-tee.jpg', '/media/life-gaming.jpg', '/media/life-folded.jpg', '/media/life-rug.jpg', '/media/life-desk.jpg'];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const getCategory = (slug) => categories.find((c) => c.slug === slug);
export const inCategory = (slug) => products.filter((p) => p.cats.includes(slug));
export const catName = (slug) => getCategory(slug)?.name || '';

export const money = (n) => `₹${Math.round(n).toLocaleString('en-IN')}`;
export const salePercent = (p) => (p.regular ? Math.round(((p.regular - p.price) / p.regular) * 100) : 0);

export const productUrl = (p) => `/product/${p.slug}/`;
export const categoryUrl = (slug) => `/product-category/${slug}/`;

/** Quick-add options: one per variation, labelled by the attributes that vary (max 10). */
export function quickOptions(p) {
  if (p.type !== 'variable' || !p.variations.length) return { mode: 'link' };
  const varying = p.attrs.filter((a) => a.options.length > 1).map((a) => a.name);
  const label = (v) => {
    const parts = varying.map((name) => {
      const attr = p.attrs.find((a) => a.name === name);
      const opt = attr?.options.find((o) => o.slug === v.attrs[name]);
      return opt ? opt.name : v.attrs[name];
    }).filter(Boolean);
    return parts.join(' / ');
  };
  if (p.variations.length === 1) return { mode: 'single', variation: p.variations[0], label: label(p.variations[0]) };
  if (p.variations.length > 10) return { mode: 'link' };
  return { mode: 'sheet', options: p.variations.map((v) => ({ variation: v, label: label(v) || p.name })) };
}

/** Human labels for a variation's attributes, e.g. "Color: Cream, Size: L". */
export function variationMeta(p, attrs) {
  return Object.entries(attrs || {}).map(([name, slug]) => {
    const opt = p.attrs.find((a) => a.name === name)?.options.find((o) => o.slug === slug);
    return `${name}: ${opt ? opt.name : slug}`;
  }).join(', ');
}
