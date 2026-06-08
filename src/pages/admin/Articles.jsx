import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
  FaSearch,
} from "react-icons/fa";

import {
  getArticles,
  saveArticles,
} from "../../data/articleStorage";

export default function Articles() {
  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    setArticles(getArticles());
  }, []);

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this article?"
    );

    if (!confirmDelete) return;

    const updatedArticles = articles.filter(
      (article) => article.id !== id
    );

    saveArticles(updatedArticles);
    setArticles(updatedArticles);
  };

  const filteredArticles = articles.filter(
    (article) =>
      article.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      article.category
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div>

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <h2 className="text-3xl font-bold">
          Articles Management
        </h2>

        <Link
          to="/admin/articles/create"
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          <FaPlus />
          Add Article
        </Link>

      </div>

      {/* Search */}
      <div className="relative mb-6">
        <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

        <input
          type="text"
          placeholder="Search articles..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full bg-white border border-gray-200 rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Empty State */}
      {filteredArticles.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center">
          <h3 className="text-xl font-semibold">
            No Articles Found
          </h3>

          <p className="text-gray-500 mt-2">
            Create your first article.
          </p>
        </div>
      ) : (
        <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200">

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead className="bg-slate-100">
                <tr>
                  <th className="text-left p-4">
                    Title
                  </th>

                  <th className="text-left p-4">
                    Category
                  </th>

                  <th className="text-left p-4">
                    Status
                  </th>

                  <th className="text-left p-4">
                    Date
                  </th>

                  <th className="text-left p-4">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>

                {filteredArticles.map(
                  (article) => (
                    <tr
                      key={article.id}
                      className="border-t hover:bg-gray-50"
                    >
                      <td className="p-4 font-medium">
                        {article.title}
                      </td>

                      <td className="p-4">
                        {article.category}
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-3 py-1 rounded-full text-sm ${
                            article.status ===
                            "Published"
                              ? "bg-green-100 text-green-700"
                              : "bg-yellow-100 text-yellow-700"
                          }`}
                        >
                          {article.status}
                        </span>
                      </td>

                      <td className="p-4">
                        {article.date}
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-4">

                          <Link
                            to={`/admin/articles/edit/${article.id}`}
                            className="text-blue-600 hover:text-blue-800 transition"
                          >
                            <FaEdit />
                          </Link>

                          <button
                            onClick={() =>
                              handleDelete(
                                article.id
                              )
                            }
                            className="text-red-600 hover:text-red-800 transition"
                          >
                            <FaTrash />
                          </button>

                        </div>
                      </td>
                    </tr>
                  )
                )}

              </tbody>

            </table>

          </div>

        </div>
      )}

    </div>
  );
}