export default function HeroSlider() {
  const slides = [
    {
      title: "The Future Of Artificial Intelligence",
      category: "Technology",
    },
    {
      title: "Stock Market Trends To Watch",
      category: "Finance",
    },
    {
      title: "Next Generation Robotics Revolution",
      category: "Future",
    },
  ];

  return (
    <section className="mb-16">
      <div className="grid md:grid-cols-3 gap-6">
        {slides.map((slide, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition"
          >
            <div className="h-56 bg-gray-200"></div>

            <div className="p-5">
              <span className="text-blue-600 text-sm font-semibold">
                {slide.category}
              </span>

              <h3 className="text-xl font-bold mt-2">
                {slide.title}
              </h3>

              <p className="text-gray-500 mt-3">
                Read the latest insights and updates.
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}