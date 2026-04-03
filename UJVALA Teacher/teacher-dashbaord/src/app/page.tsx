"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import Link from "next/link";
import HODOverview from "@/components/HODOverview";

interface DashboardStats {
  totalStudents: number;
  pendingQueries: number;
  activeAssignments: number;
  atRiskCount: number;
  averageCgpa: string;
  passRate: number;
}

export default function DashboardPage() {
  const { teacher } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [todayAttendance, setTodayAttendance] = useState<{ present: number; total: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

  const getLocalDateString = () => {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
  };

  if (teacher?.role === "HOD") {
    return <HODOverview />;
  }

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const todayString = getLocalDateString();
        const [analyticsRes, attendanceRes, assignmentsRes, queriesRes] = await Promise.all([
          fetch(`${API}/teacher/analytics`),
          fetch(`${API}/teacher/attendance?date=${todayString}`),
          fetch(`${API}/assignments`),
          fetch(`${API}/queries`),
        ]);

        const analyticsData = await analyticsRes.json();
        const attendanceData = await attendanceRes.json();
        const assignmentsData = await assignmentsRes.json();
        const queriesData = await queriesRes.json();

        const analytics = analyticsData.success ? analyticsData.data : null;
        const attendance = attendanceData.success ? attendanceData.stats : null;
        const assignments = assignmentsData.success ? assignmentsData.data : [];
        const queries = queriesData.success ? queriesData.data : [];

        setStats({
          totalStudents: analytics?.totalStudents || 0,
          pendingQueries: queries.filter((q: { status: string }) => q.status === "PENDING").length,
          activeAssignments: assignments.filter((a: { status: string }) => a.status === "ACTIVE").length,
          atRiskCount: analytics?.atRiskCount || 0,
          averageCgpa: analytics?.averageCgpa || "0.00",
          passRate: analytics?.passRate || 0,
        });
        setTodayAttendance(attendance ? { present: attendance.present, total: attendance.total } : null);
      } catch (err) {
        console.error("Dashboard fetch failed", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, [API]);

  const quickActions = [
    { label: "Take Attendance", href: "/attendance", icon: "calendar_today", color: "from-blue-500 to-indigo-500" },
    { label: "View Performance", href: "/performance", icon: "insights", color: "from-emerald-500 to-teal-500" },
    { label: "Answer Queries", href: "/queries", icon: "question_answer", color: "from-amber-500 to-orange-500" },
    { label: "New Assignment", href: "/assignments", icon: "add_task", color: "from-purple-500 to-violet-500" },
  ];

  const statCards = [
    {
      label: "Total Students",
      value: stats?.totalStudents || 0,
      icon: "groups",
      color: "text-blue-600",
      bg: "bg-blue-50",
      href: "/performance",
    },
    {
      label: "Today's Attendance",
      value: todayAttendance ? `${todayAttendance.present}/${todayAttendance.total}` : "—",
      icon: "event_available",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      href: "/attendance",
    },
    {
      label: "Pending Queries",
      value: stats?.pendingQueries || 0,
      icon: "pending",
      color: "text-amber-600",
      bg: "bg-amber-50",
      href: "/queries",
    },
    {
      label: "Active Assignments",
      value: stats?.activeAssignments || 0,
      icon: "assignment",
      color: "text-purple-600",
      bg: "bg-purple-50",
      href: "/assignments",
    },
    {
      label: "Class Avg. CGPA",
      value: stats?.averageCgpa || "—",
      icon: "grade",
      color: "text-indigo-600",
      bg: "bg-indigo-50",
      href: "/analytics",
    },
    {
      label: "At-Risk Students",
      value: stats?.atRiskCount || 0,
      icon: "person_alert",
      color: "text-red-500",
      bg: "bg-red-50",
      href: "/performance",
    },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 17) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Welcome Banner */}
      <div className="relative bg-gradient-to-br from-blue-600 via-indigo-600 to-blue-800 rounded-3xl p-8 overflow-hidden text-white shadow-xl">
        {/* Background decorations */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -mr-16 -mt-16" />
        <div className="absolute bottom-0 left-32 w-48 h-48 bg-white/5 rounded-full -mb-12" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-blue-200 text-sm font-bold uppercase tracking-widest mb-1">{getGreeting()}</p>
            <h1 className="text-3xl font-extrabold font-headline tracking-tight">
              {teacher?.name || "Faculty"}
            </h1>
            <p className="text-blue-200 mt-1 font-medium">
              {teacher?.role === "HOD" ? "Head of Department" : teacher?.department || "Computer Science & Engineering"}
            </p>
            <div className="flex items-center gap-2 mt-3">
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full">
                {new Date().toLocaleDateString("en-IN", { weekday: "long", month: "long", day: "numeric", year: "numeric" })}
              </span>
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${teacher?.role === "HOD" ? "bg-amber-400/30 text-amber-200" : "bg-emerald-400/30 text-emerald-200"}`}>
                {teacher?.role || "TEACHER"}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {stats && !loading && (
              <div className="bg-white/10 backdrop-blur rounded-2xl px-6 py-4 text-center">
                <p className="text-3xl font-extrabold">{stats.passRate}%</p>
                <p className="text-blue-200 text-xs font-bold uppercase tracking-wider mt-1">Class Pass Rate</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statCards.map(card => (
          <Link key={card.label} href={card.href}>
            <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 cursor-pointer hover:shadow-md hover:-translate-y-0.5 transition-all group">
              <div className={`w-10 h-10 rounded-xl ${card.bg} flex items-center justify-center ${card.color} mb-3`}>
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {card.icon}
                </span>
              </div>
              {loading ? (
                <div className="h-7 w-12 bg-slate-100 rounded animate-pulse mb-1" />
              ) : (
                <p className={`text-2xl font-extrabold ${card.color}`}>{card.value}</p>
              )}
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-tight mt-0.5">
                {card.label}
              </p>
            </div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map(action => (
            <Link key={action.label} href={action.href}>
              <div className={`bg-gradient-to-br ${action.color} rounded-2xl p-5 text-white cursor-pointer hover:shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-all`}>
                <span className="material-symbols-outlined text-3xl mb-3 block" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {action.icon}
                </span>
                <p className="font-bold text-sm">{action.label}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Attendance Summary */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-on-surface">Today&apos;s Attendance</h3>
            <Link href="/attendance">
              <span className="text-xs font-bold text-primary hover:underline">View All →</span>
            </Link>
          </div>
          {todayAttendance ? (
            <>
              <div className="flex items-center gap-4 mb-4">
                <div className="text-4xl font-extrabold text-on-surface">
                  {todayAttendance.total > 0
                    ? Math.round((todayAttendance.present / todayAttendance.total) * 100)
                    : 0}%
                </div>
                <div>
                  <p className="text-sm font-bold text-emerald-600">{todayAttendance.present} Present</p>
                  <p className="text-sm font-bold text-slate-400">{todayAttendance.total} Total</p>
                </div>
              </div>
              <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all"
                  style={{ width: `${todayAttendance.total > 0 ? (todayAttendance.present / todayAttendance.total) * 100 : 0}%` }}
                />
              </div>
            </>
          ) : (
            <p className="text-slate-400 text-sm">No attendance records yet for today.</p>
          )}
        </div>

        {/* System Status */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
          <h3 className="font-bold text-on-surface mb-4">System Status</h3>
          <div className="space-y-3">
            {[
              { label: "Backend API", ok: !loading && stats !== null },
              { label: "Database Connection", ok: !loading && (stats?.totalStudents || 0) > 0 },
              { label: "Faculty Session", ok: !!teacher },
              { label: "Student Records", ok: !loading && (stats?.totalStudents || 0) > 0 },
            ].map(item => (
              <div key={item.label} className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600">{item.label}</span>
                <span className={`flex items-center gap-1.5 text-xs font-bold ${item.ok ? "text-emerald-600" : "text-red-500"}`}>
                  <span className={`w-2 h-2 rounded-full ${item.ok ? "bg-emerald-500 animate-pulse" : "bg-red-400"}`} />
                  {item.ok ? "Online" : "Offline"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
