import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@/assets/styles/global.css";
import { ThemeContextProvider } from "@/context";

export const metadata: Metadata = {
  title: "Al Furqan",
  icons: { icon: "/al-furqan-round-50x50.png" },
};

// Applies the saved theme before first paint to avoid a light-mode flash.
// WrappedLocalStorage stores values JSON-encoded, so "true" is saved as "\"true\"".
const themeScript = `try{if(JSON.parse(localStorage.getItem("theme"))==="true"){document.documentElement.classList.add("dark")}}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeContextProvider>{children}</ThemeContextProvider>
      </body>
    </html>
  );
}
