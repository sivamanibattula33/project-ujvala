import React from "react";

export default function Reports() {
  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-10">
        <div>
          <p className="text-[var(--color-primary)] font-semibold text-sm tracking-wide uppercase mb-1">Academic Insights</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline">Institutional Reporting Hub</h2>
          <p className="text-[var(--color-on-surface-variant)] max-w-xl mt-2 leading-relaxed">
            Generate comprehensive academic performance data, monitor faculty attendance, and schedule recurring exports for university administration.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="bg-[var(--color-surface-container-highest)] text-[var(--color-primary)] px-5 py-2.5 rounded-xl font-semibold text-sm transition-all hover:bg-white hover:shadow-sm">
            View Data Glossary
          </button>
          <button className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-container)] text-white px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Custom Report Generator
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-[var(--color-surface-container-lowest)] rounded-2xl p-8 shadow-[0px_12px_32px_rgba(25,28,30,0.04)] relative overflow-hidden group border border-slate-100/50">
            <div className="flex items-center gap-3 mb-8">
              <span className="material-symbols-outlined text-[var(--color-primary-container)] text-3xl" data-icon="ios_share">ios_share</span>
              <h3 className="text-xl font-bold font-headline">Standard Export Modules</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 bg-[var(--color-surface-container-low)] rounded-xl border border-transparent hover:border-primary-container/20 hover:bg-white transition-all group/card">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[var(--color-primary)] shadow-sm">
                    <span className="material-symbols-outlined" data-icon="fact_check">fact_check</span>
                  </div>
                  <span className="bg-emerald-100 text-emerald-700 text-[10px] font-bold px-2 py-1 rounded">DAILY SYNC</span>
                </div>
                <h4 className="font-bold text-slate-900 mb-1 font-headline">Attendance Records</h4>
                <p className="text-xs text-[var(--color-on-surface-variant)] mb-6 leading-relaxed">Detailed faculty and student presence logs including late arrivals.</p>
                <div className="flex items-center gap-2">
                  <button className="flex-1 bg-white border border-[var(--color-outline-variant)]/30 text-slate-700 py-2 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm" data-icon="csv">csv</span> CSV
                  </button>
                  <button className="flex-1 bg-white border border-[var(--color-outline-variant)]/30 text-slate-700 py-2 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm" data-icon="table_chart">table_chart</span> XLSX
                  </button>
                </div>
              </div>

              <div className="p-6 bg-[var(--color-surface-container-low)] rounded-xl border border-transparent hover:border-primary-container/20 hover:bg-white transition-all group/card">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-[var(--color-primary)] shadow-sm">
                    <span className="material-symbols-outlined" data-icon="grade">grade</span>
                  </div>
                  <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-1 rounded">SEMESTER</span>
                </div>
                <h4 className="font-bold text-slate-900 mb-1 font-headline">Academic Performance</h4>
                <p className="text-xs text-[var(--color-on-surface-variant)] mb-6 leading-relaxed">Grade distributions, GPA averages, and individual student transcripts.</p>
                <div className="flex items-center gap-2">
                  <button className="flex-1 bg-white border border-[var(--color-outline-variant)]/30 text-slate-700 py-2 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm" data-icon="picture_as_pdf">picture_as_pdf</span> PDF
                  </button>
                  <button className="flex-1 bg-white border border-[var(--color-outline-variant)]/30 text-slate-700 py-2 rounded-lg text-xs font-bold hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                    <span className="material-symbols-outlined text-sm" data-icon="csv">csv</span> CSV
                  </button>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-8 border-t border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-4 font-headline">Comprehensive Reports</h4>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-[var(--color-surface-container-low)] p-4 rounded-xl flex items-center gap-4 hover:bg-[var(--color-primary-container)] hover:text-white transition-all group/btn">
                  <span className="material-symbols-outlined text-[var(--color-primary)] group-hover/btn:text-white" data-icon="event_note">event_note</span>
                  <div className="text-left">
                    <p className="text-sm font-bold leading-tight font-headline">Monthly Recap</p>
                    <p className="text-[10px] opacity-70">Summary of department activity</p>
                  </div>
                </button>
                <button className="flex-1 bg-[var(--color-surface-container-low)] p-4 rounded-xl flex items-center gap-4 hover:bg-[var(--color-primary-container)] hover:text-white transition-all group/btn">
                  <span className="material-symbols-outlined text-[var(--color-primary)] group-hover/btn:text-white" data-icon="history_edu">history_edu</span>
                  <div className="text-left">
                    <p className="text-sm font-bold leading-tight font-headline">Semester Final</p>
                    <p className="text-[10px] opacity-70">Official validation report</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          <div className="bg-[var(--color-surface-container-lowest)] rounded-2xl p-8 shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100/50">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold font-headline">Recent Exports Log</h3>
              <button className="text-[var(--color-primary)] text-xs font-bold hover:underline">Clear History</button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-surface)] hover:bg-slate-50 transition-colors border-l-4 border-blue-500">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined" data-icon="description">description</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Attendance_CS_Q3_2023.csv</p>
                    <p className="text-[10px] text-slate-500">Generated on Oct 12, 2023 • 2.4 MB</p>
                  </div>
                </div>
                <button className="p-2 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 rounded-lg transition-colors">
                  <span className="material-symbols-outlined" data-icon="download">download</span>
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-surface)] hover:bg-slate-50 transition-colors border-l-4 border-orange-400">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined" data-icon="picture_as_pdf">picture_as_pdf</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Semester_Final_Marks_BatchA.pdf</p>
                    <p className="text-[10px] text-slate-500">Generated on Oct 10, 2023 • 14.8 MB</p>
                  </div>
                </div>
                <button className="p-2 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 rounded-lg transition-colors">
                  <span className="material-symbols-outlined" data-icon="download">download</span>
                </button>
              </div>

              <div className="flex items-center justify-between p-4 rounded-xl bg-[var(--color-surface)] hover:bg-slate-50 transition-colors border-l-4 border-emerald-400">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-slate-100 flex items-center justify-center text-slate-400">
                    <span className="material-symbols-outlined" data-icon="analytics">analytics</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-900">Faculty_Monthly_Engagement_Sept.xlsx</p>
                    <p className="text-[10px] text-slate-500">Generated on Oct 01, 2023 • 840 KB</p>
                  </div>
                </div>
                <button className="p-2 text-[var(--color-primary)] hover:bg-[var(--color-primary)]/5 rounded-lg transition-colors">
                  <span className="material-symbols-outlined" data-icon="download">download</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100">
            <div className="flex items-center gap-3 mb-6">
              <span className="material-symbols-outlined text-[var(--color-secondary)] font-bold" data-icon="schedule">schedule</span>
              <h3 className="text-lg font-bold font-headline">Scheduled Reports</h3>
            </div>
            <div className="space-y-4">
              <div className="p-4 rounded-xl bg-[var(--color-surface-container-low)] border border-transparent hover:border-secondary/20 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm font-bold text-slate-900 font-headline">Weekly Faculty Audit</p>
                  <span className="material-symbols-outlined text-slate-400 text-sm" data-icon="more_vert">more_vert</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium mb-3">
                  <span className="material-symbols-outlined text-xs" data-icon="event_repeat">event_repeat</span> Every Monday, 08:00 AM
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-blue-100 text-[8px] flex items-center justify-center font-bold">AT</div>
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-green-100 text-[8px] flex items-center justify-center font-bold">JD</div>
                  </div>
                  <span className="text-[10px] bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] px-2 py-0.5 rounded-full font-bold">ACTIVE</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[var(--color-surface-container-low)] border border-transparent hover:border-secondary/20 transition-all">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm font-bold text-slate-900 font-headline">Student Deficiency List</p>
                  <span className="material-symbols-outlined text-slate-400 text-sm" data-icon="more_vert">more_vert</span>
                </div>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-medium mb-3">
                  <span className="material-symbols-outlined text-xs" data-icon="event_repeat">event_repeat</span> 1st of every Month
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-blue-100 text-[8px] flex items-center justify-center font-bold">AT</div>
                  </div>
                  <span className="text-[10px] bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] px-2 py-0.5 rounded-full font-bold">ACTIVE</span>
                </div>
              </div>

              <button className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-slate-500 text-xs font-bold hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-all flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm" data-icon="add_circle">add_circle</span>
                New Automated Schedule
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-[var(--color-secondary)] to-[var(--color-on-secondary-container)] rounded-2xl p-6 text-white shadow-xl relative overflow-hidden group">
            <div className="relative z-10">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-white" data-icon="auto_awesome">auto_awesome</span>
              </div>
              <h4 className="text-xl font-bold mb-2 font-headline">AI-Powered Audit</h4>
              <p className="text-white/80 text-xs leading-relaxed mb-6">
                Our system detected a 12% improvement in attendance reporting speed this month compared to last semester.
              </p>
              <button className="bg-white text-[var(--color-on-secondary-container)] px-4 py-2 rounded-lg text-xs font-bold hover:bg-[var(--color-secondary-fixed)] transition-colors">
                Generate Insight Report
              </button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-all duration-700"></div>
          </div>

          <div className="bg-[var(--color-surface-container-low)] rounded-2xl p-6">
            <h4 className="text-sm font-bold mb-4 font-headline">Export Guidelines</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm mt-0.5" data-icon="check_circle">check_circle</span>
                <p className="text-[11px] text-[var(--color-on-surface-variant)]">CSV files use UTF-8 encoding for multi-language support.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm mt-0.5" data-icon="check_circle">check_circle</span>
                <p className="text-[11px] text-[var(--color-on-surface-variant)]">Transcripts in PDF format are digitally signed by the HOD office.</p>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-[var(--color-primary)] text-sm mt-0.5" data-icon="info">info</span>
                <p className="text-[11px] text-[var(--color-on-surface-variant)]">Archives are kept for 5 years as per University policy.</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  );
}
