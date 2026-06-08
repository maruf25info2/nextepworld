import { Link } from "react-router-dom";
import { getArticles } from "../../data/articleStorage";

export default function LatestNews() {
  const articles = getArticles()
    .filter(
      (article) =>
        article.status === "Published"
    )
    .reverse();

  return (
    <section className="py-16">

      <div className="flex items-center justify-between mb-8">

        <h2 className="text-4xl font-bold">
          Latest News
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
            Publish your first article.
          </p>

        </div>
      ) : (
        <div className="space-y-6">

          {articles.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className="flex flex-col md:flex-row gap-6 bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >

              <img
                src={article.image}
                alt={article.title}
                className="w-full md:w-72 h-52 object-cover"
              />

              <div className="p-6 flex-1">

                <span className="text-blue-600 text-sm font-semibold">
                  {article.category}
                </span>

                <h3 className="text-2xl font-bold mt-2">
                  {article.title}
                </h3>

                <p className="text-gray-600 mt-3">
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