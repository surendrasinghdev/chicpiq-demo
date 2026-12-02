import Link from 'next/link';

export const metadata = { title: 'Not found' };

export default function NotFound() {
  return (
    <section className="container-x grid min-h-[80svh] place-items-center pb-24 pt-32 text-center">
      <div data-reveal>
        <p className="display outline-text text-[28vw] leading-none md:text-[18vw]">404</p>
        <h1 className="display -mt-4 text-3xl md:text-5xl">Lost in the cult.</h1>
        <p className="mt-4 text-muted">This page does not exist. The good stuff does.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link className="btn btn-red" href="/shop/">Shop now</Link>
          <Link className="btn btn-ghost" href="/">Home</Link>
        </div>
      </div>
    </section>
  );
}
