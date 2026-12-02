import SectionHead from '../SectionHead';
import { LIFESTYLE, asset } from '@/lib/store';

export default function Lifestyle() {
  return (
    <section className="py-20 md:py-32">
      <div className="container-x">
        <SectionHead title="In the wild" eyebrow="Spotted" />
      </div>
      <div className="rail" data-rail>
        <ul className="rail-track">
          {LIFESTYLE.map((src, n) => (
            <li key={src} className="rail-item rail-item-wide" data-reveal style={{ '--d': n }}>
              <figure className="lifestyle-card">
                <img className="size-full object-cover" src={asset(src)} alt="" loading="lazy" />
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
