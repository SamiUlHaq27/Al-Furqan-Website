import { Route, Routes } from "react-router";
import { HomeLayout } from "../layout/home.layout";
import { Home } from "../pages/home.page";
import { CreateDebate, DebateDetail } from "../features";
import { DebateList } from "../pages";

export function HomeRoutes() {
  return (
    <Routes>
      <Route element={<HomeLayout />}>
        <Route path="" element={<Home />} />
        <Route path="debate/:titleSlug" element={<DebateDetail />} />
        <Route path="debates" element={<DebateList />} />
        <Route path="create-debate" element={<CreateDebate />} />
      </Route>
    </Routes>
  );
}
