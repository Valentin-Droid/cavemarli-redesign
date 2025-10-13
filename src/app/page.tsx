import { Hero } from "@/components/sections/hero";
import { FeaturedCategories } from "@/components/sections/featured-categories";
import { TastingsPreview } from "@/components/sections/tastings-preview";
import { UpcomingEvents } from "@/components/sections/upcoming-events";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <TastingsPreview />
      <UpcomingEvents />
    </>
  );
}
