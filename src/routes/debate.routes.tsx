import { Route, Routes } from "react-router";
import { MainLayout } from "../layout/main.layout";
import { CreateDebate } from "../features";
import { DebateDetailsPage, DebateDirectoryPage } from "../pages";

export function DebateRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path=":titleSlug" element={<DebateDetailsPage />} />
        <Route path="directory" element={<DebateDirectoryPage />} />
        <Route path="create" element={<CreateDebate />} />
      </Route>
    </Routes>
  );
}
