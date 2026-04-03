"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { apiFetch, API_BASE } from "@/lib/apiFetch";

interface Slot {
  id: string;
  section: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  subjectName: string;
  room: string;
  faculty: string;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const SECTIONS = ["A", "B", "C"];

export default function MasterTimetableHOD() {
  const { teacher } = useAuth();
  const isHOD = teacher?.role === "HOD";

  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingSlot, setEditingSlot] = useState<Slot | null>(null);

  // Filters
  const [activeSection, setActiveSection] = useState("A");
  const [activeDay, setActiveDay] = useState("Monday");

  useEffect(() => {
    if (!isHOD) return;
    fetchTimetable();
  }, [isHOD]);

  const fetchTimetable = async () => {
    setLoading(true);
    const { data } = await apiFetch<Slot[]>(`${API_BASE}/hod/timetable`);
    if (data) setSlots(data);
    setLoading(false);
  };

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSlot) return;

    const { error } = await apiFetch(`${API_BASE}/hod/timetable/${editingSlot.id}`, {
      method: "PUT",
      body: JSON.stringify({
        subjectName: editingSlot.subjectName,
        room: editingSlot.room,
        faculty: editingSlot.faculty,
        startTime: editingSlot.startTime,
        endTime: editingSlot.endTime,
      })
    });

    if (!error) {
      setEditingSlot(null);
      fetchTimetable();
    }
  };

  if (!isHOD) {
    return <div className="p-10 text-center text-red-500 font-bold">Access Denied. HOD privileges required.</div>;
  }

  // Filter slots for current view
  const viewSlots = slots.filter(s => s.section === activeSection && s.dayOfWeek === activeDay);

  return (
    <div className="p-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10 border-b border-slate-200 pb-6 relative z-10">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline mb-2 flex items-center gap-3">
            <span className="p-2 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-xl text-white shadow-inner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>event_note</span>
            </span>
            Master Timetable Control
          </h2>
          <p className="text-slate-600 font-medium leading-relaxed">Full Grip mode. Changes here instantly update Teacher assignments and Student schedules globally.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <div className="flex bg-slate-100 p-1 rounded-xl w-fit">
          {SECTIONS.map(sec => (
             <button 
               key={sec}
               onClick={() => setActiveSection(sec)}
               className={`px-6 py-2 rounded-lg text-sm font-black uppercase tracking-widest transition-all ${
                 activeSection === sec ? "bg-white shadow-sm text-indigo-700" : "text-slate-500 hover:text-slate-700"
               }`}
             >
               Section {sec}
             </button>
          ))}
        </div>
        
        <div className="flex bg-slate-100 p-1 rounded-xl w-fit overflow-x-auto">
          {DAYS.map(day => (
             <button 
               key={day}
               onClick={() => setActiveDay(day)}
               className={`px-5 py-2 rounded-lg text-sm font-bold transition-all whitespace-nowrap ${
                 activeDay === day ? "bg-white shadow-sm text-indigo-700" : "text-slate-500 hover:text-slate-700"
               }`}
             >
               {day.slice(0, 3)}
             </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-0">
        <div className="lg:col-span-2 space-y-4">
          {loading ? (
             <div className="h-64 flex items-center justify-center">
               <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-indigo-500 animate-spin"></div>
             </div>
          ) : viewSlots.length === 0 ? (
             <div className="text-center p-20 bg-slate-50 rounded-3xl border border-dashed border-slate-300">
                <span className="material-symbols-outlined text-4xl text-slate-300 mb-2">calendar_view_week</span>
                <p className="text-slate-500 font-bold">No slots scheduled for this day.</p>
             </div>
          ) : (
            viewSlots.map(slot => (
              <div key={slot.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between group hover:border-indigo-200 hover:shadow-md transition-all cursor-pointer" onClick={() => setEditingSlot(slot)}>
                <div className="flex items-center gap-6">
                  <div className="bg-slate-50 px-4 py-3 rounded-xl border border-slate-100 text-center min-w-[100px]">
                    <p className="text-xs font-black text-indigo-600 uppercase tracking-widest leading-none mb-1">{slot.startTime}</p>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">to {slot.endTime}</p>
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 font-headline">{slot.subjectName}</h3>
                    <div className="flex items-center gap-4 mt-1 text-xs font-bold text-slate-500">
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">person</span> {slot.faculty}</span>
                      <span className="flex items-center gap-1"><span className="material-symbols-outlined text-[14px]">meeting_room</span> {slot.room}</span>
                    </div>
                  </div>
                </div>
                <button className="w-10 h-10 rounded-full flex items-center justify-center bg-indigo-50 text-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity mr-2 hover:bg-indigo-600 hover:text-white">
                  <span className="material-symbols-outlined text-sm">edit</span>
                </button>
              </div>
            ))
          )}
        </div>

        <div>
          {editingSlot ? (
            <div className="bg-white p-6 rounded-3xl shadow-xl border border-indigo-100 sticky top-24">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-extrabold font-headline text-slate-900 flex items-center gap-2">
                  <span className="material-symbols-outlined text-indigo-500 text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>tune</span>
                  Configure Slot
                </h3>
                <button onClick={() => setEditingSlot(null)} className="text-slate-400 hover:text-red-500">
                  <span className="material-symbols-outlined text-sm">close</span>
                </button>
              </div>

              <form onSubmit={handleUpdate} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Subject Title</label>
                  <input required value={editingSlot.subjectName} onChange={(e) => setEditingSlot({...editingSlot, subjectName: e.target.value})} className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-slate-50 font-bold text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Assigned Faculty</label>
                  <input required value={editingSlot.faculty} onChange={(e) => setEditingSlot({...editingSlot, faculty: e.target.value})} className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-slate-50 font-bold text-sm" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Room / Venue</label>
                  <input required value={editingSlot.room} onChange={(e) => setEditingSlot({...editingSlot, room: e.target.value})} className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-slate-50 font-bold text-sm" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Start Time</label>
                    <input required type="time" value={editingSlot.startTime} onChange={(e) => setEditingSlot({...editingSlot, startTime: e.target.value})} className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-slate-50 font-mono text-sm" />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">End Time</label>
                    <input required type="time" value={editingSlot.endTime} onChange={(e) => setEditingSlot({...editingSlot, endTime: e.target.value})} className="w-full p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 bg-slate-50 font-mono text-sm" />
                  </div>
                </div>
                
                <div className="pt-4 mt-2 border-t border-slate-100 flex gap-2">
                  <button type="submit" className="flex-1 py-3 bg-indigo-600 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-600/30">
                    Apply Changes
                  </button>
                </div>
                <p className="text-[9px] font-bold text-amber-600 flex items-center justify-center gap-1 mt-3">
                  <span className="material-symbols-outlined text-[12px]">warning</span> Changes are immediately live to students.
                </p>
              </form>
            </div>
          ) : (
            <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100/50 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-indigo-300 mb-4">
                <span className="material-symbols-outlined text-3xl">touch_app</span>
              </div>
              <h4 className="font-extrabold font-headline text-slate-900 mb-2">Select a Slot</h4>
              <p className="text-xs text-slate-500 font-medium">Click on any timetable block to actively re-assign faculty, change rooms, or adjust timings.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
