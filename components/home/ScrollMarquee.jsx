const ITEMS = [['wear it.', 'fill'], ['light it.', 'outline'], ['live the cult.', 'red']];

export default function ScrollMarquee() {
  return (
    <section className="overflow-hidden py-14 md:py-24" aria-label="Wear it. Light it. Live the cult.">
      <div className="big-marquee" data-scroll-marquee aria-hidden="true">
        <div className="big-marquee-track" data-track>
          {[0, 1, 2, 3].map((r) => ITEMS.map(([text, kind]) => (
            <span key={`${r}-${kind}`} className="contents">
              <span className={`big-word big-word-${kind}`}>{text}</span>
              <span className="big-eye"><span /></span>
            </span>
          )))}
        </div>
      </div>
    </section>
  );
}
