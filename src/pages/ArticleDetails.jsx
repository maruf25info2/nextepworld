import { useParams, Link } from "react-router-dom";
import { useEffect } from "react";

import {
  getArticles,
  incrementArticleView,
} from "../data/articleStorage";

export default function ArticleDetails() {
  const { slug } = useParams();

  useEffect(() => {
    incrementArticleView(slug);
  }, [slug]);

  const articles = getArticles();

  const article = articles.find(
    (item) => item.slug === slug
  );

  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-4xl font-bold">
          Article Not Found
        </h1>

        <Link
          to="/"
          className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded-xl"
        >
          Back Home
        </Link>
      </div>
    );
  }

  const relatedArticles = articles
    .filter(
      (item) =>
        item.category === article.category &&
        item.id !== article.id &&
        item.status === "Published"
    )
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">

      {/* Header */}
      <div className="max-w-4xl">

        <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm">
          {article.category}
        </span>

        <h1 className="text-5xl font-bold mt-6">
          {article.title}
        </h1>

        <p className="text-gray-500 mt-4">
          By {article.author}
          {" • "}
          {article.date}
          {" • "}
          👁 {article.views || 0} Views
        </p>

      </div>

      {/* Featured Image */}
      {article.image && (
        <img
          src={article.image}
          alt={article.title}
          className="w-full h-[550px] object-cover rounded-3xl mt-10"
        />
      )}

      <div className="grid lg:grid-cols-3 gap-10 mt-10">

        {/* Main Content */}
        <div className="lg:col-span-2">

          <p className="text-xl text-gray-600 leading-8 mb-8">
            {article.excerpt}
          </p>

          <div
            className="mt-8 text-gray-700 leading-8"
            dangerouslySetInnerHTML={{
              __html: article.content,
            }}
          />

          {/* Author Box */}
          <div className="bg-gray-100 rounded-3xl p-6 mt-12">

            <h3 className="text-2xl font-bold">
              About The Author
            </h3>

            <p className="text-gray-600 mt-3">
              {article.author} is a contributor at
              Nextep.world covering technology,
              business, finance and future trends.
            </p>

          </div>

        </div>

        {/* Sidebar */}
        <div>

          {/* Related Articles */}
          <div className="bg-white border rounded-3xl p-6">

            <h3 className="text-2xl font-bold mb-5">
              Related Articles
            </h3>

            {relatedArticles.length > 0 ? (
              relatedArticles.map((item) => (
                <Link
                  key={item.id}
                  to={`/article/${item.slug}`}
                  className="block border-b pb-4 mb-4 hover:text-blue-600 transition"
                >
                  <h4 className="font-semibold">
                    {item.title}
                  </h4>

                  <p className="text-sm text-gray-500 mt-1">
                    {item.category}
                  </p>
                </Link>
              ))
            ) : (
              <p className="text-gray-500">
                No related articles found.
              </p>
            )}

          </div>

          {/* Newsletter */}
          <div className="bg-slate-950 text-white rounded-3xl p-6 mt-8">

            <h3 className="text-2xl font-bold">
              Newsletter
            </h3>

            <p className="text-gray-400 mt-3">
              Get daily updates directly in your inbox.
            </p>

            <input
              type="email"
              placeholder="Your Email"
              className="w-full mt-4 px-4 py-3 rounded-xl text-black"
            />

            <button className="w-full bg-blue-600 py-3 rounded-xl mt-4 hover:bg-blue-700 transition">
              Subscribe
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}