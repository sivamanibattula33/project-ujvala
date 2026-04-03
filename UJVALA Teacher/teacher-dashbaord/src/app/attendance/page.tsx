"use client";

import { useState, useEffect, useCallback } from "react";

interface AttendanceRecord {
  studentId: string;
  name: string;
  rollNumber: string;
  section: string;
  status: "PRESENT" | "ABSENT" | "ON_DUTY" | "LATENCY_EXCUSED" | "NO_RECORD";
}

interface AttendanceStats {
  present: number;
  absent: number;
  onDuty: number;
  noRecord: number;
  total: number;
}

const STATUS_CONFIG = {
  PRESENT: { label: "Present", color: "bg-emerald-100 text-emerald-700", dot: "bg-emerald-500" },
  ABSENT: { label: "Absent", color: "bg-red-100 text-red-700", dot: "bg-red-500" },
  ON_DUTY: { label: "On Duty", color: "bg-blue-100 text-blue-700", dot: "bg-blue-500" },
  LATENCY_EXCUSED: { label: "Excused", color: "bg-amber-100 text-amber-700", dot: "bg-amber-500" },
  NO_RECORD: { label: "No Record", color: "bg-slate-100 text-slate-500", dot: "bg-slate-400" },
};

export default function AttendancePage() {
  const getLocalDateString = () => {
    const now = new Date();
    const offsetMs = now.getTimezoneOffset() * 60000;
    return new Date(now.getTime() - offsetMs).toISOString().slice(0, 10);
  };

  const [date, setDate] = useState(getLocalDateString());
  const [records, setRecords] = useState<AttendanceRecord[]>([]);
  const [stats, setStats] = useState<AttendanceStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("ALL");

  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

  const fetchAttendance = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API}/teacher/attendance?date=${date}`);
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        console.error("Backend not available – received HTML instead of JSON.");
        return;
      }
      const json = await res.json();
      if (json.success) {
        setRecords(json.data);
        setStats(json.stats);
      }
    } catch (err) {
      console.error("Failed to fetch attendance", err);
    } finally {
      setLoading(false);
    }
  }, [date, API]);

  useEffect(() => { fetchAttendance(); }, [fetchAttendance]);

  const filtered = filter === "ALL" ? records : records.filter(r => r.status === filter);

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold font-headline text-on-surface tracking-tight">Attendance Tracker</h1>
          <p className="text-slate-500 mt-1 font-medium">View daily student presence records from the database</p>
        </div>
        <div className="flex items-center gap-3">
          <input
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
            className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm"
          />
          <button
            onClick={fetchAttendance}
            className="px-4 py-2.5 bg-primary text-white rounded-xl text-sm font-bold flex items-center gap-2 active:scale-95 transition-all"
          >
            <span className="material-symbols-outlined text-sm">refresh</span>
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Row */}
      {stats && (
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: "Total Students", value: stats.total, color: "bg-slate-50 border border-slate-200", text: "text-slate-900" },
            { label: "Present", value: stats.present, color: "bg-emerald-50 border border-emerald-200", text: "text-emerald-700" },
            { label: "Absent", value: stats.absent, color: "bg-red-50 border border-red-200", text: "text-red-700" },
            { label: "On Duty", value: stats.onDuty, color: "bg-blue-50 border border-blue-200", text: "text-blue-700" },
            { label: "No Record", value: stats.noRecord, color: "bg-amber-50 border border-amber-200", text: "text-amber-700" },
          ].map(s => (
            <div key={s.label} className={`${s.color} rounded-2xl p-5`}>
              <p className={`text-3xl font-extrabold ${s.text}`}>{s.value.toString().padStart(2, "0")}</p>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl w-fit">
        {["ALL", "PRESENT", "ABSENT", "ON_DUTY", "NO_RECORD"].map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${
              filter === f ? "bg-white shadow-sm text-primary" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {f === "NO_RECORD" ? "No Record" : f.replace("_", " ")}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
          <h3 className="font-bold text-on-surface">
            Attendance for <span className="text-primary">{new Date(date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
          </h3>
          <span className="text-xs font-bold text-slate-400 uppercase">{filtered.length} students</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-slate-50/60">
                <th className="px-6 py-3 text-left text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">#</th>
                <th className="px-6 py-3 text-left text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">Name</th>
                <th className="px-6 py-3 text-left text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">Roll No.</th>
                <th className="px-6 py-3 text-left text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">Section</th>
                <th className="px-6 py-3 text-left text-[11px] font-extrabold text-slate-400 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-slate-400 font-medium animate-pulse">
                    Fetching attendance records from database...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-20 text-center text-slate-400 font-medium">
                    No attendance records found for this date.
                  </td>
                </tr>
              ) : (
                filtered.map((r, i) => {
                  const config = STATUS_CONFIG[r.status] || STATUS_CONFIG.NO_RECORD;
                  return (
                    <tr key={r.studentId} className="hover:bg-slate-50/80 transition-colors">
                      <td className="px-6 py-3.5 text-xs text-slate-400 font-mono">{(i + 1).toString().padStart(2, "0")}</td>
                      <td className="px-6 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                            {r.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
                          </div>
                          <span className="font-bold text-sm text-on-surface">{r.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-3.5 text-xs font-mono text-slate-500">{r.rollNumber}</td>
                      <td className="px-6 py-3.5 text-sm font-medium text-slate-600">{r.section || "—"}</td>
                      <td className="px-6 py-3.5">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${config.color}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${config.dot}`} />
                          {config.label}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
