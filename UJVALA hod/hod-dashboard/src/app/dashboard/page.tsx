import React from "react";

export default function Dashboard() {
  return (
    <>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-headline font-extrabold text-slate-900 tracking-tight">HOD Overview</h2>
          <p className="text-slate-500 font-medium">Department of Computer Science &amp; Engineering | Academic Year 2023-24</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-[var(--color-surface-container-low)] text-slate-700 rounded-lg text-sm font-semibold hover:bg-slate-200 transition-colors flex items-center gap-2">
            <span className="material-symbols-outlined text-lg" data-icon="calendar_month">calendar_month</span>
            This Semester
          </button>
          <button className="px-4 py-2 bg-[var(--color-primary)] text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
            Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] relative overflow-hidden group border border-slate-100/50">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-[var(--color-primary)]" data-icon="groups">groups</span>
          </div>
          <p className="text-slate-500 text-sm font-semibold mb-1">Dept. Attendance</p>
          <h3 className="text-4xl font-headline font-extrabold text-slate-900">88%</h3>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-teal-600">
            <span className="material-symbols-outlined text-sm" data-icon="trending_up">trending_up</span>
            <span>+2.4% from last week</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] relative overflow-hidden group border border-slate-100/50">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-[var(--color-primary)]" data-icon="school">school</span>
          </div>
          <p className="text-slate-500 text-sm font-semibold mb-1">Total Faculty</p>
          <h3 className="text-4xl font-headline font-extrabold text-slate-900">45</h3>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-slate-400">
            <span className="material-symbols-outlined text-sm" data-icon="check_circle">check_circle</span>
            <span>Full Strength</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] relative overflow-hidden group border border-slate-100/50">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-[var(--color-primary)]" data-icon="meeting_room">meeting_room</span>
          </div>
          <p className="text-slate-500 text-sm font-semibold mb-1">Active Classes</p>
          <h3 className="text-4xl font-headline font-extrabold text-slate-900">18</h3>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-blue-600">
            <span className="material-symbols-outlined text-sm" data-icon="info">info</span>
            <span>Current Session</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] relative overflow-hidden group border-l-4 border-l-[var(--color-error)] border border-slate-100/50">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="material-symbols-outlined text-6xl text-[var(--color-error)]" data-icon="pending_actions">pending_actions</span>
          </div>
          <p className="text-slate-500 text-sm font-semibold mb-1">Open OD Requests</p>
          <h3 className="text-4xl font-headline font-extrabold text-[var(--color-error)]">07</h3>
          <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[var(--color-error)]">
            <span className="material-symbols-outlined text-sm" data-icon="warning">warning</span>
            <span>Action Required</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-8 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100/50">
            <div className="flex justify-between items-center mb-8">
              <h4 className="text-xl font-headline font-bold text-slate-900">Branch Performance Trends</h4>
              <div className="flex gap-4">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-[var(--color-primary)]"></span> CSE
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-teal-500"></span> EEE
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="w-3 h-3 rounded-full bg-slate-300"></span> MECH
                </div>
              </div>
            </div>
            <div className="h-64 flex items-end justify-between gap-4">
              <div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 rounded-t-lg h-24 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-slate-300 h-[60%]"></div>
                  <div className="absolute bottom-0 w-full bg-teal-500 h-[80%]"></div>
                  <div className="absolute bottom-0 w-full bg-[var(--color-primary)] h-[95%]"></div>
                </div>
                <span className="text-[10px] text-center font-bold text-slate-400 uppercase">Sem 1</span>
              </div>
              <div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 rounded-t-lg h-32 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-slate-300 h-[50%]"></div>
                  <div className="absolute bottom-0 w-full bg-teal-500 h-[70%]"></div>
                  <div className="absolute bottom-0 w-full bg-[var(--color-primary)] h-[85%]"></div>
                </div>
                <span className="text-[10px] text-center font-bold text-slate-400 uppercase">Sem 2</span>
              </div>
              <div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 rounded-t-lg h-48 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-slate-300 h-[65%]"></div>
                  <div className="absolute bottom-0 w-full bg-teal-500 h-[75%]"></div>
                  <div className="absolute bottom-0 w-full bg-[var(--color-primary)] h-[92%]"></div>
                </div>
                <span className="text-[10px] text-center font-bold text-slate-400 uppercase">Sem 3</span>
              </div>
              <div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 rounded-t-lg h-60 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-slate-300 h-[45%]"></div>
                  <div className="absolute bottom-0 w-full bg-teal-500 h-[82%]"></div>
                  <div className="absolute bottom-0 w-full bg-[var(--color-primary)] h-[88%]"></div>
                </div>
                <span className="text-[10px] text-center font-bold text-slate-400 uppercase">Sem 4</span>
              </div>
              <div className="flex-1 flex flex-col justify-end gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 rounded-t-lg h-40 relative overflow-hidden">
                  <div className="absolute bottom-0 w-full bg-slate-300 h-[55%]"></div>
                  <div className="absolute bottom-0 w-full bg-teal-500 h-[65%]"></div>
                  <div className="absolute bottom-0 w-full bg-[var(--color-primary)] h-[78%]"></div>
                </div>
                <span className="text-[10px] text-center font-bold text-slate-400 uppercase">Sem 5</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100/50">
            <div className="flex justify-between items-center mb-6">
              <h4 className="text-xl font-headline font-bold text-slate-900">Subject Difficulty Heatmap</h4>
              <span className="text-xs font-semibold text-slate-400">Based on Student Feedback &amp; Grades</span>
            </div>
            <div className="grid grid-cols-6 gap-2">
              <div className="aspect-square bg-blue-100 rounded-lg flex items-center justify-center text-[10px] font-bold text-blue-700">DSA</div>
              <div className="aspect-square bg-blue-500 rounded-lg flex items-center justify-center text-[10px] font-bold text-white">OS</div>
              <div className="aspect-square bg-blue-200 rounded-lg flex items-center justify-center text-[10px] font-bold text-blue-800">DBMS</div>
              <div className="aspect-square bg-blue-700 rounded-lg flex items-center justify-center text-[10px] font-bold text-white">COA</div>
              <div className="aspect-square bg-blue-300 rounded-lg flex items-center justify-center text-[10px] font-bold text-blue-900">TOC</div>
              <div className="aspect-square bg-blue-900 rounded-lg flex items-center justify-center text-[10px] font-bold text-white">ML</div>
              <div className="aspect-square bg-blue-400 rounded-lg flex items-center justify-center text-[10px] font-bold text-white">WEB</div>
              <div className="aspect-square bg-blue-100 rounded-lg flex items-center justify-center text-[10px] font-bold text-blue-700">CN</div>
              <div className="aspect-square bg-blue-600 rounded-lg flex items-center justify-center text-[10px] font-bold text-white">AI</div>
              <div className="aspect-square bg-blue-200 rounded-lg flex items-center justify-center text-[10px] font-bold text-blue-800">PY</div>
              <div className="aspect-square bg-blue-800 rounded-lg flex items-center justify-center text-[10px] font-bold text-white">JAVA</div>
              <div className="aspect-square bg-blue-300 rounded-lg flex items-center justify-center text-[10px] font-bold text-blue-900">C++</div>
            </div>
            <div className="mt-4 flex justify-end gap-4 items-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Complexity Scale</span>
              <div className="flex gap-1">
                <div className="w-4 h-4 rounded bg-blue-100"></div>
                <div className="w-4 h-4 rounded bg-blue-300"></div>
                <div className="w-4 h-4 rounded bg-blue-500"></div>
                <div className="w-4 h-4 rounded bg-blue-700"></div>
                <div className="w-4 h-4 rounded bg-blue-900"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100/50">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-blue-50 text-[var(--color-primary)] rounded-lg">
                <span className="material-symbols-outlined" data-icon="monitoring">monitoring</span>
              </div>
              <h4 className="font-headline font-bold text-slate-900 leading-tight">Faculty Efficiency</h4>
            </div>
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold">MK</div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Dr. Mala K.</p>
                    <p className="text-[10px] text-teal-600 font-medium">94% Efficiency</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-teal-500 text-lg" data-icon="trending_up">trending_up</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold">RB</div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Prof. Rahul B.</p>
                    <p className="text-[10px] text-teal-600 font-medium">88% Efficiency</p>
                  </div>
                </div>
                <span className="material-symbols-outlined text-teal-500 text-lg" data-icon="trending_up">trending_up</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center text-[10px] font-bold text-red-600">SJ</div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Mr. Suresh J.</p>
                    <p className="text-[10px] text-red-600 font-bold">62% Efficiency</p>
                  </div>
                </div>
                <div className="bg-red-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">Flagged</div>
              </div>
            </div>
            <button className="w-full mt-6 text-[var(--color-primary)] text-xs font-bold hover:underline">View All Analytics</button>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-xl overflow-hidden relative">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
            <div className="flex items-center gap-3 mb-6 relative">
              <span className="material-symbols-outlined text-blue-400" data-icon="settings_input_component">settings_input_component</span>
              <h4 className="font-headline font-bold">Hardware Status</h4>
            </div>
            <div className="space-y-4 relative">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></span>
                  <span className="text-sm font-medium text-slate-300">ESP32 Gateways</span>
                </div>
                <span className="text-lg font-bold">40 Total</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-teal-400 w-[95%]"></div>
              </div>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Online</p>
                  <p className="text-xl font-headline font-bold text-teal-400">38</p>
                </div>
                <div className="bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Offline</p>
                  <p className="text-xl font-headline font-bold text-red-500">02</p>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-between text-[10px] text-slate-400">
              <span>Last sync: 2 mins ago</span>
              <button className="text-blue-400 font-bold hover:text-blue-300">Run Diagnostics</button>
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100/50">
            <div className="flex justify-between items-center mb-4">
              <h4 className="font-headline font-bold text-slate-900">Pending Approvals</h4>
              <span className="bg-red-50 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full">07</span>
            </div>
            <div className="space-y-4">
              <div className="p-3 bg-slate-50 rounded-2xl group hover:bg-slate-100 transition-colors cursor-pointer border border-slate-100">
                <div className="flex justify-between items-start mb-1">
                  <p className="text-xs font-bold text-slate-900">Aryan Sharma (III-CSE)</p>
                  <span className="text-[10px] text-slate-400">10m ago</span>
                </div>
                <p className="text-[10px] text-slate-500 line-clamp-1 mb-2">Requesting OD for National Hackathon Participation...</p>
                <div className="flex gap-2">
                  <button className="flex-1 py-1.5 bg-[var(--color-primary)] text-white text-[10px] font-bold rounded-lg transition-transform active:scale-95">Approve</button>
                  <button className="flex-1 py-1.5 bg-white text-slate-600 text-[10px] font-bold rounded-lg border border-slate-200 hover:bg-slate-50 transition-transform active:scale-95">Decline</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
