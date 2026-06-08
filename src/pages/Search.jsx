import { useState } from "react";
import { Link } from "react-router-dom";
import { getArticles } from "../data/articleStorage";

export default function Search() {
  const [query, setQuery] = useState("");

  const articles = getArticles().filter(
    (article) => article.status === "Published"
  );

  const filteredArticles = articles.filter(
    (article) =>
      article.title
        .toLowerCase()
        .includes(query.toLowerCase()) ||
      article.category
        .toLowerCase()
        .includes(query.toLowerCase()) ||
      article.author
        .toLowerCase()
        .includes(query.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">

      <div className="mb-10">

        <h1 className="text-5xl font-bold">
          Search Articles
        </h1>

        <p className="text-gray-500 mt-4">
          Find the latest news, trends and insights.
        </p>

      </div>

      <input
        type="text"
        placeholder="Search by title, category or author..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-full border border-gray-300 rounded-2xl px-5 py-4 outline-none focus:border-blue-600"
      />

      <div className="mt-4 text-gray-500">
        {filteredArticles.length} article(s) found
      </div>

      {filteredArticles.length === 0 ? (
        <div className="bg-white rounded-3xl border p-10 text-center mt-10">

          <h2 className="text-2xl font-bold">
            No Articles Found
          </h2>

          <p className="text-gray-500 mt-3">
            Try a different search keyword.
          </p>

        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">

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
      )}

    </div>
  );
}