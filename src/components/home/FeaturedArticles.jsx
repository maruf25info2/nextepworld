import { Link } from "react-router-dom";
import { getArticles } from "../../data/articleStorage";

export default function FeaturedArticles() {
  const featured = getArticles()
    .filter(
      (article) =>
        article.status === "Published"
    )
    .slice(0, 3);

  return (
    <section className="py-16">

      <div className="flex items-center justify-between mb-8">

        <h2 className="text-4xl font-bold">
          Featured Stories
        </h2>

        <Link
          to="/trending"
          className="text-blue-600 font-semibold"
        >
          View All →
        </Link>

      </div>

      {featured.length === 0 ? (
        <div className="bg-white border rounded-3xl p-10 text-center">

          <h3 className="text-2xl font-bold">
            No Featured Articles
          </h3>

          <p className="text-gray-500 mt-2">
            Publish articles from Admin Panel.
          </p>

        </div>
      ) : (
        <div className="grid lg:grid-cols-3 gap-8">

          {featured.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition"
            >

              <img
                src={article.image}
                alt={article.title}
                className="w-full h-64 object-cover"
              />

              <div className="p-6">

                <span className="text-blue-600 text-sm font-semibold">
                  {article.category}
                </span>

                <h3 className="text-2xl font-bold mt-3">
                  {article.title}
                </h3>

                <p className="text-gray-500 mt-3">
                  {article.excerpt}
                </p>

                <div className="mt-4 text-sm text-gray-400">
                  {article.author} • {article.date}
                </div>

              </div>

            </Link>
          ))}

        </div>
      )}

    </section>
  );
}