"use client";

import { useState, useEffect } from "react";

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
}

export default function PerformancePage() {
  const [students, setStudents] = useState<Student[]>([]);
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [stats, setStats] = useState({
    avgGrade: "0.0",
    avgPercent: "0%",
    atRiskCount: 0
  });

  const API_URL = process.env.NEXT_PUBLIC_API_URL ? `${process.env.NEXT_PUBLIC_API_URL}/teacher/students` : "http://localhost:3000/api/teacher/students";

  useEffect(() => {
    fetchPerformanceData();
  }, []);

  const fetchPerformanceData = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        console.error("Backend not available – received HTML instead of JSON");
        return;
      }
      const json = await res.json();
      if (json.success) {
        const data = json.data;
        setStudents(data);
        setFilteredStudents(data); // Initialize filtered students
        
        // Calculate dynamic stats
        const totalCgpa = data.reduce((acc: number, s: Student) => acc + s.cgpa, 0);
        const avg = data.length > 0 ? (totalCgpa / data.length).toFixed(2) : "0.0";
        const avgPerc = data.length > 0 ? Math.round((totalCgpa / (data.length * 10)) * 100) : 0;
        const risk = data.filter((s: Student) => s.atRisk).length;

        setStats({
          avgGrade: `${avg} CGPA`,
          avgPercent: `${avgPerc}%`,
          atRiskCount: risk
        });
      }
    } catch (err) {
      console.error("Failed to fetch performance", err);
    } finally {
      setLoading(false);
    }
  };

  // Search functionality
  useEffect(() => {
    if (searchTerm === "") {
      setFilteredStudents(students);
    } else {
      const filtered = students.filter(student => 
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.section.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredStudents(filtered);
    }
  }, [searchTerm, students]);

  const handleStudentClick = (student: Student) => {
    // Navigate to student profile page
    window.location.href = `/student/${student.id}`;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Excellence": return "bg-emerald-500/10 text-emerald-600 ring-emerald-500/20";
      case "On Track": return "bg-primary/10 text-primary ring-primary/20";
      case "Needs Support": return "bg-error/10 text-error ring-error/20";
      default: return "bg-slate-500/10 text-slate-600 ring-slate-500/20";
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Page Title & Quick Stats */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-headline font-extrabold tracking-tight text-on-surface">
            Student Performance
          </h2>
          <p className="text-slate-500 mt-1 font-medium">
            Semester 02 • Real-time Academic Tracking
          </p>
        </div>
        <div className="flex gap-4">
          <div className="bg-surface-container-lowest px-5 py-3 rounded-xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-secondary-container/30 flex items-center justify-center text-secondary">
              <span className="material-symbols-outlined">trending_up</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter uppercase">
                Avg. Grade
              </p>
              <p className="text-xl font-extrabold text-on-surface">{stats.avgGrade} ({stats.avgPercent})</p>
            </div>
          </div>
          <div className="bg-surface-container-lowest px-5 py-3 rounded-xl flex items-center gap-4 shadow-sm">
            <div className="w-10 h-10 rounded-lg bg-error-container/30 flex items-center justify-center text-error">
              <span className="material-symbols-outlined">warning</span>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter uppercase">
                At Risk
              </p>
              <p className="text-xl font-extrabold text-on-surface">
                {stats.atRiskCount.toString().padStart(2, '0')} <span className="text-xs font-medium text-slate-400">Students</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Database Performance Table Module */}
      <div className="bg-surface-container-lowest rounded-2xl overflow-hidden shadow-sm border border-slate-100">
        <div className="px-6 py-5 flex items-center justify-between bg-surface-container-low/50">
          <h3 className="font-headline font-bold text-lg text-on-surface">
            Class Performance Grid
          </h3>
          <div className="flex items-center gap-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Search students..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 shadow-sm w-64"
              />
              <span className="material-symbols-outlined absolute left-3 top-2.5 text-slate-400 text-[18px]">
                search
              </span>
            </div>
            {searchTerm && (
              <div className="text-xs font-medium text-slate-500">
                Found {filteredStudents.length} student{filteredStudents.length !== 1 ? 's' : ''}
              </div>
            )}
            <button 
              onClick={fetchPerformanceData}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-primary flex items-center gap-1 shadow-sm border border-slate-100 active:scale-95 transition-transform"
            >
              <span className="material-symbols-outlined text-[16px]">sync</span>
              Sync Data
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low/30">
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Student Name
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Roll Number
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none text-center">
                  Mid Term
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none text-center">
                  Internal
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none text-center">
                  Assignment
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none">
                  Progress
                </th>
                <th className="px-6 py-4 text-[11px] font-extrabold text-slate-500 uppercase tracking-widest border-none text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan={7} className="text-center py-20 animate-pulse text-slate-400 font-bold uppercase tracking-widest text-xs">
                    Fetching academic profiles from database...
                  </td>
                </tr>
              ) : students.length === 0 ? (
                <tr>
                  <td colSpan={7} className="text-center py-20 text-slate-400 font-medium">
                    No student records found in database.
                  </td>
                </tr>
              ) : (
                filteredStudents.map(student => (
                  <tr key={student.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                          {student.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                        </div>
                        <button
                          onClick={() => handleStudentClick(student)}
                          className="font-bold text-sm text-on-surface hover:text-primary hover:underline transition-colors cursor-pointer"
                        >
                          {student.name}
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-500 font-mono text-[11px]">
                      {student.rollNumber}
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold text-center">{student.midTerm}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-center">{student.internal}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-center">{student.assignment}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-on-surface">
                          {student.totalProgress}%
                        </span>
                        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${student.totalProgress >= 80 ? 'bg-emerald-500' : (student.totalProgress >= 65 ? 'bg-primary' : 'bg-amber-500')}`} 
                            style={{ width: `${student.totalProgress}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${getStatusColor(student.status)}`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
