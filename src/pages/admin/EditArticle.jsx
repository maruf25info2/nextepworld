import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";

import {
  getArticles,
  saveArticles,
} from "../../data/articleStorage";

import {
  updateCategoryCounts,
} from "../../data/categoryStorage";

export default function EditArticle() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category: "",
    status: "Published",
    image: "",
    excerpt: "",
    content: "",
    author: "",
    views: 0,
  });

  useEffect(() => {
    const articles = getArticles();

    const article = articles.find(
      (item) => item.id.toString() === id
    );

    if (article) {
      setFormData(article);
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "title") {
      const generatedSlug = value
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, "")
        .replace(/\s+/g, "-");

      setFormData({
        ...formData,
        title: value,
        slug: generatedSlug,
      });

      return;
    }

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const articles = getArticles();

    const updatedArticles = articles.map(
      (article) =>
        article.id.toString() === id
          ? {
              ...article,
              ...formData,
            }
          : article
    );

    saveArticles(updatedArticles);

    updateCategoryCounts(
      updatedArticles
    );

    alert("Article Updated Successfully");

    navigate("/admin/articles");
  };

  return (
    <div>
      <h2 className="text-3xl font-bold mb-8">
        Edit Article
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-3xl p-8 space-y-6"
      >
        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Article Title"
          value={formData.title}
          onChange={handleChange}
          className="w-full border rounded-xl px-5 py-4"
          required
        />

        {/* Slug */}
        <input
          type="text"
          name="slug"
          value={formData.slug}
          readOnly
          className="w-full border rounded-xl px-5 py-4 bg-gray-100"
        />

        {/* Category */}
        <select
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="w-full border rounded-xl px-5 py-4"
          required
        >
          <option value="Technology">
            Technology
          </option>

          <option value="Business">
            Business
          </option>

          <option value="Finance">
            Finance
          </option>

          <option value="Sports">
            Sports
          </option>

          <option value="Entertainment">
            Entertainment
          </option>

          <option value="Future">
            Future
          </option>
        </select>

        {/* Status */}
        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="w-full border rounded-xl px-5 py-4"
        >
          <option value="Published">
            Published
          </option>

          <option value="Draft">
            Draft
          </option>
        </select>

        {/* Featured Image */}
        <input
          type="text"
          name="image"
          placeholder="Featured Image URL"
          value={formData.image}
          onChange={handleChange}
          className="w-full border rounded-xl px-5 py-4"
          required
        />

        {/* Image Preview */}
        {formData.image && (
          <div className="border rounded-2xl overflow-hidden">
            <img
              src={formData.image}
              alt="Preview"
              className="w-full h-64 object-cover"
            />
          </div>
        )}

        {/* Excerpt */}
        <textarea
          rows="4"
          name="excerpt"
          placeholder="Short Excerpt"
          value={formData.excerpt}
          onChange={handleChange}
          className="w-full border rounded-xl px-5 py-4"
          required
        />

        {/* Rich Text Editor */}
<div>
  <label className="block font-semibold mb-3">
    Article Content
  </label>

  <CKEditor
    editor={ClassicEditor}
    data={formData.content}
    onChange={(event, editor) => {
      const data = editor.getData();

      setFormData({
        ...formData,
        content: data,
      });
    }}
  />
</div>

        {/* Author */}
        <input
          type="text"
          name="author"
          placeholder="Author Name"
          value={formData.author}
          onChange={handleChange}
          className="w-full border rounded-xl px-5 py-4 mt-12"
          required
        />

        {/* Update Button */}
        <button
          type="submit"
          className="bg-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-green-700 transition"
        >
          Update Article
        </button>
      </form>
    </div>
  );
}