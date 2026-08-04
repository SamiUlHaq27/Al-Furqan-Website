import { useState, useEffect } from "react";
import { NavLink } from "react-router";
import { BASE_URL, createSlug, type DebateType } from "../utils";

export function DebatesHeroCarousal({ debates }: { debates: DebateType[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === debates.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? debates.length - 1 : prev - 1));
  };

  // Autoplay functionality: advances the slide every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    // Clears the interval when component unmounts or activeIndex changes (manual click)
    return () => clearInterval(interval);
  }, [activeIndex, debates.length]);

  if (!debates || debates.length === 0) return null;

  return (
    // h-[70vh] makes it take up 70% of the screen height. Adjust as needed (e.g., h-screen for 100%)
    <div className="relative w-full h-[70vh] min-h-125 bg-gray-900 overflow-hidden group">
      {/* --- Carousel Slides --- */}
      {debates.map((debate, index) => {
        // Fallback image if debate.imageUrl is missing
        const bgImage =
          debate.imageUrl ||
          (index % 2 == 0
            ? BASE_URL + "/images/debate-1.png"
            : BASE_URL + "/images/debate-2.png");

        return (
          <div
            key={debate.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === activeIndex
                ? "opacity-100 z-10"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image with slight zoom effect on active slide */}
            <div
              className={`absolute inset-0 bg-cover bg-center transition-transform duration-10000 ${
                index === activeIndex ? "scale-110" : "scale-100"
              }`}
              style={{ backgroundImage: `url('${bgImage}')` }}
            ></div>

            {/* Gradient Overlay for Text Readability */}
            <div className="absolute inset-0 bg-linear-to-r from-black/80 via-black/50 to-transparent"></div>
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent"></div>

            {/* Slide Content aligned to the left grid */}
            <div className="relative z-20 h-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <span className="text-sm font-semibold text-emerald-400 uppercase tracking-widest drop-shadow-md">
                  Featured Debate
                </span>
              </div>

              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-3xl leading-tight drop-shadow-lg">
                {debate.title}
              </h2>

              <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-2xl drop-shadow-md">
                Started on{" "}
                {new Date(debate.startedAt).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
                . Join the discussion and explore the timeline of events.
              </p>

              <div className="flex items-center gap-4">
                <NavLink
                  to={`/debate/${createSlug(debate.title)}?id=${debate.id}`}
                  className="px-8 py-3.5 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
                >
                  Explore Timeline
                </NavLink>
                <div className="text-gray-300 font-medium px-4">
                  {debate.events?.length || 0} Key Events
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* --- Slider Controls (Arrows) --- */}
      {/* Hidden by default, fade in on hover (group-hover) */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
        aria-label="Previous slide"
      >
        <svg
          className="w-6 h-6"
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
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/30 hover:bg-black/50 text-white backdrop-blur-sm border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500"
        aria-label="Next slide"
      >
        <svg
          className="w-6 h-6"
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

      {/* --- Slider Indicators (Bottom Dots) --- */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex space-x-3">
        {debates.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`h-2 rounded-full transition-all duration-500 ${
              index === activeIndex
                ? "w-8 bg-yellow-500"
                : "w-2 bg-white/50 hover:bg-white/80"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
}
