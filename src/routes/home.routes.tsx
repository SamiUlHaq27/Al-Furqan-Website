import { Route, Routes } from "react-router";
import { HomeLayout } from "../layout/home.layout";
import { Home } from "../pages/home.page";
import { DebateDetail } from "../features";

export function HomeRoutes() {
  return (
    <Routes>
      <Route element={<HomeLayout />}>
        <Route path="" element={<Home />} />
        <Route path="debate/:titleSlug" element={<DebateDetail />} />
      </Route>
    </Routes>
  );
}
