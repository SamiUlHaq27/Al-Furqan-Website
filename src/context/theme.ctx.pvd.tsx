import { useEffect, useState, type ReactNode } from "react";
import { ThemeContext } from "./theme.ctx";
import { WrappedLocalStorage } from "../utils/wrappers";

export function ThemeContextProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, changeTheme] = useState<boolean>(
    WrappedLocalStorage.get("theme") === "true" ? true : false,
  );

  const switchTheme = () => {
    WrappedLocalStorage.set("theme", `${!isDarkMode}`);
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
