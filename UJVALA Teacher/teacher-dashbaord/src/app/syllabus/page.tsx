"use client";

import { useState, useEffect } from "react";

interface Subject {
  id: string;
  name: string;
  code: string;
  type: string;
}

interface SyllabusItem {
  id: string;
  subjectId: string;
  subject: string; // Subject Name
  subjectCode: string;
  unit: string;
  topics: string;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  section: string;
}

export default function SyllabusPage() {
  const [items, setItems] = useState<SyllabusItem[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    subjectId: "",
    unit: "",
    topics: "",
    section: "A",
  });

  // NEXT_PUBLIC_API_URL is the shared prefix (e.g. http://localhost:3000/api) — append /syllabus for this module.
  const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api").replace(/\/+$/, "");
  const API_URL = `${API_BASE}/syllabus`;

  useEffect(() => {
    fetchSyllabus();
    fetchSubjects();
  }, []);

  async function parseApiResponse(res: Response) {
    const contentType = res.headers.get("content-type") ?? "";

    if (!res.ok) {
      const bodyText = await res.text();
      console.error(`Syllabus API returned status ${res.status}. Body was:`, bodyText);
      return null;
    }

    if (!contentType.includes("application/json")) {
      const bodyText = await res.text();
      console.error("Syllabus API returned non-JSON response (likely HTML error page).", {
        contentType,
        body: bodyText,
        url: res.url,
      });
      return null;
    }

    try {
      return await res.json();
    } catch (jsonErr) {
      console.error("Failed to parse JSON from syllabus API response", jsonErr);
      return null;
    }
  }

  const fetchSubjects = async () => {
    try {
      const res = await fetch(`${API_URL}/subjects`);
      const json = await parseApiResponse(res);
      if (!json) return;

      if (json.success) {
        setSubjects(json.data);
        if (json.data.length > 0) {
          setNewItem(prev => ({ ...prev, subjectId: json.data[0].id }));
        }
      }
    } catch (err) {
      console.error("Failed to fetch subjects", err);
    }
  };

  const fetchSyllabus = async () => {
    try {
      const res = await fetch(API_URL);
      const json = await parseApiResponse(res);
      if (!json) {
        setItems([]);
        return;
      }

      if (json.success) {
        setItems(json.data);
      } else {
        setItems([]);
      }
    } catch (err) {
      console.error("Failed to fetch syllabus", err);
      setItems([]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) fetchSyllabus();
    } catch (err) {
       setItems(items.map(item => item.id === id ? { ...item, status: newStatus as any } : item));
    }
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newItem),
      });
      if (res.ok) {
        setShowAddForm(false);
        setNewItem({ ...newItem, unit: "", topics: "" });
        fetchSyllabus();
      }
    } catch (err) {
        console.error("Create failed", err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "COMPLETED": return "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20";
      case "IN_PROGRESS": return "bg-amber-500/10 text-amber-600 ring-amber-500/20";
      default: return "bg-slate-500/10 text-slate-600 ring-slate-500/20";
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto w-full">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface">
            Syllabus Manager
          </h2>
          <p className="text-slate-500 mt-1 font-medium">
            Plan and track official curriculum progress
          </p>
        </div>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-primary text-white font-bold py-3 px-6 rounded-xl shadow-lg flex items-center gap-2 hover:bg-primary/90 transition-all active:scale-95"
        >
          <span className="material-symbols-outlined">{showAddForm ? 'close' : 'add'}</span>
          {showAddForm ? 'Cancel' : 'Add New Unit'}
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-4 duration-300">
          <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Select Subject</label>
              <select 
                value={newItem.subjectId}
                onChange={e => setNewItem({...newItem, subjectId: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20"
              >
                {subjects.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.code})</option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Section</label>
              <select 
                value={newItem.section}
                onChange={e => setNewItem({...newItem, section: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20"
              >
                <option>A</option>
                <option>B</option>
                <option>C</option>
              </select>
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Unit Title</label>
              <input 
                type="text" 
                required
                value={newItem.unit}
                onChange={e => setNewItem({...newItem, unit: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20"
                placeholder="e.g. Unit 1: Introduction"
              />
            </div>
            <div className="md:col-span-2 space-y-2">
              <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest ml-1">Key Topics</label>
              <textarea 
                required
                value={newItem.topics}
                onChange={e => setNewItem({...newItem, topics: e.target.value})}
                className="w-full bg-slate-50 dark:bg-slate-950 border-none rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-primary/20 min-h-[100px]"
                placeholder="List topics separated by commas..."
              ></textarea>
            </div>
            <div className="md:col-span-2">
              <button type="submit" className="w-full bg-on-surface text-white font-bold py-4 rounded-xl shadow-lg hover:bg-slate-800 transition-all">
                Publish to Student Dashboard
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4">
        {loading ? (
          <div className="py-20 text-center animate-pulse text-slate-400 font-bold uppercase tracking-widest text-xs">
            Synchronizing master curriculum...
          </div>
        ) : items.length === 0 ? (
          <div className="py-20 text-center border-2 border-dashed border-slate-200 rounded-3xl text-slate-400 font-medium">
            No syllabus progress found. Use the "Add New Unit" button to start.
          </div>
        ) : (
          items.map((item) => (
            <div 
              key={item.id} 
              className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-md transition-all group"
            >
              <div className="flex-1 space-y-1">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black bg-primary/10 text-primary px-2 py-0.5 rounded uppercase tracking-tighter">
                    {item.subjectCode}
                  </span>
                  <h4 className="font-headline font-bold text-lg text-on-surface">{item.unit}</h4>
                </div>
                <p className="text-slate-500 text-sm font-medium">{item.subject} • Sec {item.section}</p>
                <p className="text-slate-400 text-xs italic mt-2">{item.topics}</p>
              </div>

              <div className="flex items-center gap-4">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-widest ring-1 ${getStatusColor(item.status)}`}>
                  {item.status.replace('_', ' ')}
                </span>
                <div className="flex gap-1">
                  <button 
                    onClick={() => handleStatusChange(item.id, "PENDING")}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${item.status === 'PENDING' ? 'bg-slate-200 text-slate-600' : 'hover:bg-slate-100 text-slate-400'}`}
                  >
                    <span className="material-symbols-outlined text-sm">hourglass_empty</span>
                  </button>
                  <button 
                    onClick={() => handleStatusChange(item.id, "IN_PROGRESS")}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${item.status === 'IN_PROGRESS' ? 'bg-amber-100 text-amber-600' : 'hover:bg-amber-50 text-slate-400'}`}
                  >
                    <span className="material-symbols-outlined text-sm">shutter_speed</span>
                  </button>
                  <button 
                    onClick={() => handleStatusChange(item.id, "COMPLETED")}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${item.status === 'COMPLETED' ? 'bg-emerald-100 text-emerald-600' : 'hover:bg-emerald-50 text-slate-400'}`}
                  >
                    <span className="material-symbols-outlined text-sm">check_circle</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
