"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { apiFetch, API_BASE } from "@/lib/apiFetch";

interface SearchResult {
  id: string;
  name: string;
  rollNumber: string;
  section: string;
  cgpa: number;
}

export default function TopAppBar() {
  const { teacher, logout } = useAuth();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [allStudents, setAllStudents] = useState<SearchResult[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  // Load students once for search
  useEffect(() => {
    apiFetch<SearchResult[]>(`${API_BASE}/teacher/students`).then(({ data }) => {
      if (data) setAllStudents(data);
    });
  }, []);

  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([]);
      setShowDropdown(false);
      return;
    }
    const q = query.toLowerCase();
    const matched = allStudents
      .filter(s => s.name.toLowerCase().includes(q) || s.rollNumber.toLowerCase().includes(q))
      .slice(0, 6);
    setResults(matched);
    setShowDropdown(true);
  }, [query, allStudents]);

  // Close on click outside
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="w-full sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl flex justify-between items-center h-16 px-6 shadow-[0px_1px_0px_0px_rgba(0,0,0,0.05)] border-none">
      {/* Search */}
      <div className="flex items-center gap-4 flex-1" ref={searchRef}>
        <div className="relative w-full max-w-md">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-lg">search</span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full text-sm focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all outline-none"
            placeholder="Search students by name or roll number..."
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            onFocus={() => query.length >= 2 && setShowDropdown(true)}
          />
          {/* Dropdown */}
          {showDropdown && results.length > 0 && (
            <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
              {results.map(s => (
                <button
                  key={s.id}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-slate-50 transition-colors text-left"
                  onClick={() => {
                    setQuery("");
                    setShowDropdown(false);
                    router.push("/performance");
                  }}
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0">
                    {s.name.split(" ").map(n => n[0]).join("").substring(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-sm text-on-surface truncate">{s.name}</p>
                    <p className="text-[10px] text-slate-400 font-mono">{s.rollNumber} · Section {s.section} · CGPA {s.cgpa}</p>
                  </div>
                </button>
              ))}
              <div className="px-4 py-2 border-t border-slate-50">
                <button
                  className="text-xs font-bold text-primary hover:underline"
                  onClick={() => { setQuery(""); setShowDropdown(false); router.push("/performance"); }}
                >
                  View all students →
                </button>
              </div>
            </div>
          )}
          {showDropdown && query.length >= 2 && results.length === 0 && (
            <div className="absolute top-full mt-2 left-0 w-full bg-white rounded-2xl shadow-xl border border-slate-100 px-4 py-3 z-50">
              <p className="text-sm text-slate-400">No students found for &quot;{query}&quot;</p>
            </div>
          )}
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        <Link href="/notifications">
          <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors duration-200 active:scale-95 relative">
            <span className="material-symbols-outlined">notifications</span>
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
          </button>
        </Link>
        <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right">
            <p className="text-sm font-bold leading-none text-slate-900 dark:text-slate-100">
              {teacher?.name || "Faculty"}
            </p>
            <p className="text-[10px] text-slate-500 font-medium mt-1 capitalize">
              {teacher?.role === "HOD" ? "Head of Department" : teacher?.department?.split(" ")[0] || "Faculty"}
            </p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-md">
            {teacher?.name?.split(" ").map(n => n[0]).join("").substring(0, 2) || "T"}
          </div>
          <button
            onClick={logout}
            className="p-2 text-slate-400 hover:text-error hover:bg-error/5 rounded-full transition-colors"
            title="Logout"
          >
            <span className="material-symbols-outlined text-xl">logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}
