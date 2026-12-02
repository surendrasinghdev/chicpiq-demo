export default function PageShell({ title, wide = false, children }) {
  return (
    <article className="container-x pb-24 pt-32 md:pt-40">
      <header className={wide ? 'mb-10' : 'mx-auto mb-12 max-w-3xl'} data-reveal>
        <h1 className="display text-4xl md:text-6xl">{title}</h1>
      </header>
      <div className={wide ? 'woo-page' : 'prose-cp mx-auto max-w-3xl'} data-reveal>
        {children}
      </div>
    </article>
  );
}
