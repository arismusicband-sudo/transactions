import Hero from "@/components/Hero";
import FeaturedNews from "@/components/FeaturedNews";
import CategorySection from "@/components/CategorySection";
import TrendingNews from "@/components/TrendingNews";

export default function Home() {
  return (
    <div>
      <Hero />
      <div className="container-custom py-12">
        <FeaturedNews />
        <div className="mt-16">
          <CategorySection />
        </div>
        <div className="mt-16">
          <TrendingNews />
        </div>
      </div>
    </div>
  );
}
