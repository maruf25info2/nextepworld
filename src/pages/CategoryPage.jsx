import { Link, useParams } from "react-router-dom";
import { getArticles } from "../data/articleStorage";

export default function CategoryPage() {
  const { slug } = useParams();

  const filteredArticles = getArticles().filter(
    (article) =>
      article.status === "Published" &&
      article.category.toLowerCase() ===
        slug.toLowerCase()
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">

      {/* Header */}
      <div className="mb-12">

        <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
          Category
        </span>

        <h1 className="text-5xl font-bold mt-5 capitalize">
          {slug}
        </h1>

        <p className="text-gray-500 mt-4">
          Latest news and updates from {slug}.
        </p>

      </div>

      {/* Articles */}
      {filteredArticles.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {filteredArticles.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition"
            >

              <img
                src={article.image}
                alt={article.title}
                className="w-full h-60 object-cover"
              />

              <div className="p-5">

                <span className="text-blue-600 text-sm font-semibold">
                  {article.category}
                </span>

                <h3 className="text-xl font-bold mt-2">
                  {article.title}
                </h3>

                <p className="text-gray-500 mt-3 line-clamp-3">
                  {article.excerpt}
                </p>

                <div className="mt-4 text-sm text-gray-400">
                  {article.author} • {article.date}
                </div>

                <div className="mt-2 text-sm text-blue-600">
                  👁 {article.views || 0} Views
                </div>

              </div>

            </Link>
          ))}

        </div>
      ) : (
        <div className="bg-white rounded-3xl border p-10 text-center">

          <h2 className="text-2xl font-bold">
            No Articles Found
          </h2>

          <p className="text-gray-500 mt-3">
            There are currently no published articles in this category.
          </p>

        </div>
      )}

    </div>
  );
}