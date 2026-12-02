import './globals.css';
import Providers from '@/components/Providers';
import Motion from '@/components/Motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CartDrawer, MenuOverlay, SearchOverlay } from '@/components/Overlays';
import { BASE } from '@/lib/store';

export const metadata = {
  title: { default: 'ChicPiq - Live the cult.', template: '%s - ChicPiq' },
  description: 'Anime tees, hoodies, neon lights and rugs. Wear your favourite. Decorate your space.',
  icons: { icon: `${BASE}/img/logo-light.png` },
  robots: { index: false, follow: false },
};

export const viewport = { themeColor: '#0a0a0a', width: 'device-width', initialScale: 1, viewportFit: 'cover' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');setTimeout(function(){if(!window.__cpReady)document.documentElement.classList.remove('js')},3000);" }} />
      </head>
      <body suppressHydrationWarning>
        <Providers>
          <a className="skip-link" href="#main">Skip to content</a>
          <Header />
          <MenuOverlay />
          <SearchOverlay />
          <CartDrawer />
          <main id="main" className="site-main">{children}</main>
          <Footer />
          <Motion />
        </Providers>
      </body>
    </html>
  );
}
