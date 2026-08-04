import { useRef } from "react";
import { NavLink } from "react-router";
import { BASE_URL, createSlug, type DebateType } from "../utils";

export function DebatesCardsCarousel({ debates }: { debates: DebateType[] }) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.offsetWidth;
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-full max-w-7xl mx-auto py-8 px-6 md:px-12 group  dark:bg-[#0a0a0a]">
      {/* Header and Controls */}
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Trending Debates
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Click to view full evidence logs and timelines.
          </p>
        </div>

        {/* Desktop Arrow Controls */}
        <div className="hidden md:flex gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-full bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-yellow-500 hover:border-yellow-500 transition-colors shadow-sm"
            aria-label="Scroll left"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-full bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-yellow-500 hover:border-yellow-500 transition-colors shadow-sm"
            aria-label="Scroll right"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Scrollable Carousel Track */}
      <div
        ref={scrollContainerRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none"
      >
        {debates.map((debate, index) => (
          <div
            key={debate.id}
            className="snap-start shrink-0 w-[85%] md:w-[45%] lg:w-[30%]"
          >
            <NavLink
              to={`/debate/${createSlug(debate.title)}?id=${debate.id}`}
              // Added overflow-hidden and group/card for hover effects
              className="relative flex flex-col h-full rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 hover:border-yellow-500 dark:hover:border-yellow-500 hover:-translate-y-1 hover:shadow-md transition-all duration-300 overflow-hidden group/card"
            >
              {/* The Background Image */}
              {/* Replace the URL with your actual image source from the debate data, e.g., debate.imageUrl */}
              <div
                className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-500 group-hover/card:scale-110"
                style={{
                  backgroundImage: `url('${
                    debate?.imageUrl ||
                    (index % 2 == 0
                      ? BASE_URL + "/images/debate-1.png"
                      : BASE_URL + "/images/debate-2.png")
                  }')`,
                }}
              ></div>

              {/* The Gradient Overlay (Makes text readable over the image) */}
              <div className="absolute inset-0 z-0 bg-linear-to-t from-black/90 via-black/60 to-black/30"></div>

              {/* Content Layer (Make sure z-index is above the background, changed text to white to contrast with dark overlay) */}
              <div className="relative z-10 flex flex-col h-full p-6">
                {/* Status Badge */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </span>
                  <span className="text-xs font-medium text-emerald-400 uppercase tracking-wider shadow-sm">
                    Active
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 line-clamp-2 group-hover/card:text-yellow-400 transition-colors">
                  {debate.title}
                </h3>

                {/* Started Date */}
                <p className="text-sm text-gray-300 mb-6">
                  Started{" "}
                  {new Date(debate.startedAt).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </p>

                {/* Basic Stats at the bottom */}
                <div className="mt-auto pt-4 border-t border-white/20 flex justify-between items-center text-sm text-gray-300">
                  <div className="flex items-center gap-1.5">
                    <svg
                      className="w-4 h-4 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{debate.events?.length || 0} Events</span>
                  </div>

                  <div className="flex items-center gap-1 text-yellow-400 font-medium opacity-0 group-hover/card:opacity-100 transition-opacity transform -translate-x-2.5 group-hover/card:translate-x-0 duration-300">
                    Read More
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </NavLink>
          </div>
        ))}
      </div>
    </div>
  );
}
