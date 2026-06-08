const STORAGE_KEY = "nextep_articles";

export const getArticles = () => {
  const articles = localStorage.getItem(
    STORAGE_KEY
  );

  return articles
    ? JSON.parse(articles)
    : [];
};

export const saveArticles = (
  articles
) => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(articles)
  );
};

export const incrementArticleView = (
  slug
) => {
  const articles = getArticles();

  const updatedArticles =
    articles.map((article) =>
      article.slug === slug
        ? {
            ...article,
            views:
              (article.views || 0) + 1,
          }
        : article
    );

  saveArticles(updatedArticles);

  return updatedArticles;
};