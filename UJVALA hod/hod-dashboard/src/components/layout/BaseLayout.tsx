import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function BaseLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] text-[var(--color-on-surface)] flex">
      <Sidebar />
      <div className="flex-1 flex flex-col ml-64 relative min-h-screen overflow-x-hidden">
        <Header />
        <main className="flex-1 pt-24 px-8 pb-12 z-0">
          {children}
        </main>
      </div>
    </div>
  );
}
