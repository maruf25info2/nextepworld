import { Link } from "react-router-dom";
import { getArticles } from "../../data/articleStorage";

export default function MostRead() {
  const articles = getArticles()
    .filter(
      (article) =>
        article.status === "Published"
    )
    .sort(
      (a, b) =>
        (b.views || 0) - (a.views || 0)
    )
    .slice(0, 6);

  return (
    <section className="py-16">

      <div className="flex items-center justify-between mb-8">

        <h2 className="text-4xl font-bold">
          Most Read
        </h2>

        <Link
          to="/trending"
          className="text-blue-600 font-semibold"
        >
          View All →
        </Link>

      </div>

      {articles.length === 0 ? (
        <div className="bg-white border rounded-3xl p-10 text-center">

          <h3 className="text-2xl font-bold">
            No Articles Found
          </h3>

          <p className="text-gray-500 mt-2">
            Publish articles from Admin Panel.
          </p>

        </div>
      ) : (
        <div className="grid lg:grid-cols-2 gap-8">

          {articles.map(
            (article, index) => (
              <Link
                key={article.id}
                to={`/article/${article.slug}`}
                className="flex gap-5 bg-white rounded-3xl border border-gray-200 p-5 hover:shadow-lg transition"
              >

                <div className="text-5xl font-bold text-gray-200">
                  {String(
                    index + 1
                  ).padStart(2, "0")}
                </div>

                <div>

                  <span className="text-blue-600 text-sm font-semibold">
                    {article.category}
                  </span>

                  <h3 className="text-xl font-bold mt-2">
                    {article.title}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {article.excerpt}
                  </p>

                  <div className="text-sm text-gray-400 mt-3">
                    {article.author}
                  </div>

                  <div className="text-sm text-blue-600 mt-2 font-medium">
                    👁 {article.views || 0} Views
                  </div>

                </div>

              </Link>
            )
          )}

        </div>
      )}

    </section>
  );
}