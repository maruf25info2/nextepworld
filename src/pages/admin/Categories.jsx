import { useEffect, useState } from "react";
import {
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";

import {
  getCategories,
  saveCategories,
} from "../../data/categoryStorage";

export default function Categories() {
  const [categories, setCategories] =
    useState([]);

  useEffect(() => {
    setCategories(getCategories());
  }, []);

  const handleAddCategory = () => {
    const name = prompt(
      "Enter Category Name"
    );

    if (!name) return;

    const newCategory = {
      id: Date.now(),
      name,
      articles: 0,
    };

    const updatedCategories = [
      ...categories,
      newCategory,
    ];

    saveCategories(updatedCategories);
    setCategories(updatedCategories);
  };

  const handleEditCategory = (id) => {
    const category = categories.find(
      (item) => item.id === id
    );

    const newName = prompt(
      "Edit Category",
      category.name
    );

    if (!newName) return;

    const updatedCategories =
      categories.map((item) =>
        item.id === id
          ? {
              ...item,
              name: newName,
            }
          : item
      );

    saveCategories(updatedCategories);
    setCategories(updatedCategories);
  };

  const handleDeleteCategory = (id) => {
    const confirmDelete =
      window.confirm(
        "Delete this category?"
      );

    if (!confirmDelete) return;

    const updatedCategories =
      categories.filter(
        (item) => item.id !== id
      );

    saveCategories(updatedCategories);
    setCategories(updatedCategories);
  };

  return (
    <div>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <h2 className="text-3xl font-bold">
          Categories Management
        </h2>

        <button
          onClick={handleAddCategory}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-xl hover:bg-blue-700 transition"
        >
          <FaPlus />
          Add Category
        </button>

      </div>

      {/* Table */}
      <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-200">

        <div className="overflow-x-auto">

          <table className="w-full">

            <thead className="bg-slate-100">
              <tr>

                <th className="text-left p-4">
                  ID
                </th>

                <th className="text-left p-4">
                  Category
                </th>

                <th className="text-left p-4">
                  Articles
                </th>

                <th className="text-left p-4">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody>

              {categories.map(
                (category) => (
                  <tr
                    key={category.id}
                    className="border-t hover:bg-gray-50"
                  >
                    <td className="p-4">
                      {category.id}
                    </td>

                    <td className="p-4 font-medium">
                      {category.name}
                    </td>

                    <td className="p-4">
                      {category.articles}
                    </td>

                    <td className="p-4">
                      <div className="flex items-center gap-4">

                        <button
                          onClick={() =>
                            handleEditCategory(
                              category.id
                            )
                          }
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <FaEdit />
                        </button>

                        <button
                          onClick={() =>
                            handleDeleteCategory(
                              category.id
                            )
                          }
                          className="text-red-600 hover:text-red-800"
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

    </div>
  );
}