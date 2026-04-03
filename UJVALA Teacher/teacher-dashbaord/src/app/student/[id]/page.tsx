"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  section: string;
  cgpa: number;
  midTerm: number;
  internal: number;
  assignment: number;
  totalProgress: number;
  status: string;
  atRisk: boolean;
  email?: string;
  phone?: string;
  attendance?: number;
}

export default function StudentProfilePage() {
  const params = useParams();
  const studentId = params.id as string;
  
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

  useEffect(() => {
    fetchStudentProfile();
  }, [studentId]);

  const fetchStudentProfile = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/teacher/students/${studentId}`);
      const contentType = res.headers.get("content-type") || "";
      
      if (!contentType.includes("application/json")) {
        console.error("Backend not available – received HTML instead of JSON");
        return;
      }
      
      const json = await res.json();
      if (json.success) {
        setStudent(json.data);
      }
    } catch (err) {
      console.error("Failed to fetch student profile", err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Excellence": return "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20";
      case "On Track": return "bg-primary/10 text-primary ring-primary/20";
      case "Needs Support": return "bg-error/10 text-error ring-error/20";
      default: return "bg-slate-500/10 text-slate-600 ring-slate-500/20";
    }
  };

  if (loading) {
    return (
      <div className="p-8 max-w-7xl mx-auto w-full">
        <div className="animate-pulse">
          <div className="h-8 bg-slate-200 rounded w-64 mb-4"></div>
          <div className="h-4 bg-slate-200 rounded w-96 mb-8"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="h-32 bg-slate-200 rounded"></div>
            <div className="h-32 bg-slate-200 rounded"></div>
            <div className="h-32 bg-slate-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="p-8 max-w-7xl mx-auto w-full">
        <div className="text-center py-20">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Student Not Found</h1>
          <p className="text-slate-500">The student profile you're looking for doesn't exist.</p>
          <button 
            onClick={() => window.history.back()}
            className="mt-4 px-4 py-2 bg-primary text-white rounded-lg"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto w-full space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => window.history.back()}
            className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div>
            <h1 className="text-3xl font-extrabold font-headline text-on-surface tracking-tight">
              Student Profile
            </h1>
            <p className="text-slate-500 mt-1 font-medium">
              Detailed academic and performance information
            </p>
          </div>
        </div>
      </div>

      {/* Student Info Card */}
      <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-slate-100">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-2xl">
            {student.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-on-surface">{student.name}</h2>
            <div className="flex flex-wrap gap-4 mt-2 text-sm">
              <span className="text-slate-500">Roll No: <span className="font-medium text-slate-700">{student.rollNumber}</span></span>
              <span className="text-slate-500">Section: <span className="font-medium text-slate-700">{student.section}</span></span>
              <span className="text-slate-500">CGPA: <span className="font-medium text-slate-700">{student.cgpa}</span></span>
            </div>
            <div className="mt-4">
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(student.status)}`}>
                {student.status}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Performance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary">analytics</span>
            <h3 className="font-bold text-on-surface">Mid Term</h3>
          </div>
          <p className="text-3xl font-extrabold text-on-surface">{student.midTerm}</p>
          <p className="text-sm text-slate-500 mt-1">Out of 100</p>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary">assignment</span>
            <h3 className="font-bold text-on-surface">Internal</h3>
          </div>
          <p className="text-3xl font-extrabold text-on-surface">{student.internal}</p>
          <p className="text-sm text-slate-500 mt-1">Out of 100</p>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary">grading</span>
            <h3 className="font-bold text-on-surface">Assignment</h3>
          </div>
          <p className="text-3xl font-extrabold text-on-surface">{student.assignment}</p>
          <p className="text-sm text-slate-500 mt-1">Out of 100</p>
        </div>

        <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3 mb-2">
            <span className="material-symbols-outlined text-primary">trending_up</span>
            <h3 className="font-bold text-on-surface">Total Progress</h3>
          </div>
          <p className="text-3xl font-extrabold text-on-surface">{student.totalProgress}%</p>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mt-2">
            <div 
              className={`h-full rounded-full ${student.totalProgress >= 80 ? 'bg-emerald-500' : (student.totalProgress >= 65 ? 'bg-primary' : 'bg-amber-500')}`} 
              style={{ width: `${student.totalProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-slate-100">
        <h3 className="font-bold text-lg text-on-surface mb-6">Academic Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="font-medium text-slate-500 mb-2">Performance Status</h4>
            <p className="text-sm text-slate-700">
              {student.atRisk ? "Student is at risk and needs additional support" : "Student is performing well within expected standards"}
            </p>
          </div>
          <div>
            <h4 className="font-medium text-slate-500 mb-2">Section Information</h4>
            <p className="text-sm text-slate-700">
              Currently enrolled in Section {student.section} with consistent academic performance
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
