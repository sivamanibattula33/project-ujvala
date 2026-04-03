"use client";

import { useState, useEffect } from "react";

interface Notification {
  id: string;
  type: "CRITICAL" | "WARNING" | "INFO";
  title: string;
  message: string;
  createdAt: string;
  isRead: boolean;
}

const TYPE_CONFIG = {
  CRITICAL: { icon: "report", color: "text-error", bg: "bg-error/10", bar: "bg-error", badge: "bg-error/10 text-error" },
  WARNING: { icon: "assignment_late", color: "text-amber-600", bg: "bg-amber-50", bar: "bg-amber-500", badge: "bg-amber-100 text-amber-700" },
  INFO: { icon: "info", color: "text-primary", bg: "bg-primary/10", bar: "bg-primary", badge: "bg-primary/10 text-primary" },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);

  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

  useEffect(() => {
    fetch(`${API}/teacher/notifications`)
      .then(r => r.json())
      .then(json => { if (json.success) setNotifications(json.data); })
      .catch(err => console.error("Failed to fetch notifications", err))
      .finally(() => setLoading(false));
  }, [API]);

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const counts = {
    CRITICAL: notifications.filter(n => n.type === "CRITICAL").length,
    WARNING: notifications.filter(n => n.type === "WARNING").length,
    INFO: notifications.filter(n => n.type === "INFO").length,
  };

  return (
    <div className="p-8 max-w-5xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
        <div>
          <h1 className="text-3xl font-extrabold font-headline tracking-tight text-on-surface">
            Alerts & Notifications
          </h1>
          <p className="text-slate-500 mt-1">Live system alerts generated from real student data</p>
        </div>
        <button
          onClick={markAllRead}
          className="px-5 py-2.5 rounded-xl bg-white shadow-sm hover:shadow-md transition-all text-sm font-bold text-slate-700 flex items-center gap-2 border border-slate-100"
        >
          <span className="material-symbols-outlined text-lg">done_all</span>
          Mark All as Read
        </button>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {(["CRITICAL", "WARNING", "INFO"] as const).map(type => {
          const cfg = TYPE_CONFIG[type];
          return (
            <div key={type} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-4">
              <div className={`w-12 h-12 rounded-2xl ${cfg.bg} flex items-center justify-center ${cfg.color}`}>
                <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {cfg.icon}
                </span>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{type}</p>
                <p className="text-3xl font-extrabold text-on-surface">{counts[type].toString().padStart(2, "0")}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {loading ? (
          <div className="py-20 text-center animate-pulse text-slate-400 font-medium">
            Analyzing live database activity...
          </div>
        ) : notifications.length === 0 ? (
          <div className="py-20 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mb-4">
              <span className="material-symbols-outlined text-4xl text-emerald-400">check_circle</span>
            </div>
            <h3 className="text-xl font-bold text-on-surface mb-2">All Clear!</h3>
            <p className="text-slate-400">No alerts or issues detected in the system right now.</p>
          </div>
        ) : (
          notifications.map(notif => {
            const cfg = TYPE_CONFIG[notif.type];
            return (
              <div
                key={notif.id}
                className={`group relative bg-white hover:bg-slate-50 transition-all duration-200 rounded-2xl shadow-sm border border-slate-100 overflow-hidden ${notif.isRead ? "opacity-70" : ""}`}
              >
                <div className={`absolute left-0 top-0 bottom-0 w-1 ${cfg.bar}`} />
                <div className="flex items-start gap-5 p-5 pl-6">
                  <div className={`w-11 h-11 rounded-2xl ${cfg.bg} flex items-center justify-center ${cfg.color} shrink-0 mt-0.5`}>
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {cfg.icon}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${cfg.badge}`}>
                        {notif.type}
                      </span>
                      {!notif.isRead && (
                        <span className="w-2 h-2 bg-primary rounded-full" />
                      )}
                      <span className="text-[10px] text-slate-400 ml-auto">
                        {new Date(notif.createdAt).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-on-surface leading-snug">{notif.title}</h4>
                    <p className="text-sm text-slate-500 mt-1 leading-relaxed">{notif.message}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 py-6 text-center text-slate-400 text-sm border-t border-slate-100">
        <p>Smart Campus Systems · Teacher Portal · All alerts are auto-generated from live data</p>
      </footer>
    </div>
  );
}
