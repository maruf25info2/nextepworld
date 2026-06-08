export default function BreakingNews() {
  return (
    <div className="bg-red-600 text-white rounded-2xl mb-10 overflow-hidden">
      <div className="flex items-center">
        <div className="bg-black px-5 py-4 font-bold">
          BREAKING
        </div>

        <marquee
          className="py-4 font-medium"
          scrollamount="6"
        >
          OpenAI launches next-generation AI Agents •
          Tesla announces new battery breakthrough •
          Apple reveals future AI roadmap • Nvidia stock reaches new high
        </marquee>
      </div>
    </div>
  );
}