export default function Contact() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">

      <h1 className="text-5xl font-bold">
        Contact Us
      </h1>

      <p className="text-gray-600 mt-4">
        We'd love to hear from you.
      </p>

      <form className="mt-10 space-y-5">

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border border-gray-300 rounded-xl px-5 py-4"
        />

        <input
          type="email"
          placeholder="Email Address"
          className="w-full border border-gray-300 rounded-xl px-5 py-4"
        />

        <textarea
          rows="6"
          placeholder="Message"
          className="w-full border border-gray-300 rounded-xl px-5 py-4"
        ></textarea>

        <button
          type="submit"
          className="bg-blue-600 text-white px-8 py-4 rounded-xl"
        >
          Send Message
        </button>

      </form>

    </div>
  );
}