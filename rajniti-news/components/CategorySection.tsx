import Link from "next/link";

const categories = [
  {
    name: "National",
    description: "Latest news from across India",
    count: "245 articles",
    color: "bg-blue-500",
  },
  {
    name: "International",
    description: "Global political developments",
    count: "189 articles",
    color: "bg-green-500",
  },
  {
    name: "State",
    description: "Regional political updates",
    count: "312 articles",
    color: "bg-purple-500",
  },
  {
    name: "Analysis",
    description: "In-depth political analysis",
    count: "156 articles",
    color: "bg-orange-500",
  },
];

export default function CategorySection() {
  return (
    <section>
      <h2 className="text-3xl font-bold text-gray-900 mb-8">Browse by Category</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.map((category) => (
          <Link
            key={category.name}
            href={`/category/${category.name.toLowerCase()}`}
            className="group"
          >
            <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className={`w-12 h-12 ${category.color} rounded-lg mb-4 flex items-center justify-center text-white font-bold text-xl`}>
                {category.name[0]}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-gray-600 mb-3">
                {category.description}
              </p>
              <p className="text-sm text-gray-500">
                {category.count}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
