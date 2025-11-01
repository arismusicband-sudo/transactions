import Link from "next/link";
import NewsCard from "./NewsCard";

const featuredArticles = [
  {
    id: 1,
    title: "Opposition Parties Unite for Joint Strategy Session",
    excerpt: "Major opposition parties convene to discuss coordinated approach on key legislative issues and upcoming elections.",
    category: "National",
    date: "3 hours ago",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    title: "International Summit: PM Holds Bilateral Talks",
    excerpt: "Prime Minister engages in crucial discussions with world leaders on trade, climate change, and regional security.",
    category: "International",
    date: "5 hours ago",
    image: "https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    title: "State Elections: Campaign Enters Final Phase",
    excerpt: "Political parties intensify campaigning as state assembly elections approach crucial final week.",
    category: "State",
    date: "6 hours ago",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&h=600&fit=crop",
  },
];

export default function FeaturedNews() {
  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">Featured News</h2>
        <Link href="/news" className="text-primary-600 hover:text-primary-700 font-semibold">
          View All →
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {featuredArticles.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}
