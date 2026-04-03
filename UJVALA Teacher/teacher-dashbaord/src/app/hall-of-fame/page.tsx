"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { apiFetch, API_BASE } from "@/lib/apiFetch";

interface HofEntry {
  id: string;
  studentId: string;
  title: string;
  description: string;
  badge: string;
  awardedAt: string;
  student: {
    name: string;
    rollNumber: string;
    section: string;
  };
}

export default function HallOfFameHOD() {
  const { teacher } = useAuth();
  const isHOD = teacher?.role === "HOD";
  
  const [entries, setEntries] = useState<HofEntry[]>([]);
  const [showAdd, setShowAdd] = useState(false);
  const [loading, setLoading] = useState(true);

  // Form State
  const [studentId, setStudentId] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [badge, setBadge] = useState("Excellence");

  useEffect(() => {
    if (!isHOD) return;
    fetchHof();
  }, [isHOD]);

  const fetchHof = async () => {
    setLoading(true);
    const { data } = await apiFetch<HofEntry[]>(`${API_BASE}/hod/hall-of-fame`);
    if (data) setEntries(data);
    setLoading(false);
  };

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data } = await apiFetch(`${API_BASE}/hod/hall-of-fame`, {
      method: "POST",
      body: JSON.stringify({ studentId, title, description, badge, awardedBy: teacher?.employeeId })
    });
    if (data) {
      setShowAdd(false);
      fetchHof();
      setStudentId(""); setTitle(""); setDescription("");
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Remove this entry?")) {
      const { error } = await apiFetch(`${API_BASE}/hod/hall-of-fame/${id}`, { method: "DELETE" });
      if (!error) fetchHof();
    }
  };

  if (!isHOD) {
    return <div className="p-10 text-center text-red-500 font-bold">Access Denied. HOD privileges required.</div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10 border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline mb-2 flex items-center gap-3">
            <span className="p-2 bg-gradient-to-br from-amber-400 to-amber-600 rounded-xl text-white shadow-inner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
            </span>
            Hall of Fame Directory
          </h2>
          <p className="text-slate-600 font-medium leading-relaxed">Recognize exceptional student achievements and grant them permanent honor.</p>
        </div>
        <button 
          onClick={() => setShowAdd(!showAdd)}
          className="px-5 py-2.5 bg-slate-900 text-white rounded-xl text-sm font-bold hover:bg-slate-800 transition-colors shadow-lg flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-sm">{showAdd ? 'close' : 'add'}</span>
          {showAdd ? 'Cancel' : 'Induct Student'}
        </button>
      </div>

      {showAdd && (
        <div className="mb-10 bg-white p-8 rounded-2xl shadow-xl border border-amber-200 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          <h3 className="text-xl font-headline font-extrabold text-slate-900 mb-6">Induction Form</h3>
          <form onSubmit={handleAdd} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Student UUID</label>
                <input required value={studentId} onChange={(e) => setStudentId(e.target.value)} placeholder="e.g. 550e8400-e29b-41d4-a716-446655440000" className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 bg-slate-50 transition-all font-mono text-sm" />
              </div>
              <div>
                <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Category Badge</label>
                <select value={badge} onChange={(e) => setBadge(e.target.value)} className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 bg-slate-50 font-bold text-slate-700">
                  <option value="Academic">Academic Excellence</option>
                  <option value="Innovation">Innovation & Tech</option>
                  <option value="Sports">Sports & Athletics</option>
                  <option value="Leadership">Leadership</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Achievement Title</label>
              <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. National Hackathon Winner" className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 bg-slate-50 font-bold" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-500 uppercase tracking-widest mb-2">Official Citation (Description)</label>
              <textarea required value={description} onChange={(e) => setDescription(e.target.value)} rows={3} placeholder="Describe the specific criteria met for this honor..." className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500 bg-slate-50 font-medium"></textarea>
            </div>
            <button type="submit" className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-extrabold uppercase tracking-widest rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-amber-500/30">
              Confirm Induction
            </button>
          </form>
        </div>
      )}

      {loading ? (
        <div className="flex items-center justify-center p-20">
          <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-amber-500 animate-spin"></div>
        </div>
      ) : entries.length === 0 ? (
        <div className="text-center p-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
          <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">military_tech</span>
          <p className="text-slate-500 font-bold">No students inducted yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {entries.map(entry => (
            <div key={entry.id} className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-100 group relative">
              <button onClick={() => handleDelete(entry.id)} className="absolute top-4 right-4 text-slate-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-slate-50 hover:bg-red-50 rounded-full">
                <span className="material-symbols-outlined text-sm">delete</span>
              </button>
              
              <div className="flex items-center justify-center w-20 h-20 bg-gradient-to-br from-amber-100 to-yellow-50 rounded-full mb-6 mx-auto shadow-inner border 
border-amber-200/50">
                <span className="material-symbols-outlined text-4xl text-amber-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {entry.badge === 'Academic' ? 'school' : entry.badge === 'Innovation' ? 'lightbulb' : entry.badge === 'Sports' ? 'sports_score' : 'star'}
                </span>
              </div>
              
              <div className="text-center mb-6">
                <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-black uppercase tracking-widest rounded-full mb-3">{entry.badge}</span>
                <h3 className="text-lg font-extrabold text-slate-900 font-headline leading-tight">{entry.title}</h3>
                <p className="text-sm text-slate-500 font-medium mt-2 leading-relaxed line-clamp-3">{entry.description}</p>
              </div>
              
              <div className="pt-4 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <div className="flex gap-3 items-center">
                    <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-black text-blue-800">
                      {entry.student.name.substring(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">{entry.student.name}</p>
                      <p className="text-[10px] font-mono text-slate-500">{entry.student.rollNumber} • Sec {entry.student.section}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
