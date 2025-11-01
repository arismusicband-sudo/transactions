import NewsCard from "@/components/NewsCard";

const categoryData: Record<string, any> = {
  national: {
    title: "National News",
    description: "Latest political news and updates from across India",
    articles: [
      {
        id: 1,
        title: "Opposition Parties Unite for Joint Strategy Session",
        excerpt: "Major opposition parties convene to discuss coordinated approach on key legislative issues.",
        category: "National",
        date: "3 hours ago",
        image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&h=600&fit=crop",
      },
      {
        id: 4,
        title: "Budget Session: Finance Minister Presents Economic Roadmap",
        excerpt: "Comprehensive budget proposals aim to boost economic growth and social welfare programs.",
        category: "National",
        date: "1 hour ago",
        image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop",
      },
      {
        id: 5,
        title: "Supreme Court Delivers Landmark Verdict on Constitutional Matter",
        excerpt: "Historic judgment sets new precedent on fundamental rights interpretation.",
        category: "National",
        date: "4 hours ago",
        image: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=800&h=600&fit=crop",
      },
    ],
  },
  international: {
    title: "International News",
    description: "Global political developments and international relations",
    articles: [
      {
        id: 2,
        title: "International Summit: PM Holds Bilateral Talks",
        excerpt: "Prime Minister engages in crucial discussions with world leaders on trade and security.",
        category: "International",
        date: "5 hours ago",
        image: "https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=800&h=600&fit=crop",
      },
      {
        id: 7,
        title: "International Relations: New Trade Agreement Signed",
        excerpt: "Historic trade pact promises to boost bilateral commerce and investment.",
        category: "International",
        date: "8 hours ago",
        image: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=800&h=600&fit=crop",
      },
    ],
  },
  state: {
    title: "State News",
    description: "Regional political updates and state-level developments",
    articles: [
      {
        id: 3,
        title: "State Elections: Campaign Enters Final Phase",
        excerpt: "Political parties intensify campaigning as elections approach crucial final week.",
        category: "State",
        date: "6 hours ago",
        image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&h=600&fit=crop",
      },
      {
        id: 6,
        title: "Regional Party Leaders Meet to Discuss Alliance Strategy",
        excerpt: "State-level parties explore coalition possibilities ahead of assembly polls.",
        category: "State",
        date: "7 hours ago",
        image: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=800&h=600&fit=crop",
      },
    ],
  },
  analysis: {
    title: "Political Analysis",
    description: "In-depth analysis and expert opinions on political developments",
    articles: [
      {
        id: 8,
        title: "Political Analyst: Understanding the Shifting Power Dynamics",
        excerpt: "Expert analysis of recent political realignments and their implications.",
        category: "Analysis",
        date: "10 hours ago",
        image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&h=600&fit=crop",
      },
    ],
  },
  opinion: {
    title: "Opinion & Editorial",
    description: "Diverse perspectives and editorial viewpoints on current affairs",
    articles: [
      {
        id: 9,
        title: "The Future of Democratic Institutions in Modern India",
        excerpt: "A thoughtful examination of institutional challenges and opportunities.",
        category: "Opinion",
        date: "12 hours ago",
        image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=800&h=600&fit=crop",
      },
    ],
  },
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const category = categoryData[params.slug] || categoryData.national;

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-primary-600 text-white py-12">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{category.title}</h1>
          <p className="text-xl text-white/90">{category.description}</p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {category.articles.map((article: any) => (
            <NewsCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
}
