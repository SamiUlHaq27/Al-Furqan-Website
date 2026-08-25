import { Route, Routes } from "react-router";
import { MainLayout } from "../layout/main.layout";
import { DebateDetailsPage, DebateDirectoryPage } from "../pages";
import CreateDebate from "../pages/create-debate.page";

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
