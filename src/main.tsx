import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App";
import { AuthRoutes, DebateRoutes, HomeRoutes } from "./routes";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<App />}>
          <Route path="/*" element={<HomeRoutes />} />
          <Route path="auth/*" element={<AuthRoutes />} />
          <Route path="debate/*" element={<DebateRoutes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
