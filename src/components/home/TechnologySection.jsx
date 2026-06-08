import { Link } from "react-router-dom";
import { getArticles } from "../../data/articleStorage";

export default function TechnologySection() {
  const articles = getArticles()
    .filter(
      (article) =>
        article.status === "Published" &&
        article.category === "Technology"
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
        AI & Technology
      </h2>

      <div className="grid lg:grid-cols-2 gap-8">

        {/* Featured Article */}
        <Link
          to={`/article/${featuredArticle.slug}`}
          className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
        >
          <img
            src={featuredArticle.image}
            alt={featuredArticle.title}
            className="w-full h-80 object-cover"
          />

          <div className="p-6">

            <span className="text-blue-600 font-semibold">
              {featuredArticle.category}
            </span>

            <h3 className="text-3xl font-bold mt-3">
              {featuredArticle.title}
            </h3>

            <p className="text-gray-600 mt-4">
              {featuredArticle.excerpt}
            </p>

          </div>

        </Link>

        {/* Side Articles */}
        <div className="space-y-6">

          {sideArticles.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className="bg-white rounded-2xl p-5 shadow-sm flex gap-4 hover:shadow-lg transition"
            >

              <img
                src={article.image}
                alt={article.title}
                className="w-32 h-24 object-cover rounded-xl"
              />

              <div>

                <h4 className="font-bold text-lg">
                  {article.title}
                </h4>

                <p className="text-gray-500 mt-2 line-clamp-2">
                  {article.excerpt}
                </p>

              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}