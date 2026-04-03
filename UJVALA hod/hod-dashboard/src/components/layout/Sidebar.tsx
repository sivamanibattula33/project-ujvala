"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: "dashboard" },
  { name: "Attendance", href: "/attendance", icon: "calendar_today" },
  { name: "Performance", href: "/faculty", icon: "insights" },
  { name: "Analytics", href: "/analytics", icon: "analytics" },
  { name: "Assignments", href: "/assignments", icon: "assignment", badge: "New" },
  { name: "Queries", href: "/queries", icon: "chat_bubble_outline" },
  { name: "Notifications", href: "/notifications", icon: "notifications_none" },
  { name: "Reports", href: "/reports", icon: "description" },
  { name: "System Health", href: "/health", icon: "monitor_heart" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-64 z-50 bg-slate-50 dark:bg-slate-950 flex flex-col py-8 px-4 border-r-0 shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-y-auto">
      <div className="mb-10 px-2 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)] flex items-center justify-center text-white shadow-lg">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
        </div>
        <div>
          <h1 className="text-lg font-black text-blue-700 dark:text-blue-500 tracking-tighter leading-tight font-headline">Smart Campus</h1>
          <p className="text-[10px] font-semibold uppercase tracking-widest text-slate-400 mt-1">HOD Dashboard</p>
        </div>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center justify-between px-4 py-3 rounded-lg transition-colors font-medium relative group ${
                isActive
                  ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm font-semibold"
                  : "text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50"
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined" data-icon={item.icon} style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>{item.icon}</span>
                <span className="text-sm font-body">{item.name}</span>
              </div>
              {item.badge && (
                <span className="bg-[var(--color-primary)] text-white text-[10px] px-1.5 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-6 border-t border-slate-200/50 space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-300 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-lg transition-colors font-medium"
        >
          <span className="material-symbols-outlined" data-icon="settings">settings</span>
          <span className="text-sm">Settings</span>
        </Link>
        <Link
          href="/logout"
          className="flex items-center gap-3 px-4 py-3 text-red-500 dark:text-red-400 hover:text-red-600 dark:hover:text-red-300 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors font-medium"
        >
          <span className="material-symbols-outlined" data-icon="logout">logout</span>
          <span className="text-sm">Sign Out</span>
        </Link>
      </div>
    </aside>
  );
}
