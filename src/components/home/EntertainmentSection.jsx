import { Link } from "react-router-dom";
import { getArticles } from "../../data/articleStorage";

export default function EntertainmentSection() {
  const articles = getArticles()
    .filter(
      (article) =>
        article.status === "Published" &&
        article.category === "Entertainment"
    )
    .slice(0, 5);

  if (articles.length === 0) {
    return null;
  }

  const featuredArticle = articles[0];
  const sideArticles = articles.slice(1);

  return (
    <section className="py-16">

      <h2 className="text-4xl font-bold mb-8">
        Entertainment
      </h2>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Featured Article */}
        <Link
          to={`/article/${featuredArticle.slug}`}
          className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:shadow-xl transition"
        >
          <img
            src={featuredArticle.image}
            alt={featuredArticle.title}
            className="w-full h-[400px] object-cover"
          />

          <div className="p-6">
            <h3 className="text-2xl font-bold">
              {featuredArticle.title}
            </h3>

            <p className="text-gray-500 mt-3">
              {featuredArticle.excerpt}
            </p>
          </div>
        </Link>

        {/* Side Articles */}
        <div className="space-y-5">

          {sideArticles.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className="block bg-white p-5 rounded-2xl border border-gray-200 hover:shadow-lg transition"
            >
              <h3 className="font-bold text-lg">
                {article.title}
              </h3>

              <p className="text-gray-500 mt-2 line-clamp-2">
                {article.excerpt}
              </p>

              <div className="text-sm text-gray-400 mt-3">
                {article.author} • {article.date}
              </div>
            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}