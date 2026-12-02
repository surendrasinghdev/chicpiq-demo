import Link from 'next/link';

export default function SectionHead({ title, url, eyebrow }) {
  return (
    <div className="mb-6 flex items-end justify-between gap-6 md:mb-10" data-reveal>
      <div>
        {eyebrow && <p className="eyebrow mb-2">{eyebrow}</p>}
        <h2 className="display text-3xl md:text-5xl">{title}</h2>
      </div>
      {url && <Link href={url} className="link-underline shrink-0 text-xs font-semibold uppercase tracking-widest">View all</Link>}
    </div>
  );
}
