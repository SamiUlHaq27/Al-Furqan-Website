import { NavLink } from "react-router-dom";
import { DarkModeBtn } from "./dark-mode.btn"; // Adjust this path if needed

export function Header() {
  // Helper function to handle active link styling
  const navLinkStyle = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive
        ? "text-yellow-500 bg-gray-100 dark:bg-gray-800"
        : "text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white hover:bg-gray-50 dark:hover:bg-gray-800"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-[#0a0a0a] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="shrink-0 flex items-center">
            <NavLink
              to="#"
              className="text-xl font-bold text-black dark:text-white flex items-center gap-2"
            >
              <img
                src="/al-furqan-round-200x200.png"
                alt="MyApp Logo"
                className="w-8 h-8 object-contain"
              />
              <span>
                Al <span className="text-yellow-500">Furqan</span>
              </span>
            </NavLink>
          </div>

          {/* Navigation Links (Desktop) */}
          <nav className="hidden md:flex space-x-4">
            <NavLink to="#" className={navLinkStyle}>
              Home
            </NavLink>
            <NavLink to="#" className={navLinkStyle}>
              Debates
            </NavLink>
            <NavLink to="#" className={navLinkStyle}>
              Search
            </NavLink>
          </nav>

          {/* Actions (Theme + Auth) */}
          <div className="flex items-center gap-4">
            <DarkModeBtn />

            <NavLink
              to="#"
              className="hidden md:inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-yellow-500 hover:bg-yellow-600 dark:text-black transition-colors"
            >
              Sign In
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
}
