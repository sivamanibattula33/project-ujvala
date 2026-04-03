"use client";

import React, { useEffect, useState } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { apiFetch, API_BASE } from "@/lib/apiFetch";

interface LeaveRequest {
  id: string;
  studentId: string;
  startDate: string;
  endDate: string;
  reason: string;
  status: "PENDING" | "APPROVED" | "DENIED";
  createdAt: string;
  student: {
    name: string;
    rollNumber: string;
    section: string;
  };
}

export default function ODApprovalsHOD() {
  const { teacher } = useAuth();
  const isHOD = teacher?.role === "HOD";
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isHOD) return;
    fetchRequests();
  }, [isHOD]);

  const fetchRequests = async () => {
    setLoading(true);
    const { data } = await apiFetch<LeaveRequest[]>(`${API_BASE}/hod/leave-requests`);
    if (data) setRequests(data);
    setLoading(false);
  };

  const handleStatusUpdate = async (id: string, newStatus: "APPROVED" | "DENIED") => {
    const { error } = await apiFetch(`${API_BASE}/hod/leave-requests/${id}`, {
      method: "PUT",
      body: JSON.stringify({ status: newStatus })
    });
    if (!error) fetchRequests();
  };

  if (!isHOD) {
    return <div className="p-10 text-center text-red-500 font-bold">Access Denied. HOD privileges required.</div>;
  }

  return (
    <div className="p-8 max-w-7xl mx-auto w-full animate-in fade-in duration-500">
      <div className="flex justify-between items-end mb-10 border-b border-slate-200 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline mb-2 flex items-center gap-3">
            <span className="p-2 bg-gradient-to-br from-red-400 to-red-600 rounded-xl text-white shadow-inner">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>fact_check</span>
            </span>
            OD Approvals
          </h2>
          <p className="text-slate-600 font-medium leading-relaxed">Exclusive HOD Portal: Grant or dismiss On-Duty & Leave Requests.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center">
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Pending Count</p>
          <p className="text-4xl font-headline font-extrabold text-amber-500">
            {requests.filter(r => r.status === "PENDING").length}
          </p>
        </div>
        <div className="bg-emerald-50 p-6 rounded-2xl shadow-sm border border-emerald-100 flex flex-col justify-center">
          <p className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-2">Approved This Term</p>
          <p className="text-4xl font-headline font-extrabold text-emerald-700">
            {requests.filter(r => r.status === "APPROVED").length}
          </p>
        </div>
        <div className="bg-rose-50 p-6 rounded-2xl shadow-sm border border-rose-100 flex flex-col justify-center">
          <p className="text-xs font-black text-rose-600 uppercase tracking-widest mb-2">Denied</p>
          <p className="text-4xl font-headline font-extrabold text-rose-700">
            {requests.filter(r => r.status === "DENIED").length}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center p-20">
            <div className="w-8 h-8 rounded-full border-4 border-slate-200 border-t-red-500 animate-spin"></div>
          </div>
        ) : requests.length === 0 ? (
          <div className="text-center p-20">
            <span className="material-symbols-outlined text-4xl text-slate-300 mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
            <p className="text-slate-500 font-bold">No leave requests found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Student</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Duration</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Reason</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">Status</th>
                  <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">HOD Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {requests.map(req => (
                  <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-slate-900">{req.student.name}</p>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">{req.student.rollNumber} • Sec {req.student.section}</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-xs font-bold text-slate-700">{req.startDate} to</p>
                      <p className="text-xs font-bold text-slate-700">{req.endDate}</p>
                    </td>
                    <td className="px-6 py-5 max-w-xs">
                      <p className="text-xs text-slate-600 font-medium leading-relaxed">{req.reason}</p>
                    </td>
                    <td className="px-6 py-5 text-center">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded border text-[9px] font-black uppercase tracking-widest ${
                        req.status === "PENDING" ? "bg-amber-50 text-amber-700 border-amber-200" :
                        req.status === "APPROVED" ? "bg-emerald-50 text-emerald-700 border-emerald-200" :
                        "bg-rose-50 text-rose-700 border-rose-200"
                      }`}>
                        {req.status}
                      </span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      {req.status === "PENDING" ? (
                        <div className="flex gap-2 justify-end">
                          <button 
                            onClick={() => handleStatusUpdate(req.id, "APPROVED")}
                            className="bg-emerald-50 text-emerald-600 hover:bg-emerald-500 hover:text-white px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all shadow-sm flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-[14px]">check</span>
                            Approve
                          </button>
                          <button 
                            onClick={() => handleStatusUpdate(req.id, "DENIED")}
                            className="bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white px-3 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all shadow-sm flex items-center gap-1"
                          >
                            <span className="material-symbols-outlined text-[14px]">close</span>
                            Deny
                          </button>
                        </div>
                      ) : (
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center justify-end gap-1">
                          <span className="material-symbols-outlined text-[14px]">lock</span>
                          Processed
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
