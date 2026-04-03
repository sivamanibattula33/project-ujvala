"use client";

import { useState } from "react";

interface AIInsightsProps {
  studentId: string;
  studentName: string;
  studentData: any;
}

export default function AIInsights({ studentId, studentName, studentData }: AIInsightsProps) {
  const [insights, setInsights] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'analysis' | 'feedback' | 'recommendations'>('analysis');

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

  const getStudentAnalysis = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/teacher/ai/analyze-student/${studentId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ totalProgress: studentData.totalProgress })
      });
      const json = await readJsonOrLog(res, "Student analysis");
      if (json?.success) setInsights(json.data);
    } catch (error) {
      console.error('Error getting student analysis:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateFeedback = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/teacher/ai/generate-feedback/${studentId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ assessmentType: 'Mid-term Examination' })
      });
      const json = await readJsonOrLog(res, "Generate feedback");
      if (json?.success) setFeedback(json.data);
    } catch (error) {
      console.error('Error generating feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRecommendations = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/teacher/ai/recommendations/${studentId}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ totalProgress: studentData.totalProgress })
      });
      const json = await readJsonOrLog(res, "Recommendations");
      if (json?.success) setRecommendations(json.data);
    } catch (error) {
      console.error('Error getting recommendations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleTabClick = (tab: 'analysis' | 'feedback' | 'recommendations') => {
    setActiveTab(tab);
    if (tab === 'analysis' && !insights) getStudentAnalysis();
    else if (tab === 'feedback' && !feedback) generateFeedback();
    else if (tab === 'recommendations' && !recommendations) getRecommendations();
  };

  return (
    <div className="bg-surface-container-lowest rounded-2xl shadow-sm border border-slate-100">
      <div className="px-6 py-4 border-b border-slate-50">
        <h3 className="font-bold text-lg text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">psychology</span>
          AI Insights for {studentName}
        </h3>
      </div>

      <div className="p-6">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-6 bg-slate-100 p-1 rounded-xl w-fit">
          <button
            onClick={() => handleTabClick('analysis')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'analysis' 
                ? 'bg-white shadow-sm text-primary' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Performance Analysis
          </button>
          <button
            onClick={() => handleTabClick('feedback')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'feedback' 
                ? 'bg-white shadow-sm text-primary' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Generate Feedback
          </button>
          <button
            onClick={() => handleTabClick('recommendations')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'recommendations' 
                ? 'bg-white shadow-sm text-primary' 
                : 'text-slate-600 hover:text-slate-800'
            }`}
          >
            Academic Recommendations
          </button>
        </div>

        {/* Content */}
        <div className="min-h-[200px]">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full"></div>
              <span className="ml-2 text-slate-500">AI is analyzing...</span>
            </div>
          ) : (
            <div className="prose prose-sm max-w-none">
              {activeTab === 'analysis' && (
                <div>
                  {insights ? (
                    <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
                      {insights}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <span className="material-symbols-outlined text-4xl text-slate-300">analytics</span>
                      <p className="text-slate-500 mt-2">Click to generate AI analysis</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'feedback' && (
                <div>
                  {feedback ? (
                    <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
                      {feedback}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <span className="material-symbols-outlined text-4xl text-slate-300">rate_review</span>
                      <p className="text-slate-500 mt-2">Click to generate AI feedback</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'recommendations' && (
                <div>
                  {recommendations ? (
                    <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">
                      {recommendations}
                    </div>
                  ) : (
                    <div className="text-center py-8">
                      <span className="material-symbols-outlined text-4xl text-slate-300">lightbulb</span>
                      <p className="text-slate-500 mt-2">Click to get AI recommendations</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex gap-2">
          {activeTab === 'analysis' && (
            <button
              onClick={getStudentAnalysis}
              disabled={loading}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : 'Regenerate Analysis'}
            </button>
          )}
          {activeTab === 'feedback' && (
            <button
              onClick={generateFeedback}
              disabled={loading}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Generating...' : 'Generate New Feedback'}
            </button>
          )}
          {activeTab === 'recommendations' && (
            <button
              onClick={getRecommendations}
              disabled={loading}
              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Getting recommendations...' : 'Get New Recommendations'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
