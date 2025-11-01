import Image from "next/image";
import Link from "next/link";

const newsArticles: Record<string, any> = {
  "1": {
    title: "Opposition Parties Unite for Joint Strategy Session",
    category: "National",
    date: "November 1, 2025",
    author: "Rajesh Kumar",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=1200&h=800&fit=crop",
    content: `
      <p>In a significant political development, major opposition parties across the country have come together for a comprehensive strategy session aimed at coordinating their approach on key legislative issues and the upcoming elections.</p>
      
      <p>The meeting, held in the capital, saw participation from senior leaders representing various regional and national parties. Sources indicate that the discussions focused on forming a united front on critical policy matters and exploring possibilities for electoral alliances.</p>
      
      <h2>Key Discussion Points</h2>
      
      <p>The strategy session covered several important areas including economic policies, social welfare programs, and governance reforms. Leaders emphasized the need for a coordinated opposition voice in parliament to ensure effective debate and scrutiny of government proposals.</p>
      
      <p>Party representatives also discussed the formation of joint committees to monitor government actions and coordinate responses on issues of national importance. The meeting concluded with a commitment to regular consultations and information sharing among the participating parties.</p>
      
      <h2>Electoral Implications</h2>
      
      <p>Political analysts suggest that this unity among opposition parties could have significant implications for the upcoming state and national elections. The coordinated approach may help avoid vote splitting and present a more formidable challenge to the ruling party.</p>
      
      <p>However, observers also note that maintaining such unity will require careful negotiation of seat-sharing arrangements and reconciliation of differing ideological positions on various issues.</p>
    `,
  },
  "2": {
    title: "International Summit: PM Holds Bilateral Talks",
    category: "International",
    date: "November 1, 2025",
    author: "Priya Sharma",
    image: "https://images.unsplash.com/photo-1523995462485-3d171b5c8fa9?w=1200&h=800&fit=crop",
    content: `
      <p>The Prime Minister engaged in a series of crucial bilateral meetings with world leaders at the international summit, focusing on strengthening diplomatic ties and addressing global challenges.</p>
      
      <p>The discussions covered a wide range of topics including trade agreements, climate change initiatives, and regional security concerns. Both sides expressed commitment to deepening cooperation in areas of mutual interest.</p>
      
      <h2>Trade and Economic Cooperation</h2>
      
      <p>A significant portion of the talks was dedicated to exploring opportunities for enhanced trade relations and economic partnerships. Leaders discussed removing trade barriers and facilitating greater investment flows between nations.</p>
      
      <p>The Prime Minister highlighted India's growing economy and its potential as a major global partner in various sectors including technology, manufacturing, and services.</p>
    `,
  },
};

export default function NewsArticle({ params }: { params: { id: string } }) {
  const article = newsArticles[params.id] || newsArticles["1"];

  return (
    <div className="bg-white">
      <article className="container-custom py-12">
        <div className="max-w-4xl mx-auto">
          <div className="mb-6">
            <Link href="/" className="text-primary-600 hover:text-primary-700 font-semibold">
              ← Back to Home
            </Link>
          </div>

          <div className="mb-6">
            <span className="bg-primary-600 text-white px-4 py-2 rounded text-sm font-semibold">
              {article.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {article.title}
          </h1>

          <div className="flex items-center space-x-4 text-gray-600 mb-8">
            <span className="font-semibold">By {article.author}</span>
            <span>•</span>
            <span>{article.date}</span>
          </div>

          <div className="relative h-96 w-full mb-8 rounded-lg overflow-hidden">
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover"
            />
          </div>

          <div 
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          <div className="mt-12 pt-8 border-t border-gray-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link href="/news/4" className="group">
                <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                  <h4 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 mb-2">
                    Budget Session: Finance Minister Presents Economic Roadmap
                  </h4>
                  <p className="text-sm text-gray-600">National • 1 hour ago</p>
                </div>
              </Link>
              <Link href="/news/5" className="group">
                <div className="bg-gray-50 rounded-lg p-6 hover:bg-gray-100 transition-colors">
                  <h4 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 mb-2">
                    Supreme Court Delivers Landmark Verdict
                  </h4>
                  <p className="text-sm text-gray-600">National • 4 hours ago</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
