"use client";

import { useTheme } from "next-themes";
import { useEffect, useState, useRef } from "react";

// 1. Define the visual representation (swatches) for each theme
const THEME_SWATCHES = [
  { id: "light", name: "Light", bg: "#f9fafb", accent: "#ffbf00" },
  { id: "dark", name: "Dark", bg: "#0a0a0a", accent: "#ffbf00" },
  { id: "ocean", name: "Ocean", bg: "#0f172a", accent: "#38bdf8" },
  { id: "solarized", name: "Solarized", bg: "#fdf6e3", accent: "#cb4b16" },
  { id: "system", name: "System", bg: "#e5e7eb", accent: "#9ca3af" },
];

export function ThemeSwitcherBtn() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handle clicking outside to close the Canva-style menu
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  if (!mounted) {
    // Skeleton placeholder to prevent layout shift
    return (
      <div className="w-9 h-9 rounded-full border-2 border-transparent"></div>
    );
  }

  // Find the currently active theme object to display on the main button
  const activeSwatch =
    THEME_SWATCHES.find((t) => t.id === theme) ||
    THEME_SWATCHES.find((t) => t.id === "system")!;

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      {/* THE MAIN SWATCH BUTTON */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-9 h-9 rounded-full shadow-sm flex items-center justify-center transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-base"
        style={{
          backgroundColor: activeSwatch.bg,
          border: `3px solid ${activeSwatch.accent}`,
        }}
        aria-label="Change theme color"
        title={`Current theme: ${activeSwatch.name}`}
      >
        {/* Subtle inner shadow/dot for extra polish */}
        <div
          className="rounded-full opacity-50"
          style={{ backgroundColor: activeSwatch.accent }}
        ></div>
      </button>

      {/* THE CANVA-STYLE COLOR POP-UP GRID */}
      {isOpen && (
        <div className="absolute right-0 mt-3 p-4 w-52 rounded-2xl shadow-xl bg-surface border border-subtle z-50 animate-fade-in">
          <div className="text-xs font-bold text-muted uppercase tracking-wider mb-3 px-1">
            Theme Colors
          </div>

          {/* Grid of colors */}
          <div className="flex flex-wrap gap-3">
            {THEME_SWATCHES.map((swatch) => {
              const isActive = theme === swatch.id;

              return (
                <button
                  key={swatch.id}
                  onClick={() => {
                    setTheme(swatch.id);
                    setIsOpen(false);
                  }}
                  className="relative w-8 h-8 rounded-full shadow-sm transition-transform hover:scale-110 flex items-center justify-center focus:outline-none"
                  style={{
                    backgroundColor: swatch.bg,
                    border: `2.5px solid ${swatch.accent}`,
                  }}
                  title={swatch.name}
                >
                  {/* Show a tiny checkmark if this is the active theme */}
                  {isActive && (
                    <svg
                      className="w-4 h-4 absolute inset-0 m-auto text-current"
                      style={{
                        color: swatch.accent,
                        filter: "drop-shadow(0px 1px 1px rgba(0,0,0,0.5))",
                      }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="3"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}

                  {/* Focus Ring when selected */}
                  {isActive && (
                    <span
                      className="absolute -inset-1.5 rounded-full border opacity-50"
                      style={{ borderColor: swatch.accent }}
                    ></span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
