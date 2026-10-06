import { Outlet } from "react-router";
import { Footer, Header } from "../components";

export function MainLayout() {
  return (
    <>
      {/* Header */}
      <Header />
      {/* Content */}
      <div className="dark:bg-black">
        <Outlet />
      </div>
      {/* Footer */}
      <Footer />
    </>
  );
}
