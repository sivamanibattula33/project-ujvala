import React from "react";

export default function Analytics() {
  return (
    <>
      <div className="flex items-end justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight mb-2 font-headline">Departmental Analytics</h2>
          <div className="flex items-center gap-3 text-sm font-medium text-slate-500">
            <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">calendar_month</span> AY 2023-24</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            <span className="flex items-center gap-1.5"><span className="material-symbols-outlined text-sm">layers</span> Semester II</span>
            <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
            <span className="flex items-center gap-1.5 text-[var(--color-secondary)]"><span className="material-symbols-outlined text-sm">update</span> Just updated</span>
          </div>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-5 py-2.5 border border-slate-200 bg-white hover:bg-slate-50 rounded-2xl font-bold text-sm text-slate-700 transition-all">
            <span className="material-symbols-outlined text-lg">filter_list</span>
            Filters
          </button>
          <button className="flex items-center gap-2 px-5 py-2.5 bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-container)] rounded-2xl font-bold text-sm shadow-lg shadow-primary/20 transition-all">
            <span className="material-symbols-outlined text-lg">file_download</span>
            Export Analytics
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        <section className="col-span-12 lg:col-span-8 bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-headline">Branch Performance</h3>
              <p className="text-sm font-medium text-slate-500 mt-1">Weighted average CGPA metrics across engineering streams</p>
            </div>
            <div className="flex p-1 bg-slate-100 rounded-xl">
              <button className="px-4 py-1.5 text-xs font-bold text-slate-500 rounded-lg transition-colors">Monthly</button>
              <button className="px-4 py-1.5 text-xs font-bold text-[var(--color-primary)] bg-white shadow-sm rounded-lg transition-all">Yearly View</button>
            </div>
          </div>
          <div className="relative h-80 w-full flex items-end justify-between px-6 pt-10">
            <div className="absolute inset-0 flex flex-col justify-between px-6 py-10 pointer-events-none opacity-40">
              <div className="w-full border-t border-dashed border-slate-200"></div>
              <div className="w-full border-t border-dashed border-slate-200"></div>
              <div className="w-full border-t border-dashed border-slate-200"></div>
              <div className="w-full border-t border-dashed border-slate-200"></div>
              <div className="w-full border-t border-slate-300"></div>
            </div>

            <div className="flex flex-col items-center gap-4 w-28 group relative z-10">
              <div className="absolute -top-8 bg-slate-900 text-white text-[11px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300">8.42 CGPA</div>
              <div className="w-14 bg-slate-50 rounded-t-2xl relative overflow-hidden h-60 flex items-end">
                <div className="w-full bg-gradient-to-t from-[var(--color-primary)] to-[var(--color-primary)] h-[84.2%] rounded-t-2xl transition-all duration-1000 ease-out group-hover:brightness-110"></div>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-slate-800">CSE</p>
                <p className="text-[10px] font-bold text-[var(--color-secondary)] uppercase tracking-tight">Top Tier</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 w-28 group relative z-10">
              <div className="absolute -top-8 bg-slate-900 text-white text-[11px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300">8.15 CGPA</div>
              <div className="w-14 bg-slate-50 rounded-t-2xl relative overflow-hidden h-60 flex items-end">
                <div className="w-full bg-gradient-to-t from-[var(--color-secondary)] to-[var(--color-secondary)] h-[81.5%] rounded-t-2xl transition-all duration-1000 ease-out group-hover:brightness-110"></div>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-slate-800">IT</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Consistent</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 w-28 group relative z-10">
              <div className="absolute -top-8 bg-slate-900 text-white text-[11px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300">7.95 CGPA</div>
              <div className="w-14 bg-slate-50 rounded-t-2xl relative overflow-hidden h-60 flex items-end">
                <div className="w-full bg-gradient-to-t from-[var(--color-primary)]/60 to-[var(--color-primary)]/80 h-[79.5%] rounded-t-2xl transition-all duration-1000 ease-out group-hover:brightness-110"></div>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-slate-800">EEE</p>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Stable</p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 w-28 group relative z-10">
              <div className="absolute -top-8 bg-slate-900 text-white text-[11px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300">7.12 CGPA</div>
              <div className="w-14 bg-slate-50 rounded-t-2xl relative overflow-hidden h-60 flex items-end">
                <div className="w-full bg-gradient-to-t from-slate-300 to-slate-400 h-[71.2%] rounded-t-2xl transition-all duration-1000 ease-out group-hover:brightness-110"></div>
              </div>
              <div className="text-center">
                <p className="text-sm font-bold text-slate-800">MECH</p>
                <p className="text-[10px] font-bold text-orange-500 uppercase tracking-tight">Critical</p>
              </div>
            </div>
          </div>
        </section>

        <section className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-[var(--color-primary)]/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60 font-headline">Risk Prediction AI</span>
                </div>
                <span className="material-symbols-outlined text-white/30">psychology</span>
              </div>
              <div className="flex items-center gap-5 mb-8">
                <div className="text-6xl font-extrabold tracking-tighter text-white font-headline">12</div>
                <div className="h-10 w-[1px] bg-white/20"></div>
                <div className="text-sm font-semibold leading-snug text-white/80">Students identified as<br/><span className="text-red-400">High Risk of Dropout</span></div>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5 mb-8 backdrop-blur-md">
                <div className="flex items-center gap-2 mb-3 text-[var(--color-secondary)]">
                  <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                  <span className="text-xs font-bold uppercase tracking-wider font-headline">AI Analysis</span>
                </div>
                <p className="text-[13px] text-white/70 leading-relaxed">
                  Critical decline in <span className="text-white font-semibold">Continuous Evaluation (CE)</span> scores detected in 2nd-year MECH. Correlation found with 15% drop in Lab Attendance.
                </p>
              </div>
              <button className="w-full py-4 bg-[var(--color-primary)] hover:bg-[var(--color-primary)]/90 text-white font-bold rounded-xl transition-all shadow-xl shadow-primary/30 text-sm flex items-center justify-center gap-2">
                Action: Review Student List
                <span className="material-symbols-outlined text-lg">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200/60 shadow-sm flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)] shrink-0">
              <span className="material-symbols-outlined text-xl" style={{ fontVariationSettings: "'FILL' 1" }}>emoji_objects</span>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-sm mb-1 font-headline">Faculty Insight</h4>
              <p className="text-xs text-slate-500 italic leading-relaxed">&quot;Department-wide engagement has increased by 12% following the implementation of hybrid learning modules.&quot;</p>
            </div>
          </div>
        </section>

        <section className="col-span-12 bg-white rounded-2xl p-8 shadow-sm border border-slate-200/60">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-10">
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-headline">Subject Difficulty Heatmap</h3>
              <p className="text-sm font-medium text-slate-500 mt-1">Benchmarking core subjects by average performance delta</p>
            </div>
            <div className="flex items-center gap-6 bg-slate-50 px-4 py-2 rounded-xl">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">Critical (&lt;40)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-orange-400"></span>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">Moderate (40-70)</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-secondary)]"></span>
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-tighter">Optimal (&gt;70)</span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-5">
            <div className="bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider font-headline">Thermodynamics</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-red-700">38</span>
                <span className="text-[10px] font-bold text-red-400">AVG</span>
              </div>
            </div>
            <div className="bg-orange-500/5 hover:bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-orange-700 uppercase tracking-wider font-headline">Data Structures</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-orange-800">54</span>
                <span className="text-[10px] font-bold text-orange-400">AVG</span>
              </div>
            </div>
            <div className="bg-orange-500/5 hover:bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-orange-700 uppercase tracking-wider font-headline">Electromagnetics</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-orange-800">48</span>
                <span className="text-[10px] font-bold text-orange-400">AVG</span>
              </div>
            </div>
            <div className="bg-[var(--color-secondary)]/5 hover:bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-[var(--color-secondary)] uppercase tracking-wider font-headline">Humanities</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-[var(--color-on-secondary-container)]">89</span>
                <span className="text-[10px] font-bold text-[var(--color-secondary)]/60">AVG</span>
              </div>
            </div>
            <div className="bg-[var(--color-secondary)]/5 hover:bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-[var(--color-secondary)] uppercase tracking-wider font-headline">Python Core</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-[var(--color-on-secondary-container)]">76</span>
                <span className="text-[10px] font-bold text-[var(--color-secondary)]/60">AVG</span>
              </div>
            </div>
            <div className="bg-orange-500/5 hover:bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-orange-700 uppercase tracking-wider font-headline">Microprocessors</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-orange-800">62</span>
                <span className="text-[10px] font-bold text-orange-400">AVG</span>
              </div>
            </div>

            <div className="bg-[var(--color-secondary)]/5 hover:bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-[var(--color-secondary)] uppercase tracking-wider font-headline">Database Sys</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-[var(--color-on-secondary-container)]">81</span>
                <span className="text-[10px] font-bold text-[var(--color-secondary)]/60">AVG</span>
              </div>
            </div>
            <div className="bg-red-500/5 hover:bg-red-500/10 border border-red-500/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-red-600 uppercase tracking-wider font-headline">Fluid Dynamics</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-red-700">42</span>
                <span className="text-[10px] font-bold text-red-400">AVG</span>
              </div>
            </div>
            <div className="bg-[var(--color-secondary)]/5 hover:bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-[var(--color-secondary)] uppercase tracking-wider font-headline">Web Tech</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-[var(--color-on-secondary-container)]">88</span>
                <span className="text-[10px] font-bold text-[var(--color-secondary)]/60">AVG</span>
              </div>
            </div>
            <div className="bg-orange-500/5 hover:bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-orange-700 uppercase tracking-wider font-headline">OS Design</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-orange-800">68</span>
                <span className="text-[10px] font-bold text-orange-400">AVG</span>
              </div>
            </div>
            <div className="bg-[var(--color-secondary)]/5 hover:bg-[var(--color-secondary)]/10 border border-[var(--color-secondary)]/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-[var(--color-secondary)] uppercase tracking-wider font-headline">AI &amp; Ethics</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-[var(--color-on-secondary-container)]">92</span>
                <span className="text-[10px] font-bold text-[var(--color-secondary)]/60">AVG</span>
              </div>
            </div>
            <div className="bg-orange-500/5 hover:bg-orange-500/10 border border-orange-500/20 rounded-2xl p-5 aspect-video flex flex-col justify-between transition-all cursor-pointer group">
              <span className="text-[10px] font-extrabold text-orange-700 uppercase tracking-wider font-headline">Mechanics</span>
              <div className="flex items-baseline gap-1 group-hover:scale-110 transition-transform origin-left">
                <span className="text-3xl font-extrabold text-orange-800">51</span>
                <span className="text-[10px] font-bold text-orange-400">AVG</span>
              </div>
            </div>
          </div>
        </section>

        <section className="col-span-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-7 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between group hover:border-primary/30 transition-all">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-primary)]/10 flex items-center justify-center text-[var(--color-primary)] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>groups</span>
              </div>
              <div>
                <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 font-headline">Total Enrollment</p>
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight font-headline">1,240</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-green-500">+4.2%</p>
              <p className="text-[10px] font-semibold text-slate-400">vs prev year</p>
            </div>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between group hover:border-[var(--color-secondary)]/30 transition-all">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-[var(--color-secondary)]/10 flex items-center justify-center text-[var(--color-secondary)] group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
              </div>
              <div>
                <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 font-headline">Placement Ready</p>
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight font-headline">94.2%</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-green-500">+1.5%</p>
              <p className="text-[10px] font-semibold text-slate-400">target: 98%</p>
            </div>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200/60 shadow-sm flex items-center justify-between group hover:border-orange-400/30 transition-all">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-orange-100 flex items-center justify-center text-orange-600 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>menu_book</span>
              </div>
              <div>
                <p className="text-[11px] font-extrabold text-slate-400 uppercase tracking-widest mb-1 font-headline">Active Research</p>
                <p className="text-3xl font-extrabold text-slate-900 tracking-tight font-headline">86</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs font-bold text-orange-500">8 new</p>
              <p className="text-[10px] font-semibold text-slate-400">this semester</p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
