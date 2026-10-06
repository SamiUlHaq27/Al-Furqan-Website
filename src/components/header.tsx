"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DarkModeBtn } from "./dark-mode.btn";
import { PATHS } from "../utils";

export function Header() {
  const pathname = usePathname();

  // Helper function to handle active link styling
  const navLinkStyle = (href: string) => {
    const isActive =
      href === PATHS.HOME ? pathname === href : pathname.startsWith(href);
    return `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? "text-yellow-500 bg-gray-100 dark:bg-gray-800"
        : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="shrink-0 flex items-center">
            <Link
              href="#"
              className="text-xl font-bold text-black dark:text-white flex items-center gap-2"
            >
              <Image
                src="/al-furqan-round-200x200.png"
                alt="MyApp Logo"
                className="w-8 h-8 object-contain"
              width={200}
                height={200}
              />
              <span>
                Al <span className="text-yellow-500">Furqan</span>
              </span>
            </Link>
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex space-x-4">
            <Link href={PATHS.HOME} className={navLinkStyle(PATHS.HOME)}>
              Home
            </Link>
            <Link href={PATHS.DEBATE_DIRECTORY}
              className={navLinkStyle(PATHS.DEBATE_DIRECTORY)}
            >
              Debates
            </Link>
          </nav>

          {/* Actions (Theme + Auth) */}
          <div className="flex items-center gap-4">
            <DarkModeBtn />

            <Link
              href="#"
              className="hidden md:inline-flex items-center justify-center button1"
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
