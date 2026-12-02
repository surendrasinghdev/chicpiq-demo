import Hero from '@/components/home/Hero';
import ScrollMarquee from '@/components/home/ScrollMarquee';
import Categories from '@/components/home/Categories';
import NewArrivals from '@/components/home/NewArrivals';
import Statement from '@/components/home/Statement';
import MediaBand from '@/components/home/MediaBand';
import Spotlight from '@/components/home/Spotlight';
import CategoryRows from '@/components/home/CategoryRows';
import Lifestyle from '@/components/home/Lifestyle';
import Reviews from '@/components/home/Reviews';

export default function Home() {
  return (
    <>
      <Hero />
      <ScrollMarquee />
      <Categories />
      <NewArrivals />
      <Statement />
      <MediaBand />
      <Spotlight />
      <CategoryRows />
      <Lifestyle />
      <Reviews />
    </>
  );
}
