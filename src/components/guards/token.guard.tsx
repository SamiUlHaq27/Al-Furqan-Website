"use client";

import Cookies from "js-cookie";
import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { PATHS } from "@/utils";

export function TokenGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!Cookies.get("token")) {
      router.replace(`${PATHS.LOGIN}?from=${encodeURIComponent(pathname)}`);
    }
  }, [pathname, router]);

  return <>{children}</>;
}
