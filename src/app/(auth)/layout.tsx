import type { ReactNode } from "react";
import { DarkModeBtn } from "@/components";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-black p-4 transition-colors duration-300 relative">
      {/* Header */}
      <div className="absolute top-4 right-4">
        <DarkModeBtn />
      </div>
      {/* Content */}
      {children}
    </div>
  );
}
