import { Link } from "react-router-dom";
import { getArticles } from "../../data/articleStorage";

export default function TrendingNow() {
  const articles = getArticles()
    .filter(
      (article) =>
        article.status === "Published"
    )
    .sort(
      (a, b) =>
        (b.views || 0) - (a.views || 0)
    )
    .slice(0, 8);

  return (
    <section className="py-16">

      <div className="flex justify-between items-center mb-8">

        <h2 className="text-4xl font-bold">
          Trending Now
        </h2>

      </div>

      {articles.length === 0 ? (
        <div className="bg-white border rounded-3xl p-10 text-center">

          <h3 className="text-2xl font-bold">
            No Trending Articles
          </h3>

          <p className="text-gray-500 mt-2">
            Publish articles from Admin Panel.
          </p>

        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

          {articles.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
            >

              <img
                src={article.image}
                alt={article.title}
                className="w-full h-56 object-cover"
              />

              <div className="p-5">

                <span className="text-blue-600 text-sm font-semibold">
                  {article.category}
                </span>

                <h3 className="font-bold text-lg mt-2">
                  {article.title}
                </h3>

                <div className="text-sm text-gray-500 mt-3">
                  👁 {article.views || 0} Views
                </div>

              </div>

            </Link>
          ))}

        </div>
      )}

    </section>
  );
}