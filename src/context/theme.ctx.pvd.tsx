"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext } from "./theme.ctx";
import { WrappedLocalStorage } from "../utils/wrappers";

export function ThemeContextProvider({ children }: { children: ReactNode }) {
  // Start with `false` so server and client markup match, then sync with
  // localStorage after mount (the inline script in the root layout already
  // applied the `dark` class before paint, so there is no flash).
  const [isDarkMode, changeTheme] = useState<boolean>(false);
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    changeTheme(WrappedLocalStorage.get("theme") === "true");
    setHydrated(true);
  }, []);

  const switchTheme = () => {
    WrappedLocalStorage.set("theme", `${!isDarkMode}`);
    changeTheme(!isDarkMode);
  };

  useEffect(() => {
    if (!hydrated) return;
    const root = document.documentElement;
    if (isDarkMode) root.classList.add("dark");
    else root.classList.remove("dark", "light");
    localStorage.setItem("isDarkMode", `${isDarkMode}`);
  }, [isDarkMode, hydrated]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, switchTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
