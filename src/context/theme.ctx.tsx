"use client";

import { createContext } from "react";

export interface ThemeContextType {
  isDarkMode: boolean;
  switchTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextType>({
  isDarkMode: false,
  switchTheme: () => {},
});
