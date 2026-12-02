import Icon from '../Icon';
import SectionHead from '../SectionHead';
import { REVIEWS } from '@/lib/store';

export default function Reviews() {
  const loop = [...REVIEWS, ...REVIEWS];
  return (
    <section className="overflow-hidden border-t border-line py-20 md:py-28">
      <div className="container-x">
        <SectionHead title="Happy customers" eyebrow="Real reviews" />
      </div>
      <div className="marquee marquee-pause" style={{ '--speed': '60s' }}>
        {[0, 1].map((i) => (
          <ul key={i} className="marquee-track gap-4 pr-4" aria-hidden={i ? 'true' : undefined}>
            {loop.map((r, n) => (
              <li key={n} className="review-card">
                <div className="flex gap-0.5 text-red" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((s) => <Icon key={s} name="star" className="size-4" />)}
                </div>
                <p className="mt-5 text-lg font-semibold leading-snug">{r[0]}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{r[1]}</p>
                <p className="mt-6 text-xs font-semibold uppercase tracking-widest">{r[2]}</p>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  );
}
