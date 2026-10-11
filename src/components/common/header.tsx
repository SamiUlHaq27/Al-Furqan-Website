"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PATHS } from "../../utils";
import { ThemeSwitcherBtn } from "./theme-switcher-btn";

export function Header() {
  const pathname = usePathname();

  // Helper function to handle active link styling
  const navLinkStyle = (href: string) => {
    const isActive =
      href === PATHS.HOME ? pathname === href : pathname.startsWith(href);
    return `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? "text-accent bg-surface-hover"
        : "text-secondary hover:text-primary hover:bg-surface-hover"
    }`;
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-base transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="shrink-0 flex items-center">
            <Link
              href="#"
              className="text-xl font-bold text-primary flex items-center gap-2"
            >
              <Image
                src="/al-furqan-round-200x200.png"
                alt="MyApp Logo"
                className="w-8 h-8 object-contain"
                width={200}
                height={200}
              />
              <span>
                Al <span className="text-accent">Furqan</span>
              </span>
            </Link>
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex space-x-4">
            <Link href={PATHS.HOME} className={navLinkStyle(PATHS.HOME)}>
              Home
            </Link>
            <Link
              href={PATHS.DEBATE_DIRECTORY}
              className={navLinkStyle(PATHS.DEBATE_DIRECTORY)}
            >
              Debates
            </Link>
          </nav>

          {/* Actions (Theme + Auth) */}
          <div className="flex items-center gap-4">
            <ThemeSwitcherBtn />

            <Link
              href={PATHS.LOGIN}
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
