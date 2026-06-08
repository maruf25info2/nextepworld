const STORAGE_KEY =
  "nextep_categories";

export const getCategories = () => {
  const categories =
    localStorage.getItem(STORAGE_KEY);

  return categories
    ? JSON.parse(categories)
    : [];
};

export const saveCategories = (
  categories
) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(categories)
  );
};

export const updateCategoryCounts = (
  articles
) => {
  const categories =
    getCategories();

  const updatedCategories =
    categories.map((category) => ({
      ...category,
      articles: articles.filter(
        (article) =>
          article.category ===
          category.name
      ).length,
    }));

  saveCategories(updatedCategories);

  return updatedCategories;
};