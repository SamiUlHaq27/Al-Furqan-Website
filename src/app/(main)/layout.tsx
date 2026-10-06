import type { ReactNode } from "react";
import { Footer, Header } from "@/components";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Header */}
      <Header />
      {/* Content */}
      <div className="dark:bg-black">{children}</div>
      {/* Footer */}
      <Footer />
    </>
  );
}
