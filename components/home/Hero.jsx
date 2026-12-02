import Link from 'next/link';
import Icon from '../Icon';
import { asset } from '@/lib/store';

const TITLE = 'Live the cult.';

export default function Hero() {
  const words = TITLE.split(/\s+/);
  return (
    <section className="hero" data-hero>
      <div className="hero-sticky">
        <div className="hero-frame">
          <div className="hero-media">
            <video className="size-full object-cover" autoPlay muted loop playsInline preload="auto" poster={asset('/media/hero.jpg')}>
              <source src={asset('/media/hero.mp4')} type="video/mp4" />
            </video>
          </div>
          <div className="hero-shade" />

          <div className="hero-content container-x">
            <h1 className="hero-title display">
              {words.map((w, i) => (
                <span className="line-mask" key={i}><span className="line-inner" style={{ '--i': i }}>{w}</span></span>
              ))}
            </h1>
            <div className="mt-6 flex flex-col items-start gap-6 md:mt-8 md:flex-row md:items-end md:justify-between">
              <p className="hero-sub max-w-md text-base text-paper/80 md:text-lg">Anime tees, hoodies, neon lights and rugs. Wear your favourite. Decorate your space.</p>
              <Link className="btn btn-light hero-sub" href="/shop/">Shop the drop<Icon name="arrow" className="size-4" /></Link>
            </div>
          </div>
        </div>

        <div className="hero-badge" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="badge-ring">
            <defs><path id="cp-circle" d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0" /></defs>
            <text><textPath href="#cp-circle" textLength="462">CHICPIQ &#8226; LIVE THE CULT &#8226; WEAR YOUR FANDOM &#8226; </textPath></text>
          </svg>
          <span className="badge-eye"><span /></span>
        </div>
      </div>
    </section>
  );
}
