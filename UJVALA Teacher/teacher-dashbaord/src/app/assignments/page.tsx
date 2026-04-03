"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  subjectCode: string;
  section: string;
  dueDate: string;
  type: string;
  maxMarks: number;
  status: string;
  createdBy: string;
  createdAt: string;
}

interface Subject { id: string; name: string; code: string; }

export default function AssignmentsPage() {
  const { teacher } = useAuth();
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [activeTab, setActiveTab] = useState<"ACTIVE" | "COMPLETED" | "DRAFT">("ACTIVE");
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    title: "", description: "", subjectId: "", section: "All",
    dueDate: "", type: "Assignment", maxMarks: "100"
  });

  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [aRes, sRes] = await Promise.all([
        fetch(`${API}/assignments`),
        fetch(`${API}/syllabus/subjects`)
      ]);
      if (!aRes.headers.get("content-type")?.includes("application/json") || !sRes.headers.get("content-type")?.includes("application/json")) {
        console.error("Backend returned HTML");
        return;
      }
      const aJson = await aRes.json();
      const sJson = await sRes.json();
      if (aJson.success) setAssignments(aJson.data);
      if (sJson.success) setSubjects(sJson.data);
    } catch (err) {
      console.error("Failed to fetch", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title || !form.dueDate) return;
    setSaving(true);
    try {
      const res = await fetch(`${API}/assignments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, createdBy: teacher?.employeeId || "FAC001" })
      });
      const json = await res.json();
      if (json.success) {
        setShowModal(false);
        setForm({ title: "", description: "", subjectId: "", section: "All", dueDate: "", type: "Assignment", maxMarks: "100" });
        fetchAll();
      }
    } catch (err) {
      console.error("Create failed", err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this assignment?")) return;
    await fetch(`${API}/assignments/${id}`, { method: "DELETE" });
    fetchAll();
  };

  const handleStatusToggle = async (id: string, current: string) => {
    const next = current === "ACTIVE" ? "COMPLETED" : "ACTIVE";
    await fetch(`${API}/assignments/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next })
    });
    fetchAll();
  };

  const filtered = assignments.filter(a => a.status === activeTab);
  const counts = { ACTIVE: assignments.filter(a => a.status === "ACTIVE").length, COMPLETED: assignments.filter(a => a.status === "COMPLETED").length, DRAFT: assignments.filter(a => a.status === "DRAFT").length };

  const typeColors: Record<string, string> = {
    Assignment: "bg-blue-100 text-blue-700",
    Test: "bg-purple-100 text-purple-700",
    Lab: "bg-emerald-100 text-emerald-700",
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-on-surface font-headline tracking-tight">Assignments & Tests</h1>
          <p className="text-slate-500 mt-1">Create and manage academic work for your sections</p>
        </div>
        <button
          id="create-assignment-btn"
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all text-sm"
        >
          <span className="material-symbols-outlined">add_task</span>
          Create New Assignment
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        {[
          { label: "Active", value: counts.ACTIVE, icon: "pending_actions", color: "text-primary" },
          { label: "Completed", value: counts.COMPLETED, icon: "check_circle", color: "text-emerald-600" },
          { label: "Draft", value: counts.DRAFT, icon: "edit_note", color: "text-amber-600" },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-4">
            <span className={`material-symbols-outlined text-3xl ${s.color}`}>{s.icon}</span>
            <div>
              <p className="text-2xl font-extrabold text-on-surface">{s.value.toString().padStart(2, "0")}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-2xl w-fit mb-6">
        {(["ACTIVE", "COMPLETED", "DRAFT"] as const).map(t => (
          <button key={t} onClick={() => setActiveTab(t)}
            className={`px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${activeTab === t ? "bg-white shadow-sm text-primary" : "text-slate-500 hover:text-slate-700"}`}>
            {t} ({counts[t]})
          </button>
        ))}
      </div>

      {/* Assignment List */}
      <div className="space-y-4">
        {loading ? (
          <div className="py-20 text-center text-slate-400 animate-pulse">Loading assignments from database...</div>
        ) : filtered.length === 0 ? (
          <div className="py-20 flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-5xl text-slate-300 mb-3">assignment</span>
            <h3 className="text-slate-500 font-bold">No {activeTab.toLowerCase()} assignments</h3>
            <p className="text-slate-400 text-sm">Click "Create New Assignment" to add one</p>
          </div>
        ) : (
          filtered.map(a => {
            const dueDate = new Date(a.dueDate);
            const isOverdue = dueDate < new Date() && a.status === "ACTIVE";
            return (
              <div key={a.id} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100 flex items-center gap-5 group hover:shadow-md transition-all">
                <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center">
                  <span className="text-[9px] font-bold text-slate-400 uppercase">
                    {dueDate.toLocaleDateString("en-IN", { month: "short" })}
                  </span>
                  <span className="text-xl font-extrabold text-slate-900 leading-none">{dueDate.getDate()}</span>
                </div>
                <div className="flex-grow">
                  <div className="flex items-center gap-2 mb-1">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${typeColors[a.type] || "bg-slate-100 text-slate-600"}`}>
                      {a.type}
                    </span>
                    {a.subject && <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded uppercase">{a.subject}</span>}
                    <span className="text-[10px] font-bold text-slate-400">Section: {a.section}</span>
                    {isOverdue && <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-600 uppercase">Overdue</span>}
                  </div>
                  <h3 className="font-bold text-on-surface text-base group-hover:text-primary transition-colors">{a.title}</h3>
                  {a.description && <p className="text-sm text-slate-400 mt-0.5 line-clamp-1">{a.description}</p>}
                  <p className="text-xs text-slate-400 mt-1">
                    Max Marks: {a.maxMarks} · Due: {dueDate.toLocaleDateString("en-IN", { weekday: "short", month: "short", day: "numeric" })}
                  </p>
                </div>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleStatusToggle(a.id, a.status)}
                    className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                    title={a.status === "ACTIVE" ? "Mark Complete" : "Mark Active"}
                  >
                    <span className="material-symbols-outlined">{a.status === "ACTIVE" ? "check_circle" : "restart_alt"}</span>
                  </button>
                  <button
                    onClick={() => handleDelete(a.id)}
                    className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                    title="Delete"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg">
            <div className="px-7 py-5 border-b border-slate-100 flex items-center justify-between">
              <h3 className="text-xl font-bold font-headline">Create Assignment</h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-full hover:bg-slate-100 transition-colors">
                <span className="material-symbols-outlined text-xl">close</span>
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-7 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Title *</label>
                <input
                  required value={form.title}
                  onChange={e => setForm(p => ({ ...p, title: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                  placeholder="e.g. Unit 1 Test - Data Structures"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Type</label>
                  <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                    <option>Assignment</option><option>Test</option><option>Lab</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Section</label>
                  <select value={form.section} onChange={e => setForm(p => ({ ...p, section: e.target.value }))}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                    <option value="All">All Sections</option><option value="A">Section A</option><option value="B">Section B</option><option value="C">Section C</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Subject</label>
                  <select value={form.subjectId} onChange={e => setForm(p => ({ ...p, subjectId: e.target.value }))}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 appearance-none">
                    <option value="">Select Subject</option>
                    {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Max Marks</label>
                  <input type="number" value={form.maxMarks} onChange={e => setForm(p => ({ ...p, maxMarks: e.target.value }))}
                    className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="100" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Due Date *</label>
                <input type="datetime-local" required value={form.dueDate} onChange={e => setForm(p => ({ ...p, dueDate: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20" />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">Description</label>
                <textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                  className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                  rows={3} placeholder="Optional instructions..." />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold text-sm hover:bg-slate-50 transition-all">
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  className="flex-1 py-3 rounded-xl bg-primary text-white font-bold text-sm hover:bg-primary/90 transition-all disabled:opacity-60 flex items-center justify-center gap-2">
                  {saving ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> : null}
                  Create Assignment
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
