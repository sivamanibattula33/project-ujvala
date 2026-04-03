"use client";

import React, { useState } from "react";
import { useAuth } from "@/contexts/AuthContext";

export default function FacultyManagementHOD() {
  const { teacher } = useAuth();
  const isHOD = teacher?.role === "HOD";

  const [search, setSearch] = useState("");

  const demoFaculty = [
    { id: "FAC001", name: "Dr. Mala K.", subject: "Data Structures", role: "Professor", email: "mala@ujvala.edu", performance: 94 },
    { id: "FAC002", name: "Prof. Rahul B.", subject: "Operating Systems", role: "Asst. Professor", email: "rahul.b@ujvala.edu", performance: 88 },
    { id: "FAC003", name: "Mr. Suresh J.", subject: "Web Dev", role: "Instructor", email: "suresh.j@ujvala.edu", performance: 62 },
    { id: "FAC004", name: "Dr. Ananya P.", subject: "AI & ML", role: "Professor", email: "ananya.p@ujvala.edu", performance: 91 },
  ];

  if (!isHOD) {
    return <div className="p-10 text-center text-red-500 font-bold">Access Denied. HOD privileges required.</div>;
  }

  const filtered = demoFaculty.filter(f => f.name.toLowerCase().includes(search.toLowerCase()) || f.subject.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="p-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10 border-b border-slate-200 pb-6 relative z-10">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline mb-2 flex items-center gap-3">
            <span className="p-2 bg-gradient-to-br from-blue-500 to-blue-700 rounded-xl text-white shadow-inner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>group</span>
            </span>
            Faculty Roster
          </h2>
          <p className="text-slate-600 font-medium leading-relaxed">Manage department teaching staff, workloads, and monitor syllabus efficiency.</p>
        </div>
        <button className="bg-blue-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-700 transition-colors flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">person_add</span>
          Add Faculty
        </button>
      </div>

      <div className="bg-white p-3 rounded-2xl flex items-center gap-3 mb-8 shadow-sm border border-slate-200 focus-within:ring-2 focus-within:ring-blue-500/20 transition-all max-w-xl">
        <span className="material-symbols-outlined text-slate-400 ml-2">search</span>
        <input 
          placeholder="Search by name, subject..." 
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent focus:outline-none text-sm font-bold text-slate-700 placeholder:text-slate-400"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {filtered.map(f => (
          <div key={f.id} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:border-blue-100 transition-all group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center text-xl font-black text-slate-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                {f.name.substring(0,2).replace(".", "").trim()}
              </div>
              <span className={`px-2.5 py-1 rounded text-[9px] font-black uppercase tracking-widest ${
                f.performance > 90 ? "bg-teal-50 text-teal-600" : f.performance < 70 ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
              }`}>
                {f.performance}% Syl
              </span>
            </div>
            
            <h3 className="font-extrabold font-headline text-slate-900 text-lg leading-tight mb-1">{f.name}</h3>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-4">{f.role}</p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                <span className="material-symbols-outlined text-[14px] text-slate-400">subject</span>
                {f.subject}
              </div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                <span className="material-symbols-outlined text-[14px] text-slate-400">mail</span>
                {f.email}
              </div>
            </div>

            <button className="w-full py-2.5 bg-slate-50 group-hover:bg-blue-50 text-slate-600 group-hover:text-blue-600 text-xs font-black uppercase tracking-widest rounded-xl transition-colors">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
