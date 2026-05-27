import { Outlet } from "react-router";
import "./assets/styles/global.css";
import { ThemeContextProvider } from "./context";

export default function App() {
  return (
    <ThemeContextProvider>
      <Outlet />
    </ThemeContextProvider>
  );
}
