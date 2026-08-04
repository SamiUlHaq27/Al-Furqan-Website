import { Route, Routes } from "react-router";
import { MainLayout } from "../layout/main.layout";
import { HomePage } from "../pages";

export function HomeRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
