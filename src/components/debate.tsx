import { NavLink } from "react-router-dom";
import { createSlug } from "../utils"; // Adjust path as needed
import type { DebateType } from "../utils";
import { Fragment } from "react/jsx-runtime";

export function Debate({ debate }: { debate: DebateType }) {
  return (
    // 1. Reverted back to a standard <div> instead of a <NavLink>
    <div
      key={debate.id}
      className="bg-white dark:bg-[#1a1a1a] rounded-2xl shadow-sm border border-gray-200 dark:border-gray-800 p-8 transition-colors duration-300"
    >
      {/* 2. Header Section with Flexbox for the new button */}
      <div className="mb-24 flex flex-col md:flex-row md:items-start justify-between gap-6">
        {/* Left Side: Title and Date */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            {debate.title}
          </h2>
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
            <svg
              className="w-4 h-4 mr-2"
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
            Started on{" "}
            {new Date(debate.startedAt).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </div>
        </div>

        {/* 3. Right Side: The dedicated Action Button */}
        <NavLink
          to={`/debate/${createSlug(debate.title)}?id=${debate.id}`}
          className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-sm font-medium rounded-lg text-white dark:text-black bg-yellow-500 hover:bg-yellow-600 transition-colors shadow-sm whitespace-nowrap"
        >
          View Full Debate
          <svg
            className="w-4 h-4 ml-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </NavLink>
      </div>

      {/* ... The rest of your Timeline Wrapper stays exactly the same here ... */}
      <div className="w-full overflow-x-auto py-8 hide-scrollbar">
        <div className="relative w-max px-12">
          {/* The continuous central line - stretches perfectly along with the w-max width */}
          <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-gray-300 dark:bg-gray-700 rounded-full z-0"></div>

          {/* 2. FIXED: Changed auto-cols-fr to auto-cols-[200px] */}
          <div className="grid grid-rows-[1fr_auto_1fr] grid-flow-col auto-cols-[200px] relative z-10">
            {debate.events.map((event, index) => {
              const isTop = index % 2 === 0;

              return (
                <Fragment key={index}>
                  {/* --- ROW 1: TOP TEXT --- */}
                  <div className="flex flex-col justify-end items-center text-center px-2 pb-6">
                    {isTop && (
                      <>
                        <h3
                          className={`text-xl font-bold mb-1 ${event.colorText}`}
                        >
                          {event.date}
                        </h3>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-200">
                          {event.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed max-w-[160px]">
                          {event.description}
                        </p>
                      </>
                    )}
                  </div>

                  {/* --- ROW 2: MIDDLE ICON --- */}
                  <div className="flex justify-center items-center">
                    <div
                      className={`w-12 h-12 rounded-full flex items-center justify-center text-white shadow-lg border-4 border-white dark:border-[#1a1a1a] transition-transform hover:scale-110 cursor-pointer ${event.colorBg}`}
                    >
                      {event.icon}
                    </div>
                  </div>

                  {/* --- ROW 3: BOTTOM TEXT --- */}
                  <div className="flex flex-col justify-start items-center text-center px-2 pt-6">
                    {!isTop && (
                      <>
                        <h3
                          className={`text-xl font-bold mb-1 ${event.colorText}`}
                        >
                          {event.date}
                        </h3>
                        <h4 className="text-sm font-semibold text-gray-900 dark:text-gray-200">
                          {event.title}
                        </h4>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed max-w-[160px]">
                          {event.description}
                        </p>
                      </>
                    )}
                  </div>
                </Fragment>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
