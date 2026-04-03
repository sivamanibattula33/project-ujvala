"use client";

import React, { useEffect, useState } from "react";
import { apiFetch, API_BASE } from "@/lib/apiFetch";

interface HODStats {
  attendanceRate: string;
  totalFaculty: number;
  activeClasses: number;
  openODRequests: number;
}

export default function HODOverview() {
  const [stats, setStats] = useState<HODStats>({
    attendanceRate: "—",
    totalFaculty: 0,
    activeClasses: 0,
    openODRequests: 0,
  });

  useEffect(() => {
    (async () => {
      const { data } = await apiFetch<HODStats>(`${API_BASE}/hod/summary`);
      if (data) setStats(data);
    })();
  }, []);

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-extrabold text-slate-900 tracking-tight">HOD Overview</h2>
          <p className="text-slate-500 font-medium mt-1">Department of Computer Science & Engineering | Academic Year 2023-24</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-bold hover:bg-slate-200 transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>calendar_month</span>
            This Semester
          </button>
          <button className="px-4 py-2 bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-lg text-sm font-bold hover:opacity-90 transition-opacity shadow-lg shadow-amber-500/20">
            Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm relative overflow-hidden group border border-slate-100 transition-all hover:-translate-y-1 hover:shadow-md">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Pass rate (CGPA ≥ 6)</p>
          <h3 className="text-4xl font-headline font-extrabold text-slate-900">{stats.attendanceRate}</h3>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-teal-600 uppercase tracking-widest bg-teal-50 px-2 py-1 rounded w-fit">
            <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
            <span>Live from student records</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm relative overflow-hidden group border border-slate-100 transition-all hover:-translate-y-1 hover:shadow-md">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-blue-500" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Total Faculty</p>
          <h3 className="text-4xl font-headline font-extrabold text-slate-900">{stats.totalFaculty}</h3>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded w-fit">
            <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <span>Full Strength</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm relative overflow-hidden group border border-slate-100 transition-all hover:-translate-y-1 hover:shadow-md">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-emerald-500" style={{ fontVariationSettings: "'FILL' 1" }}>meeting_room</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Active Classes</p>
          <h3 className="text-4xl font-headline font-extrabold text-slate-900">{stats.activeClasses}</h3>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded w-fit">
            <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>info</span>
            <span>Current Session</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm relative overflow-hidden group border-l-4 border-l-red-500 border border-slate-100 transition-all hover:-translate-y-1 hover:shadow-md cursor-pointer" onClick={() => window.location.href = '/approvals'}>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-red-500" style={{ fontVariationSettings: "'FILL' 1" }}>pending_actions</span>
          </div>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">Open OD Requests</p>
          <h3 className="text-4xl font-headline font-extrabold text-red-600">{stats.openODRequests}</h3>
          <div className="mt-4 flex items-center gap-2 text-[10px] font-bold text-red-600 uppercase tracking-widest bg-red-50 px-2 py-1 rounded w-fit">
            <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
            <span>Action Required</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Branch Performance Trends */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100/80 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-10">
              <h4 className="text-xl font-headline font-bold text-slate-900">Branch Performance Trends</h4>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500"></span> CSE
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-500"></span> EEE
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase tracking-wider">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span> MECH
                </div>
              </div>
            </div>
            <div className="h-64 flex items-end justify-between gap-6 px-4">
              {[
                { label: "Sem 1", h1: "h-[60%]", h2: "h-[80%]", h3: "h-[95%]" },
                { label: "Sem 2", h1: "h-[50%]", h2: "h-[70%]", h3: "h-[85%]" },
                { label: "Sem 3", h1: "h-[65%]", h2: "h-[75%]", h3: "h-[92%]" },
                { label: "Sem 4", h1: "h-[45%]", h2: "h-[82%]", h3: "h-[88%]" },
                { label: "Sem 5", h1: "h-[55%]", h2: "h-[65%]", h3: "h-[78%]" },
              ].map((sem) => (
                <div key={sem.label} className="flex-1 flex flex-col justify-end gap-3 group cursor-pointer h-full">
                  <div className="w-full bg-slate-50/50 rounded-lg h-full relative overflow-hidden">
                    <div className={`absolute bottom-0 w-full bg-slate-200 ${sem.h1} rounded-t-sm group-hover:opacity-80 transition-opacity`}></div>
                    <div className={`absolute bottom-0 w-full bg-teal-400 ${sem.h2} rounded-t-sm group-hover:opacity-80 transition-opacity`}></div>
                    <div className={`absolute bottom-0 w-full bg-amber-500 ${sem.h3} rounded-t-sm group-hover:opacity-80 transition-opacity`}></div>
                  </div>
                  <span className="text-[10px] text-center font-bold text-slate-400 uppercase tracking-widest">{sem.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Subject Difficulty Heatmap */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100/80 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-xl font-headline font-bold text-slate-900">Subject Difficulty Heatmap</h4>
              <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1.5 rounded-full">Based on Grades & Feedback</span>
            </div>
            <div className="grid grid-cols-6 gap-3">
              {[
                { name: "DSA", bg: "bg-blue-100", text: "text-blue-700" },
                { name: "OS", bg: "bg-amber-500", text: "text-white shadow-md shadow-amber-500/20" },
                { name: "DBMS", bg: "bg-blue-200", text: "text-blue-800" },
                { name: "COA", bg: "bg-amber-600", text: "text-white shadow-md shadow-amber-600/20" },
                { name: "TOC", bg: "bg-blue-300", text: "text-blue-900" },
                { name: "ML", bg: "bg-amber-700", text: "text-white shadow-md shadow-amber-700/20" },
                { name: "WEB", bg: "bg-blue-400", text: "text-white" },
                { name: "CN", bg: "bg-blue-100", text: "text-blue-700" },
                { name: "AI", bg: "bg-amber-400", text: "text-white shadow-md shadow-amber-400/20" },
                { name: "PY", bg: "bg-blue-200", text: "text-blue-800" },
                { name: "JAVA", bg: "bg-amber-800", text: "text-white shadow-md shadow-amber-800/20" },
                { name: "C++", bg: "bg-blue-300", text: "text-blue-900" },
              ].map((subj) => (
                <div key={subj.name} className={`aspect-square ${subj.bg} rounded-xl flex items-center justify-center text-xs font-black ${subj.text} hover:scale-105 transition-transform cursor-crosshair`}>
                  {subj.name}
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-3 items-center border-t border-slate-50 pt-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Complexity</span>
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-blue-100"></div>
                <div className="w-3 h-3 rounded-full bg-blue-300"></div>
                <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                <div className="w-3 h-3 rounded-full bg-amber-600"></div>
                <div className="w-3 h-3 rounded-full bg-amber-800"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          {/* Faculty Efficiency Manager */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100/80 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-3 mb-6 border-b border-slate-50 pb-4">
              <div className="p-2 bg-gradient-to-br from-amber-500 to-orange-600 text-white rounded-xl shadow-inner">
                <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>monitoring</span>
              </div>
              <h4 className="font-headline font-extrabold text-slate-900 leading-tight">Faculty Efficiency</h4>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-teal-100 flex items-center justify-center text-xs font-black text-teal-700">MK</div>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">Dr. Mala K.</p>
                    <p className="text-[10px] text-teal-600 font-bold uppercase tracking-widest">94% Syllabus</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-teal-500 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
              </div>
              
              <div className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xs font-black text-blue-700">RB</div>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">Prof. Rahul B.</p>
                    <p className="text-[10px] text-blue-600 font-bold uppercase tracking-widest">88% Syllabus</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-blue-500 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>trending_flat</span>
              </div>

              <div className="flex items-center justify-between p-3 bg-red-50/50 rounded-xl border border-red-100 cursor-pointer hover:bg-red-50 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xs font-black text-red-700">SJ</div>
                  <div>
                    <p className="text-sm font-extrabold text-slate-900">Mr. Suresh J.</p>
                    <p className="text-[10px] text-red-600 font-black uppercase tracking-widest">62% Syllabus</p>
                  </div>
                </div>
                <div className="bg-gradient-to-r from-red-600 to-rose-600 text-white text-[9px] font-black px-2 py-1 rounded-md uppercase tracking-widest shadow-sm">Flagged</div>
              </div>
            </div>
            <button className="w-full mt-6 bg-slate-50 hover:bg-slate-100 text-slate-600 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-colors">
              Manage Faculty Directory
            </button>
          </div>

          {/* IoT Infrastructure */}
          <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl overflow-hidden relative border border-slate-800">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-teal-500/20 rounded-full blur-3xl"></div>
            <div className="flex items-center gap-3 mb-6 relative">
              <span className="material-symbols-outlined text-teal-400 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>settings_input_component</span>
              <h4 className="font-headline font-extrabold text-lg">Hardware Network</h4>
            </div>
            <div className="space-y-5 relative">
              <div className="flex justify-between items-end">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-teal-400 animate-pulse shadow-[0_0_10px_rgba(45,212,191,0.6)]"></span>
                  <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">BLESync Gateways</span>
                </div>
                <span className="text-lg font-black text-white">40 Nodes</span>
              </div>
              <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 w-[95%]"></div>
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="bg-slate-800/80 backdrop-blur p-4 rounded-xl border border-slate-700/50">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Online</p>
                  <p className="text-2xl font-headline font-extrabold text-teal-400 leading-none">38</p>
                </div>
                <div className="bg-slate-800/80 backdrop-blur p-4 rounded-xl border border-rose-900/30">
                  <p className="text-[9px] font-black text-rose-300 uppercase tracking-widest mb-1">Down</p>
                  <p className="text-2xl font-headline font-extrabold text-rose-500 leading-none">02</p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex items-center justify-between border-t border-slate-800 pt-4">
              <span className="flex items-center gap-1.5 text-[9px] text-slate-400 font-bold uppercase tracking-widest">
                <span className="material-symbols-outlined text-[10px]" style={{ fontVariationSettings: "'FILL' 1" }}>schedule</span>
                Sync: Just now
              </span>
              <button className="text-teal-400 text-[10px] font-black uppercase tracking-widest hover:text-teal-300 transition-colors">Diagnostics →</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
