import Link from 'next/link';
import Icon from '../Icon';
import SectionHead from '../SectionHead';
import { CATEGORY_IMAGES, asset, categories, categoryUrl } from '@/lib/store';

export default function Categories() {
  return (
    <section className="container-x pb-20 md:pb-32">
      <SectionHead title="Pick your cult" url="/shop/" eyebrow="Shop by category" />
      <div className="cat-rail" style={{ '--n': categories.length }} data-reveal-stagger>
        {categories.map((c, i) => (
          <Link key={c.slug} className="cat-tile group" href={categoryUrl(c.slug)}>
            <img className="cat-img" src={asset(CATEGORY_IMAGES[c.slug])} alt="" loading="lazy" />
            <span className="cat-shade" />
            <span className="cat-index">0{i + 1}</span>
            <span className="cat-meta">
              <span className="display block text-2xl md:text-3xl">{c.name}</span>
              <span className="mt-1 flex items-center gap-2 text-xs uppercase tracking-widest text-paper/70">
                {c.count} pieces
                <Icon name="arrow" className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
