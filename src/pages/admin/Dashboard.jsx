import { useEffect, useState } from "react";
import {
  FaNewspaper,
  FaFolder,
  FaUsers,
  FaEye,
} from "react-icons/fa";

import { getArticles } from "../../data/articleStorage";
import { getCategories } from "../../data/categoryStorage";

export default function Dashboard() {
  const [articles, setArticles] = useState([]);
  const [categories, setCategories] =
    useState([]);

  useEffect(() => {
    setArticles(getArticles());
    setCategories(getCategories());
  }, []);

  const recentArticles = [...articles]
    .reverse()
    .slice(0, 5);

  const totalViews = articles.reduce(
    (sum, article) =>
      sum + (article.views || 0),
    0
  );

  const publishedArticles =
    articles.filter(
      (item) =>
        item.status === "Published"
    ).length;

  const draftArticles =
    articles.filter(
      (item) =>
        item.status === "Draft"
    ).length;

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">
        Dashboard Overview
      </h2>

      {/* Stats Cards */}
      <div className="grid md:grid-cols-2 xl:grid-cols-6 gap-6 mb-10">

        {/* Total Articles */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border">
          <p className="text-gray-500">
            Total Articles
          </p>

          <h3 className="text-4xl font-bold mt-2">
            {articles.length}
          </h3>

          <FaNewspaper
            size={30}
            className="text-blue-600 mt-4"
          />
        </div>

        {/* Published */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border">
          <p className="text-gray-500">
            Published
          </p>

          <h3 className="text-4xl font-bold mt-2 text-green-600">
            {publishedArticles}
          </h3>
        </div>

        {/* Draft */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border">
          <p className="text-gray-500">
            Draft
          </p>

          <h3 className="text-4xl font-bold mt-2 text-yellow-600">
            {draftArticles}
          </h3>
        </div>

        {/* Categories */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border">
          <p className="text-gray-500">
            Categories
          </p>

          <h3 className="text-4xl font-bold mt-2">
            {categories.length}
          </h3>

          <FaFolder
            size={30}
            className="text-green-600 mt-4"
          />
        </div>

        {/* Authors */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border">
          <p className="text-gray-500">
            Authors
          </p>

          <h3 className="text-4xl font-bold mt-2">
            {
              new Set(
                articles.map(
                  (item) => item.author
                )
              ).size
            }
          </h3>

          <FaUsers
            size={30}
            className="text-purple-600 mt-4"
          />
        </div>

        {/* Views */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border">
          <p className="text-gray-500">
            Total Views
          </p>

          <h3 className="text-4xl font-bold mt-2">
            {totalViews}
          </h3>

          <FaEye
            size={30}
            className="text-orange-600 mt-4"
          />
        </div>

      </div>

      {/* Recent Articles */}
      <div className="bg-white rounded-3xl shadow-sm border p-6 mb-8">

        <h3 className="text-2xl font-bold mb-6">
          Recent Articles
        </h3>

        {recentArticles.length === 0 ? (
          <p className="text-gray-500">
            No articles found.
          </p>
        ) : (
          <div className="space-y-4">

            {recentArticles.map((article) => (
              <div
                key={article.id}
                className="flex items-center justify-between border-b pb-4"
              >
                <div>
                  <h4 className="font-semibold">
                    {article.title}
                  </h4>

                  <p className="text-sm text-gray-500">
                    {article.category} • {article.status}
                  </p>
                </div>

                <span className="text-sm text-gray-500">
                  {article.date}
                </span>
              </div>
            ))}

          </div>
        )}

      </div>

      {/* Latest Activity */}
      <div className="bg-white rounded-3xl shadow-sm border p-6">

        <h3 className="text-2xl font-bold mb-6">
          Latest Activity
        </h3>

        {recentArticles.length === 0 ? (
          <p className="text-gray-500">
            No activity found.
          </p>
        ) : (
          <div className="space-y-4">

            {recentArticles.map((article) => (
              <p key={article.id}>
                {article.status === "Published"
                  ? "✅ Published:"
                  : "📝 Draft:"}{" "}
                {article.title}
              </p>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}