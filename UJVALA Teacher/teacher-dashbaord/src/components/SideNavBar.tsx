"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";

export default function SideNavBar() {
  const pathname = usePathname();
  const { teacher } = useAuth();
  const isHOD = teacher?.role === "HOD";

  let navItems = [
    { name: "Dashboard", href: "/", icon: "dashboard" },
    { name: "Attendance", href: "/attendance", icon: "calendar_today" },
    { name: "Performance", href: "/performance", icon: "insights" },
    { name: "Analytics", href: "/analytics", icon: "analytics" },
    { name: "Assignments", href: "/assignments", icon: "assignment" },
    { name: "Queries", href: "/queries", icon: "question_answer" },
    { name: "Syllabus", href: "/syllabus", icon: "book" },
    { name: "Notifications", href: "/notifications", icon: "notifications" },
  ];

  if (isHOD) {
    navItems = [
      { name: "HOD Overview", href: "/", icon: "dashboard" },
      { name: "Master Timetable", href: "/timetable", icon: "event_note" },
      { name: "OD Approvals", href: "/approvals", icon: "fact_check" },
      { name: "Gallery Control", href: "/gallery-admin", icon: "photo_library" },
      { name: "Hall of Fame", href: "/hall-of-fame", icon: "military_tech" },
      { name: "Faculty Staff", href: "/faculty", icon: "group" },
      { name: "All Queries", href: "/queries", icon: "forum" },
      { name: "Syllabus Tracking", href: "/syllabus", icon: "book" },
    ];
  }

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 overflow-y-auto bg-slate-50 dark:bg-slate-950 flex flex-col gap-2 p-4 border-r border-slate-200 dark:border-slate-800 z-50">
      <div className="flex items-center gap-3 mb-8 px-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white shadow-sm ${isHOD ? "bg-amber-600" : "bg-primary-container"}`}>
          <span
            className="material-symbols-outlined"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            {isHOD ? "account_balance" : "school"}
          </span>
        </div>
        <div>
          <h2 className={`text-lg font-extrabold font-headline leading-tight ${isHOD ? "text-amber-700 dark:text-amber-500" : "text-blue-700 dark:text-blue-400"}`}>
            {isHOD ? "HOD Central" : "Teacher Hub"}
          </h2>
          <p className="text-[10px] uppercase tracking-widest text-slate-500 font-bold">
            Smart Campus Admin
          </p>
        </div>
      </div>
      <nav className="flex-1 flex flex-col gap-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-3 font-headline text-sm tracking-wide ${
                isActive
                  ? isHOD 
                    ? "bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 font-bold shadow-sm"
                    : "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 font-bold shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50 font-medium scale-100 hover:translate-x-1 duration-200"
              }`}
            >
              <span
                className="material-symbols-outlined text-lg"
                style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}
              >
                {item.icon}
              </span>
              {item.name}
            </Link>
          );
        })}
      </nav>

      {/* Footer System Status */}
      <div className="mt-8 pt-4 border-t border-slate-200 dark:border-slate-800">
        <div className="px-4 py-2 flex items-center gap-2">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 bg-emerald-400"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
            System Online
          </span>
        </div>
        <p className="px-4 text-[10px] text-slate-400 mt-1">v2.1.0 • Ujvala</p>
      </div>
    </aside>
  );
}
