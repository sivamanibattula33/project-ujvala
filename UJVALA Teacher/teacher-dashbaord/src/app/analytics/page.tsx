"use client";

import { useState, useEffect } from "react";

interface AnalyticsData {
  totalStudents: number;
  passRate: number;
  passedCount: number;
  failedCount: number;
  averageCgpa: number;
  atRiskCount: number;
  topPerformers: {
    name: string;
    cgpa: number;
    rollNumber: string;
  }[];
}

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);

  const API_URL = process.env.NEXT_PUBLIC_API_URL ? `${process.env.NEXT_PUBLIC_API_URL}/teacher/analytics` : "http://localhost:3000/api/teacher/analytics";

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const contentType = res.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        console.error("Backend not available – received HTML instead of JSON. Ensure backend is running on port 3000.");
        return;
      }
      const json = await res.json();
      if (json.success) {
        setData(json.data);
      }
    } catch (err) {
      console.error("Failed to fetch analytics", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="p-20 text-center animate-pulse text-slate-400 font-bold uppercase tracking-widest text-xs">
        Aggregating class analytics from database...
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Page Header */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold headline-font text-on-surface tracking-tight font-headline">
            Class Analytics
          </h1>
          <p className="text-on-surface-variant text-sm mt-1">
            Cohort: Spring 2025 • Section AI-C • Total Enrolled: {data.totalStudents}
          </p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={fetchAnalytics}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface-container-high text-on-surface-variant font-semibold text-sm hover:bg-surface-container-highest transition-colors"
          >
            <span className="material-symbols-outlined text-lg">sync</span>
            Refresh
          </button>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-12 gap-8">
        {/* AI Insights Panel (Bento Style Wide) */}
        <div className="col-span-12 lg:col-span-8 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 border border-white/40 shadow-sm relative overflow-hidden">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-primary/10 rounded-full blur-3xl"></div>
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white">
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
            <h2 className="text-xl font-bold font-headline text-primary">
              AI Academic Insights
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 relative z-10">
            {/* Insight 1 */}
            <div className="bg-white/60 backdrop-blur-md rounded-xl p-5 border border-white flex gap-4 hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-error/10 text-error flex items-center justify-center">
                <span className="material-symbols-outlined">trending_down</span>
              </div>
              <div>
                <p className="text-xs font-bold text-error uppercase tracking-wider mb-1">
                  Attention Required
                </p>
                <p className="text-on-surface font-semibold text-base leading-snug">
                  {data.atRiskCount} students are currently underperforming in key modules.
                </p>
                <button className="mt-3 text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                  Schedule Remedial Session{" "}
                  <span className="material-symbols-outlined text-sm">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
            {/* Insight 2 */}
            <div className="bg-white/60 backdrop-blur-md rounded-xl p-5 border border-white flex gap-4 hover:shadow-md transition-shadow">
              <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-secondary/10 text-secondary flex items-center justify-center">
                <span className="material-symbols-outlined">trending_up</span>
              </div>
              <div>
                <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-1">
                  Success Metric
                </p>
                <p className="text-on-surface font-semibold text-base leading-snug">
                  Improving trend with an average GPA of {data.averageCgpa}
                </p>
                <button className="mt-3 text-primary text-xs font-bold flex items-center gap-1 hover:underline">
                  View Detailed Stats{" "}
                  <span className="material-symbols-outlined text-sm">
                    chevron_right
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Pass/Fail Gauge */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest rounded-2xl p-8 flex flex-col items-center justify-center shadow-sm">
          <h3 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant mb-6 self-start">
            Pass/Fail Ratio
          </h3>
          <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Svg Gauge */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                className="text-surface-container-high"
                cx="96"
                cy="96"
                fill="transparent"
                r="80"
                stroke="currentColor"
                strokeWidth="14"
              ></circle>
              <circle
                className="text-primary rounded-full transition-all duration-1000"
                cx="96"
                cy="96"
                fill="transparent"
                r="80"
                stroke="currentColor"
                strokeDasharray="502.4"
                strokeDashoffset={502.4 - (502.4 * data.passRate) / 100}
                strokeWidth="14"
              ></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-extrabold font-headline text-on-surface">
                {data.passRate}%
              </span>
              <span className="text-xs font-semibold text-on-surface-variant uppercase">
                Pass Rate
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 w-full mt-8 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">{data.passedCount.toString().padStart(2, '0')}</p>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase">
                Passed
              </p>
            </div>
            <div className="text-center border-l border-surface-container">
              <p className="text-2xl font-bold text-error">{data.failedCount.toString().padStart(2, '0')}</p>
              <p className="text-[10px] text-on-surface-variant font-bold uppercase">
                Failed
              </p>
            </div>
          </div>
        </div>

        {/* Subject Performance Bar Chart */}
        <div className="col-span-12 bg-surface-container-lowest rounded-3xl p-8 shadow-sm">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-xl font-bold font-headline text-on-surface">
                Subject Average Progress
              </h3>
              <p className="text-sm text-on-surface-variant">
                Comparative performance based on current internal assessments
              </p>
            </div>
          </div>
          <div className="space-y-8">
            {/* These subjects match the resources.md list */}
            {['Communicative English', 'Diff Equations', 'Chemistry', 'Data Structures'].map((sub, i) => {
              const percentages = [88, 72, 81, 94];
              const p = percentages[i];
              return (
                <div key={sub} className="space-y-2">
                  <div className="flex justify-between text-sm font-bold font-headline">
                    <span>{sub}</span>
                    <span className="text-primary">{p}%</span>
                  </div>
                  <div className="relative h-4 w-full bg-surface-container rounded-full overflow-hidden">
                    <div 
                      className={`absolute top-0 left-0 h-full bg-primary rounded-full transition-all duration-1000`} 
                      style={{ width: `${p}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Student Distribution Bento Cards */}
        <div className="col-span-12 md:col-span-8 bg-surface-container-low rounded-2xl p-6">
          <h4 className="text-xs font-bold text-secondary uppercase tracking-widest mb-4">
            Current Honor Students
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.topPerformers.map((s, i) => (
              <div key={s.rollNumber} className="flex items-center gap-3 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-secondary-container/20 text-secondary flex items-center justify-center font-black text-sm">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">{s.name}</p>
                  <p className="text-[10px] text-on-surface-variant font-mono">{s.rollNumber}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-extrabold text-secondary">{s.cgpa} CGPA</p>
                  <p className="text-[9px] text-slate-400 font-bold uppercase">Excellence</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-span-12 md:col-span-4 bg-tertiary/5 rounded-2xl p-6 border border-tertiary/10">
          <h4 className="text-xs font-bold text-tertiary uppercase tracking-widest mb-4">
            Academic Risk Alert
          </h4>
          <div className="bg-white rounded-xl p-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-tertiary/10 text-tertiary flex items-center justify-center">
                <span className="material-symbols-outlined">person_alert</span>
              </div>
              <div>
                <p className="text-3xl font-extrabold font-headline text-tertiary leading-none">
                  {data.atRiskCount.toString().padStart(2, '0')}
                </p>
                <p className="text-[10px] text-on-surface-variant font-bold uppercase mt-1">
                  Critical Focus Area
                </p>
              </div>
            </div>
            <button className="w-8 h-8 rounded-full border border-tertiary/20 flex items-center justify-center text-tertiary hover:bg-tertiary hover:text-white transition-colors">
              <span className="material-symbols-outlined text-sm">warning</span>
            </button>
          </div>
          <p className="mt-4 text-xs text-on-surface-variant leading-relaxed">
            Students with CGPA &lt; 7.0 require immediate attention as per Institution Policy.
          </p>
        </div>
      </div>
    </div>
  );
}
