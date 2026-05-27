import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext } from "./theme.ctx";

export function ThemeContextProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, changeTheme] = useState<boolean>(
    localStorage.getItem("theme") === "true" ? true : false,
  );

  const switchTheme = () => {
    changeTheme(!isDarkMode);
  };

  useEffect(() => {
    const root = document.querySelector("html");
    if (isDarkMode) root?.classList?.add("dark");
    else root?.classList?.remove("dark", "light");
    localStorage.setItem("isDarkMode", `${isDarkMode}`);
  }, [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, switchTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
