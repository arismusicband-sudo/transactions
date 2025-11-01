import Link from "next/link";

const trendingArticles = [
  {
    id: 4,
    title: "Budget Session: Finance Minister Presents Economic Roadmap",
    category: "National",
    date: "1 hour ago",
  },
  {
    id: 5,
    title: "Supreme Court Delivers Landmark Verdict on Constitutional Matter",
    category: "National",
    date: "4 hours ago",
  },
  {
    id: 6,
    title: "Regional Party Leaders Meet to Discuss Alliance Strategy",
    category: "State",
    date: "7 hours ago",
  },
  {
    id: 7,
    title: "International Relations: New Trade Agreement Signed",
    category: "International",
    date: "8 hours ago",
  },
  {
    id: 8,
    title: "Political Analyst: Understanding the Shifting Power Dynamics",
    category: "Analysis",
    date: "10 hours ago",
  },
];

export default function TrendingNews() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Trending Now</h2>
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="space-y-6">
          {trendingArticles.map((article, index) => (
            <Link
              key={article.id}
              href={`/news/${article.id}`}
              className="flex items-start space-x-4 group hover:bg-gray-50 p-4 rounded-lg transition-colors"
            >
              <div className="flex-shrink-0 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center font-bold">
                {index + 1}
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors mb-1">
                  {article.title}
                </h3>
                <div className="flex items-center space-x-3 text-sm text-gray-500">
                  <span className="bg-gray-100 px-2 py-1 rounded">{article.category}</span>
                  <span>{article.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
