import Link from 'next/link';
import Icon from './Icon';
import { SocialLinks } from './Social';
import { EMAIL, asset, categories, categoryUrl, waUrl } from '@/lib/store';

const HELP = [
  ['/about-us/', 'About us'],
  ['/contact-us/', 'Contact'],
  ['/order-tracking/', 'Track order'],
  ['/return-and-refund-policy/', 'Return & refund policy'],
  ['/privacy-policy/', 'Privacy policy'],
  ['/terms-and-conditions/', 'Terms & conditions'],
];

export default function Footer() {
  const wa = waUrl('Hi ChicPiq! I want a custom order.');
  return (
    <>
      <footer className="site-footer relative overflow-hidden border-t border-line bg-ink">
        <div className="container-x py-16 md:py-24">
          <div className="grid gap-14 md:grid-cols-12">
            <div className="md:col-span-5" data-reveal>
              <p className="eyebrow mb-4">Custom orders</p>
              <h2 className="display text-4xl md:text-6xl">Got an idea?<br /><span className="text-red">We&apos;ll make it.</span></h2>
              <p className="mt-5 max-w-sm text-muted">Your own design on a tee, a neon sign with your name, a rug for your room. Tell us what you want.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a className="btn btn-red" href={wa} target="_blank" rel="noopener"><Icon name="whatsapp" className="size-4" />Chat on WhatsApp</a>
                <a className="btn btn-ghost" href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-3 md:col-span-6 md:col-start-7" data-reveal>
              <div>
                <h3 className="eyebrow mb-5">Shop</h3>
                <div className="footer-links">
                  <ul className="space-y-2.5">
                    <li><Link href="/shop/">Shop all</Link></li>
                    {categories.map((c) => <li key={c.slug}><Link href={categoryUrl(c.slug)}>{c.name}</Link></li>)}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="eyebrow mb-5">Help</h3>
                <div className="footer-links">
                  <ul className="space-y-2.5">
                    {HELP.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="eyebrow mb-5">Account</h3>
                <div className="footer-links">
                  <ul className="space-y-2.5">
                    <li><Link href="/my-account/">Dashboard</Link></li>
                    <li><Link href="/my-account/">My orders</Link></li>
                    <li><Link href="/cart/">Bag</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-8 text-xs text-muted md:flex-row md:items-center">
            <p>&copy; {new Date().getFullYear()} ChicPiq. All rights reserved.</p>
            <SocialLinks />
          </div>
        </div>

        <div className="footer-wordmark" aria-hidden="true">
          <img src={asset('/img/logo-light.png')} alt="" width="674" height="150" loading="lazy" decoding="async" />
        </div>
      </footer>

      <a className="wa-float" href={wa} target="_blank" rel="noopener" aria-label="Custom orders on WhatsApp">
        <Icon name="whatsapp" className="size-6" />
        <span className="wa-label">Custom orders</span>
      </a>
    </>
  );
}
