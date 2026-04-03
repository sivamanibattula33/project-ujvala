"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";

interface QueryTicket {
  id: string;
  studentName: string;
  rollNumber: string;
  section: string;
  department: string;
  description: string;
  status: "PENDING" | "APPROVED" | "DENIED";
  reply: string | null;
  repliedAt: string | null;
  createdAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700 border-amber-200",
  APPROVED: "bg-emerald-100 text-emerald-700 border-emerald-200",
  DENIED: "bg-red-100 text-red-700 border-red-200",
};

export default function QueriesPage() {
  const { token } = useAuth();
  const [tickets, setTickets] = useState<QueryTicket[]>([]);
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState<"PENDING" | "APPROVED" | "DENIED" | "ALL">("ALL");
  const [replyText, setReplyText] = useState<Record<string, string>>({});
  const [replyingId, setReplyingId] = useState<string | null>(null);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

  const fetchQueries = async () => {
    try {
      const res = await fetch(`${API}/queries`);
      if (!res.headers.get("content-type")?.includes("application/json")) {
        console.error("Backend returned HTML");
        return;
      }
      const json = await res.json();
      if (json.success) setTickets(json.data);
    } catch (err) {
      console.error("Failed to fetch queries", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchQueries(); }, []);

  const handleReply = async (id: string) => {
    const reply = replyText[id]?.trim();
    if (!reply) return;
    setReplyingId(id);
    try {
      const res = await fetch(`${API}/queries/${id}/reply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reply })
      });
      if (!res.headers.get("content-type")?.includes("application/json")) {
        console.error("Backend returned HTML");
        return;
      }
      const json = await res.json();
      if (json.success) {
        setReplyText(prev => ({ ...prev, [id]: "" }));
        fetchQueries();
      }
    } catch (err) {
      console.error("Reply failed", err);
    } finally {
      setReplyingId(null);
    }
  };

  const handleAction = async (id: string, action: "resolve" | "deny") => {
    try {
      await fetch(`${API}/queries/${id}/${action}`, { method: "POST" });
      fetchQueries();
    } catch (err) {
      console.error("Action failed", err);
    }
  };

  const filtered = tab === "ALL" ? tickets : tickets.filter(t => t.status === tab);
  const counts = {
    ALL: tickets.length,
    PENDING: tickets.filter(t => t.status === "PENDING").length,
    APPROVED: tickets.filter(t => t.status === "APPROVED").length,
    DENIED: tickets.filter(t => t.status === "DENIED").length,
  };

  return (
    <div className="p-8 max-w-7xl mx-auto w-full">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface font-headline">Student Query System</h1>
          <p className="text-slate-500 mt-1 font-medium">Manage and respond to academic questions from students</p>
        </div>
        <div className="flex items-center gap-3 bg-slate-100 p-1 rounded-2xl">
          {(["ALL", "PENDING", "APPROVED", "DENIED"] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                tab === t ? "bg-white shadow-sm text-primary" : "text-slate-500 hover:text-slate-700"
              }`}
            >
              {t}
              <span className="bg-slate-200 text-slate-600 px-1.5 py-0.5 rounded-full text-[10px] font-extrabold">
                {counts[t]}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Query List */}
      <div className="space-y-4">
        {loading ? (
          <div className="py-20 text-center text-slate-400 font-medium animate-pulse">Loading student queries...</div>
        ) : filtered.length === 0 ? (
          <div className="py-20 flex flex-col items-center text-center">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-3">inbox</span>
            <h3 className="text-slate-500 font-bold">No queries in this category</h3>
            <p className="text-slate-400 text-sm">All student queries will appear here</p>
          </div>
        ) : (
          filtered.map(ticket => {
            const isExpanded = expandedId === ticket.id;
            const hasReply = !!ticket.reply;
            const borderColor = ticket.status === "PENDING" ? "border-l-amber-400" :
              ticket.status === "APPROVED" ? "border-l-emerald-400" : "border-l-red-400";

            return (
              <div
                key={ticket.id}
                className={`bg-white rounded-2xl shadow-sm border border-slate-100 border-l-4 ${borderColor} overflow-hidden`}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                        {ticket.studentName.split(" ").map(n => n[0]).join("").substring(0, 2)}
                      </div>
                      <div>
                        <p className="font-bold text-on-surface text-sm">{ticket.studentName}</p>
                        <p className="text-[10px] text-slate-400 font-mono uppercase">{ticket.rollNumber} • {ticket.section} • {ticket.department}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase border ${STATUS_COLORS[ticket.status]}`}>
                        {ticket.status}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(ticket.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" })}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm text-on-surface-variant leading-relaxed">{ticket.description}</p>

                  {/* Existing reply */}
                  {hasReply && (
                    <div className="mt-4 bg-primary/5 border border-primary/10 rounded-xl p-4">
                      <p className="text-[10px] font-bold text-primary uppercase tracking-wider mb-1">Your Reply</p>
                      <p className="text-sm text-slate-700">{ticket.reply}</p>
                      {ticket.repliedAt && (
                        <p className="text-[10px] text-slate-400 mt-1">{new Date(ticket.repliedAt).toLocaleString("en-IN")}</p>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  {ticket.status === "PENDING" && (
                    <div className="mt-4 pt-4 border-t border-slate-50">
                      {isExpanded ? (
                        <div className="space-y-3">
                          <textarea
                            value={replyText[ticket.id] || ""}
                            onChange={e => setReplyText(prev => ({ ...prev, [ticket.id]: e.target.value }))}
                            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/20"
                            rows={3}
                            placeholder="Write your reply to the student..."
                          />
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleReply(ticket.id)}
                              disabled={replyingId === ticket.id || !replyText[ticket.id]?.trim()}
                              className="flex-1 bg-primary text-white font-bold py-2.5 rounded-xl text-sm active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
                            >
                              {replyingId === ticket.id ? (
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                              ) : (
                                <span className="material-symbols-outlined text-sm">send</span>
                              )}
                              Send Reply
                            </button>
                            <button
                              onClick={() => handleAction(ticket.id, "deny")}
                              className="px-4 py-2.5 bg-red-50 text-red-600 font-bold rounded-xl text-sm hover:bg-red-100 transition-all"
                            >
                              Deny
                            </button>
                            <button
                              onClick={() => setExpandedId(null)}
                              className="px-4 py-2.5 bg-slate-100 text-slate-500 font-bold rounded-xl text-sm"
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => setExpandedId(ticket.id)}
                            className="flex items-center gap-2 text-primary text-sm font-bold hover:bg-primary/5 px-4 py-2 rounded-xl transition-all"
                          >
                            <span className="material-symbols-outlined text-lg">reply</span>
                            Reply
                          </button>
                          <button
                            onClick={() => handleAction(ticket.id, "resolve")}
                            className="flex items-center gap-2 text-emerald-600 text-sm font-bold hover:bg-emerald-50 px-4 py-2 rounded-xl transition-all"
                          >
                            <span className="material-symbols-outlined text-lg">check_circle</span>
                            Mark Resolved
                          </button>
                          <button
                            onClick={() => handleAction(ticket.id, "deny")}
                            className="flex items-center gap-2 text-red-500 text-sm font-bold hover:bg-red-50 px-4 py-2 rounded-xl transition-all"
                          >
                            <span className="material-symbols-outlined text-lg">cancel</span>
                            Deny
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
