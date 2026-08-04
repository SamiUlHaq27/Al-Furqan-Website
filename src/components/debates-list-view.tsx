import { useState } from "react";
import type { DebateType } from "../utils";

export function DebatesListView({ debates }: { debates: DebateType[] }) {
  const [activeDebate, setActiveDebate] = useState(debates[0]);

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12 h-screen flex flex-col bg-gray-50 dark:bg-[#0a0a0a]">
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Trending Debates
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Click to view full evidence logs and timelines.
          </p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row 2 flex-1 min-h-0 rounded-3xl shadow-sm border border-gray-200 dark:border-gray-800">
        {/* Left Column: Navigation / Master List */}
        <div className="w-full lg:w-1/3 flex flex-col gap-3 overflow-y-auto p-2 pb-6 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
          {debates.map((debate) => (
            <button
              key={debate.id}
              onClick={() => setActiveDebate(debate)}
              className={`text-left p-5 rounded-2xl transition-all duration-200 border-2 shrink-0 ${
                activeDebate.id === debate.id
                  ? "bg-white dark:bg-gray-800 border-blue-500 shadow-md"
                  : "bg-transparent border-transparent hover:bg-gray-200 dark:hover:bg-gray-800/50 hover:border-gray-300 dark:hover:border-gray-700"
              }`}
            >
              <h3
                className={`font-semibold text-lg ${
                  activeDebate.id === debate.id
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-900 dark:text-gray-100"
                }`}
              >
                {debate.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Started:{" "}
                {new Date(debate.startedAt).toLocaleDateString("en-US", {
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </button>
          ))}
        </div>

        {/* Right Column: Active Timeline Detail */}
        <div className="w-full lg:w-2/3 bg-white dark:bg-gray-900 rounded-3xl p-6 md:p-10 shadow-sm border border-gray-200 dark:border-gray-800 overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] scrollbar-none">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
            {activeDebate.title} Timeline
          </h2>

          <div>
            {activeDebate.events.map((evt, index) => (
              <div key={evt.id} className="relative flex gap-5 pb-10 last:pb-0">
                {/* 1. THE LINE */}
                {index !== activeDebate.events.length - 1 && (
                  <div className="absolute top-10 bottom-0 left-5 -ml-px w-0.5 bg-gray-200 dark:bg-gray-800"></div>
                )}

                {/* 2. THE ICON */}
                <div className="relative z-10 shrink-0">
                  {/* Note: changed bg-opacity-15 to bg-opacity-20 (15 is not a default Tailwind class) and added forced SVG styling */}
                  <div
                    className={`flex items-center justify-center w-10 h-10 rounded-full ${evt.colorBg} bg-opacity-20 dark:bg-opacity-20 ${evt.colorText}`}
                  >
                    <span className="flex text-white items-center justify-center w-5 h-5 [&>svg]:w-5 [&>svg]:h-5 [&>svg]:fill-current">
                      {evt.icon}
                    </span>
                  </div>
                </div>

                {/* 3. THE TEXT */}
                <div className="flex-1 pt-1.5">
                  <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                    {evt.date}
                  </span>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mt-1">
                    {evt.title}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300 mt-2 leading-relaxed">
                    {evt.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
