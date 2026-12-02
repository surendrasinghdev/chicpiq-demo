const TEXT = 'ChicPiq is for people who wear what they love. Anime, sport, music, memes. On a tee, a hoodie, a neon sign or a rug for your room. Pick your cult and live it.';
const ACCENT = ['love', 'cult', 'live'];

export default function Statement() {
  return (
    <section className="container-x py-20 md:py-36">
      <p className="eyebrow mb-6">The idea</p>
      <p className="statement display" data-word-fill aria-label={TEXT}>
        {TEXT.split(/\s+/).map((w, i) => (
          <span key={i} aria-hidden="true" className={ACCENT.includes(w.toLowerCase().replace(/[.,!]/g, '')) ? 'is-accent' : undefined}>{w} </span>
        ))}
      </p>
    </section>
  );
}
