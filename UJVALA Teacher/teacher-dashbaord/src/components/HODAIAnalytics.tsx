"use client";

import { useState } from "react";

export default function HODAIAnalytics() {
  const [departmentAnalysis, setDepartmentAnalysis] = useState<string | null>(null);
  const [facultyInsights, setFacultyInsights] = useState<string | null>(null);
  const [academicPlanning, setAcademicPlanning] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'department' | 'faculty' | 'planning'>('department');

  const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api").replace(/\/+$/, "");

  async function readJsonOrLog(res: Response, label: string) {
    const ct = res.headers.get("content-type") || "";
    if (!ct.includes("application/json")) {
      const text = await res.text();
      console.error(`${label}: expected JSON, got ${res.status}`, text.slice(0, 200));
      return null;
    }
    try {
      return await res.json();
    } catch (e) {
      console.error(`${label}: invalid JSON`, e);
      return null;
    }
  }

  const getDepartmentAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/hod/ai/department-analysis`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ timeframe: 'current_semester' })
      });
      const json = await readJsonOrLog(res, "Department analysis");
      if (json?.success) setDepartmentAnalysis(json.data);
    } catch (error) {
      console.error('Error getting department analysis:', error);
    } finally {
      setLoading(false);
    }
  };

  const getFacultyInsights = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/hod/ai/faculty-insights`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
      });
      const json = await readJsonOrLog(res, "Faculty insights");
      if (json?.success) setFacultyInsights(json.data);
    } catch (error) {
      console.error('Error getting faculty insights:', error);
    } finally {
      setLoading(false);
    }
  };

  const getAcademicPlanning = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/hod/ai/academic-planning`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          semester: 'next',
          goals: 'improve_academic_performance' 
        })
      });
      const json = await readJsonOrLog(res, "Academic planning");
      if (json?.success) setAcademicPlanning(json.data);
    } catch (error) {
      console.error('Error getting academic planning:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabClick = (tab: 'department' | 'faculty' | 'planning') => {
    setActiveTab(tab);
    if (tab === 'department' && !departmentAnalysis) getDepartmentAnalysis();
    else if (tab === 'faculty' && !facultyInsights) getFacultyInsights();
    else if (tab === 'planning' && !academicPlanning) getAcademicPlanning();
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-50">
        <h3 className="font-bold text-lg text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">insights</span>
          AI-Powered Department Analytics
        </h3>
      </div>

      <div className="p-6">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-xl w-fit">
          <button
            onClick={() => handleTabClick('department')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'department' 
                ? 'bg-white shadow-sm text-primary' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Department Analysis
          </button>
          <button
            onClick={() => handleTabClick('faculty')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'faculty' 
                ? 'bg-white shadow-sm text-primary' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Faculty Insights
          </button>
          <button
            onClick={() => handleTabClick('planning')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'planning' 
                ? 'bg-white shadow-sm text-primary' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Academic Planning
          </button>
        </div>

        {/* Content */}
        <div className="min-h-[200px]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
              <span className="ml-2 text-slate-500">AI is analyzing department data...</span>
            </div>
          ) : (
            <div className="prose prose-sm max-w-none">
              {activeTab === 'department' && (
                <div>
                  {departmentAnalysis ? (
                    <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
                      {departmentAnalysis}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <span className="material-symbols-outlined text-4xl text-slate-300">business</span>
                      <p className="text-slate-500 mt-2">Click to generate department analysis</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'faculty' && (
                <div>
                  {facultyInsights ? (
                    <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
                      {facultyInsights}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <span className="material-symbols-outlined text-4xl text-slate-300">groups</span>
                      <p className="text-slate-500 mt-2">Click to generate faculty insights</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'planning' && (
                <div>
                  {academicPlanning ? (
                    <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
                      {academicPlanning}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <span className="material-symbols-outlined text-4xl text-slate-300">calendar_month</span>
                      <p className="text-slate-500 mt-2">Click to generate academic planning recommendations</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
          {activeTab === 'department' && (
            <button
              onClick={getDepartmentAnalysis}
              disabled={loading}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : 'Regenerate Analysis'}
            </button>
          )}
          {activeTab === 'faculty' && (
            <button
              onClick={getFacultyInsights}
              disabled={loading}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : 'Generate Faculty Insights'}
            </button>
          )}
          {activeTab === 'planning' && (
            <button
              onClick={getAcademicPlanning}
              disabled={loading}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Planning...' : 'Generate Academic Plan'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
