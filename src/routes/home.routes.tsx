import { Route, Routes } from "react-router";
import { HomeLayout } from "../layout/home.layout";
import Home from "../pages/home.page";

export function HomeRoutes() {
  return (
    <Routes>
      <Route element={<HomeLayout />}>
        <Route path="" element={<Home />} />
      </Route>
    </Routes>
  );
}
