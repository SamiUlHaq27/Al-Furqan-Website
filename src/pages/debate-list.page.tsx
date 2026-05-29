import { NavLink } from "react-router-dom";
import { createSlug, PATHS } from "../utils"; // Adjust path as needed

// --- Minimal Dummy Data ---
const DEBATES_LIST = [
  {
    id: "debate-1",
    title: "Standardizing Weighted Voting for the Truth Ledger",
    category: "Civics & Policy",
    startedAt: "2025-06-12",
    participants: 15,
    status: "Active",
  },
  {
    id: "debate-2",
    title: "Ethical Boundaries of AI Web Scraping",
    category: "Technology & AI",
    startedAt: "2026-01-04",
    participants: 142,
    status: "Trending",
  },
  {
    id: "debate-3",
    title: "Universal Basic Income vs. Universal Basic Services",
    category: "Philosophy & Ethics",
    startedAt: "2026-03-15",
    participants: 89,
    status: "Active",
  },
  {
    id: "debate-4",
    title: "Phasing Out Combustion Engines by 2035",
    category: "Science & Health",
    startedAt: "2025-11-20",
    participants: 310,
    status: "Resolved",
  },
  {
    id: "debate-5",
    title: "The Viability of Asteroid Mining in the Next Decade",
    category: "Science & Health",
    startedAt: "2026-04-10",
    participants: 45,
    status: "Active",
  },
  {
    id: "debate-6",
    title: "Should Open Source Maintainers Be Legally Liable?",
    category: "Technology & AI",
    startedAt: "2026-05-01",
    participants: 210,
    status: "Trending",
  },
];

export function DebateDirectoryPage() {
  return (
    <div className="w-full animate-fade-in p-6 bg-gray-50 dark:bg-[#0a0a0a]">
      {/* Header, CTA, & Search Bar */}
      <div className="mb-10">
        {/* NEW: Flex container for Title and Button */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Debate Directory
          </h1>

          <NavLink
            to={PATHS.CREATE_DEBATE}
            className="inline-flex items-center justify-center px-5 py-2.5 bg-yellow-500 hover:bg-yellow-600 text-white dark:text-black rounded-xl shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.5"
                d="M12 4v16m8-8H4"
              />
            </svg>
            Start a Debate
          </NavLink>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-grow">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <svg
                className="h-5 w-5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <input
              type="text"
              placeholder="Search debates by title or keyword..."
              className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all outline-none shadow-sm"
            />
          </div>

          <select className="px-4 py-3.5 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-[#1a1a1a] text-gray-900 dark:text-white focus:ring-2 focus:ring-yellow-500 focus:border-transparent transition-all outline-none min-w-[180px] shadow-sm cursor-pointer">
            <option value="all">All Categories</option>
            <option value="tech">Technology & AI</option>
            <option value="civics">Civics & Policy</option>
            <option value="science">Science & Health</option>
            <option value="philosophy">Philosophy & Ethics</option>
          </select>
        </div>
      </div>

      {/* Grid Layout for Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {DEBATES_LIST.map((debate) => (
          <NavLink
            key={debate.id}
            to={`/debate/${createSlug(debate.title)}?id=${debate.id}`}
            className="flex flex-col h-full bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-6 hover:border-yellow-500 dark:hover:border-yellow-500 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group"
          >
            {/* Top Row: Badges */}
            <div className="flex items-center gap-2 mb-4">
              <span
                className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wide ${
                  debate.status === "Trending"
                    ? "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                    : debate.status === "Resolved"
                      ? "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400"
                      : "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                }`}
              >
                {debate.status}
              </span>
              <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-500 bg-yellow-50 dark:bg-yellow-900/10 px-2.5 py-1 rounded-full">
                {debate.category}
              </span>
            </div>

            {/* Title */}
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-yellow-500 transition-colors line-clamp-3">
              {debate.title}
            </h2>

            {/* Spacer pushes the footer to the bottom evenly across all cards */}
            <div className="flex-grow"></div>

            {/* Bottom Row: Meta Info */}
            <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-100 dark:border-gray-800/60 mt-4">
              <div className="flex items-center" title="Total Participants">
                <svg
                  className="w-4 h-4 mr-1.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                {debate.participants}
              </div>
              <div className="flex items-center" title="Date Started">
                <svg
                  className="w-4 h-4 mr-1.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
                {new Date(debate.startedAt).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </div>
            </div>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
