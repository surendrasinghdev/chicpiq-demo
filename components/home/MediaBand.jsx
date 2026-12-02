import Link from 'next/link';
import Icon from '../Icon';
import { asset } from '@/lib/store';

const TITLE = 'Light up your space.';

export default function MediaBand() {
  const words = TITLE.split(/\s+/);
  return (
    <section className="media-band" data-band>
      <div className="band-sticky">
        <div className="band-frame">
          <div className="band-media">
            <video className="size-full object-cover" muted loop playsInline preload="metadata" data-band-video poster={asset('/media/band.jpg')}>
              <source src={asset('/media/band.mp4')} type="video/mp4" />
            </video>
          </div>
          <div className="band-shade" />
          <div className="band-content container-x">
            <p className="eyebrow band-fade mb-5">Your room, your cult</p>
            <h2 className="band-title display">
              {words.map((w, i) => (
                <span className="line-mask" key={i}><span className="band-word" style={{ '--i': i }}>{w}</span></span>
              ))}
            </h2>
            <div className="band-fade mt-6 flex flex-col items-start gap-6 md:mt-8 md:flex-row md:items-end md:justify-between">
              <p className="max-w-md text-base text-paper/80 md:text-lg">Neon signs, rugs and tees for the things you love.</p>
              <Link className="btn btn-light" href="/shop/">Explore the shop<Icon name="arrow" className="size-4" /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
