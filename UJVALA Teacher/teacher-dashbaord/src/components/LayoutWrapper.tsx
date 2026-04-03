"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import SideNavBar from "@/components/SideNavBar";
import TopAppBar from "@/components/TopAppBar";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const { teacher, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !teacher && pathname !== "/login") {
      router.push("/login");
    }
  }, [teacher, isLoading, pathname, router]);

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-slate-50">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest">Loading...</p>
        </div>
      </div>
    );
  }

  if (pathname === "/login") {
    return <>{children}</>;
  }

  if (!teacher) return null;

  return (
    <>
      <SideNavBar />
      <div className="ml-64 flex-1 flex flex-col min-h-screen">
        <TopAppBar />
        <main className="flex-1">{children}</main>
      </div>
    </>
  );
}
