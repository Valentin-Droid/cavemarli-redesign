import { Hero } from "@/components/sections/hero";
import { FeaturedCategories } from "@/components/sections/featured-categories";
import { UpcomingEvents } from "@/components/sections/upcoming-events";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedCategories />
      <UpcomingEvents />
    </>
  );
}
