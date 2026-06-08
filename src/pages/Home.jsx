import { Link } from "react-router-dom";
import { getArticles } from "../data/articleStorage";

import TrendingNow from "../components/home/TrendingNow";
import Newsletter from "../components/home/Newsletter";
import BreakingNews from "../components/home/BreakingNews";
import HeroSlider from "../components/home/HeroSlider";
import FeaturedArticles from "../components/home/FeaturedArticles";
import LatestNews from "../components/home/LatestNews";
import MostRead from "../components/home/MostRead";
import EditorsPick from "../components/home/EditorsPick";
import CategorySection from "../components/home/CategorySection";

export default function Home() {
const articles = getArticles().filter(
  (article) => article.status === "Published"
);

const heroArticle = articles[0];

const trendingArticles = articles.slice(1, 6);
if (!heroArticle) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-20 text-center">
      <h1 className="text-4xl font-bold">
        No Articles Found
      </h1>

      <p className="text-gray-500 mt-4">
        Create your first article from Admin Panel.
      </p>
    </div>
  );
}
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">

      {/* Breaking News */}
      <BreakingNews />

      {/* Hero Slider */}
      <HeroSlider />

      {/* Dynamic Hero Section */}
      <section className="grid lg:grid-cols-3 gap-8">

        {/* Main Featured Story */}
        <div className="lg:col-span-2">
          <img
            src={heroArticle.image}
            alt={heroArticle.title}
            className="w-full h-[500px] object-cover rounded-3xl"
          />

          <div className="mt-6">
            <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              {heroArticle.category}
            </span>

            <h1 className="text-5xl font-bold mt-5 leading-tight">
              {heroArticle.title}
            </h1>

            <p className="mt-4 text-lg text-gray-600">
              {heroArticle.excerpt}
            </p>

            <Link
              to={`/article/${heroArticle.slug}`}
              className="inline-block mt-6 bg-slate-950 text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition"
            >
              Read Full Story
            </Link>
          </div>
        </div>

        {/* Trending Sidebar */}
        <div>
          <h3 className="text-2xl font-bold mb-6">
            Trending Now
          </h3>

          {trendingArticles.map((article) => (
            <Link
              key={article.id}
              to={`/article/${article.slug}`}
              className="flex gap-4 mb-5 pb-5 border-b border-gray-200"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-24 h-20 object-cover rounded-xl flex-shrink-0"
              />

              <div>
                <span className="text-blue-600 text-xs font-semibold">
                  {article.category}
                </span>

                <h4 className="font-bold mt-1">
                  {article.title}
                </h4>

                <p className="text-sm text-gray-500 mt-2">
                  {article.date}
                </p>
              </div>
            </Link>
          ))}
        </div>

      </section>

      {/* Featured Stories */}
      <FeaturedArticles />

      {/* Latest News */}
      <LatestNews />

      {/* Most Read */}
      <MostRead />

      {/* Editors Pick */}
      <EditorsPick />

      {/* Trending Articles */}
      <TrendingNow />

      {/* Dynamic Categories */}
      <CategorySection
        title="Technology"
        category="Technology"
      />

      <CategorySection
        title="Business"
        category="Business"
      />

      <CategorySection
        title="Finance"
        category="Finance"
      />

      <CategorySection
        title="Sports"
        category="Sports"
      />

      <CategorySection
        title="Entertainment"
        category="Entertainment"
      />

      <CategorySection
        title="Future"
        category="Future"
      />

      {/* Newsletter */}
      <Newsletter />

    </div>
  );
}