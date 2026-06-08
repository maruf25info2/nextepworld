export default function Newsletter() {
  return (
    <section className="py-20">
      <div className="bg-slate-950 text-white rounded-[40px] p-10 md:p-16 text-center">
        <h2 className="text-4xl font-bold">
          Stay Ahead Of The Trends
        </h2>

        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
          Subscribe to receive daily updates on
          technology, business, finance, sports,
          and innovation.
        </p>

        <div className="mt-8 flex flex-col md:flex-row gap-4 max-w-xl mx-auto">
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-4 rounded-xl bg-white text-black outline-none"
          />

          <button className="bg-blue-600 px-8 py-4 rounded-xl font-semibold">
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
}