import { Outlet } from "react-router";
import { Footer, Header } from "../components";

export function MainLayout() {
  return (
    <>
      {/* Header */}
      <Header />
      {/* Content */}
      <div className="dark:bg-white-250">
        <Outlet />
      </div>
      {/* Footer */}
      <Footer />
    </>
  );
}
