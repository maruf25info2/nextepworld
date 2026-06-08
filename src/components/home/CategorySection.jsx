import { Link } from "react-router-dom";
import { getArticles } from "../../data/articleStorage";

export default function CategorySection({
  title,
  category,
}) {
  const categoryArticles = getArticles()
    .filter(
      (article) =>
        article.status === "Published" &&
        article.category.toLowerCase() ===
          category.toLowerCase()
    )
    .slice(0, 6);

  if (categoryArticles.length === 0) {
    return null;
  }

  return (
    <section className="py-16">

      <div className="flex items-center justify-between mb-8">

        <h2 className="text-4xl font-bold">
          {title}
        </h2>

        <Link
          to={`/category/${category.toLowerCase()}`}
          className="text-blue-600 font-semibold"
        >
          View All →
        </Link>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

        {categoryArticles.map((article) => (
          <Link
            key={article.id}
            to={`/article/${article.slug}`}
            className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:shadow-xl transition"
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

            </div>

          </Link>
        ))}

      </div>

    </section>
  );
}