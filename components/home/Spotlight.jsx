import Link from 'next/link';
import Icon from '../Icon';
import ProductCard from '../ProductCard';
import { categoryUrl, getCategory, inCategory } from '@/lib/store';

export default function Spotlight() {
  const cat = getCategory('neon-lights');
  if (!cat) return null;
  const items = inCategory(cat.slug).slice(0, 8);
  return (
    <section className="spotlight relative overflow-hidden py-20 md:py-32">
      <div className="spotlight-glow" aria-hidden="true" />
      <div className="container-x relative">
        <div className="mb-10 flex flex-col gap-6 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div data-reveal>
            <p className="eyebrow mb-4">After dark</p>
            <h2 className="neon-title">{cat.name}</h2>
          </div>
          <div className="max-w-sm" data-reveal>
            <p className="text-paper/70">Light up your room, your desk, your name. Custom neon signs made to order.</p>
            <Link className="btn btn-ghost mt-6" href={categoryUrl(cat.slug)}>Explore neon<Icon name="arrow" className="size-4" /></Link>
          </div>
        </div>
      </div>
      <div className="rail" data-rail>
        <ul className="rail-track" data-reveal-stagger>
          {items.map((p) => <li key={p.id} className="rail-item"><ProductCard p={p} /></li>)}
        </ul>
      </div>
    </section>
  );
}
