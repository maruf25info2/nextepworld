export default function BusinessSection() {
  return (
    <section className="py-16">
      <h2 className="text-4xl font-bold mb-8">
        Business & Finance
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[1, 2, 3, 4].map((item) => (
          <div
            key={item}
            className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-lg transition"
          >
            <div className="h-52 bg-gray-200"></div>

            <div className="p-5">
              <span className="text-green-600 text-sm font-semibold">
                Finance
              </span>

              <h3 className="font-bold text-lg mt-2">
                Market Update Story #{item}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}