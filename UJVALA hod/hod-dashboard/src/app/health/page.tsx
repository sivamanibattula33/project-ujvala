import React from "react";

export default function SystemHealth() {
  return (
    <>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold font-headline text-slate-900 mb-1 tracking-tight">System Health Overview</h2>
          <p className="text-[var(--color-on-surface-variant)]">Live telemetry and hardware status for Smart Campus ESP32 grid.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-[var(--color-surface-container-lowest)] text-[var(--color-on-surface)] px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-slate-100 transition-colors shadow-sm">
            <span className="material-symbols-outlined text-sm">download</span>
            System Logs
          </button>
          <button className="flex items-center gap-2 bg-[var(--color-primary)] text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:opacity-90 transition-all shadow-md">
            <span className="material-symbols-outlined text-sm">refresh</span>
            Force Sync All
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col gap-4 border border-slate-100/50">
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <span className="material-symbols-outlined">devices</span>
            </span>
            <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">+2 Today</span>
          </div>
          <div>
            <p className="text-[var(--color-on-surface-variant)] text-sm font-medium mb-1">Total Devices</p>
            <h3 className="text-2xl font-bold text-slate-900 font-headline">128 Units</h3>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col gap-4 border border-slate-100/50">
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-xl bg-green-50 text-green-600 flex items-center justify-center">
              <span className="material-symbols-outlined">sensors</span>
            </span>
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs font-bold text-green-600 uppercase tracking-wider">Active</span>
            </div>
          </div>
          <div>
            <p className="text-[var(--color-on-surface-variant)] text-sm font-medium mb-1">Online Now</p>
            <h3 className="text-2xl font-bold text-slate-900 font-headline">124 <span className="text-slate-400 font-normal text-lg">/ 128</span></h3>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col gap-4 border-l-4 border-l-[var(--color-error)] border border-slate-100/50">
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-xl bg-red-50 text-[var(--color-error)] flex items-center justify-center">
              <span className="material-symbols-outlined">build</span>
            </span>
            <span className="text-xs font-bold text-red-600 bg-red-50 px-2 py-1 rounded-full">Priority 1</span>
          </div>
          <div>
            <p className="text-[var(--color-on-surface-variant)] text-sm font-medium mb-1">Maintenance Alerts</p>
            <h3 className="text-2xl font-bold text-slate-900 font-headline">04 Issues</h3>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col gap-4 border border-slate-100/50">
          <div className="flex items-center justify-between">
            <span className="w-10 h-10 rounded-xl bg-[var(--color-secondary-container)] text-[var(--color-on-secondary-container)] flex items-center justify-center">
              <span className="material-symbols-outlined">history</span>
            </span>
            <span className="text-xs font-medium text-slate-400">99.8% Uptime</span>
          </div>
          <div>
            <p className="text-[var(--color-on-surface-variant)] text-sm font-medium mb-1">Avg. Last Sync</p>
            <h3 className="text-2xl font-bold text-slate-900 font-headline">42 Seconds</h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden border border-slate-100/50">
            <div className="p-6 border-b border-[var(--color-surface-container)] flex items-center justify-between">
              <h3 className="font-bold text-slate-900 font-headline">Device Grid Status</h3>
              <div className="flex gap-2">
                <span className="flex items-center gap-1.5 text-xs font-medium px-3 py-1 bg-[var(--color-surface-container)] rounded-full text-[var(--color-on-surface-variant)]">
                  All Blocks
                  <span className="material-symbols-outlined text-xs">keyboard_arrow_down</span>
                </span>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-xs text-[var(--color-on-surface-variant)] uppercase tracking-wider bg-[var(--color-surface-container-low)]">
                    <th className="px-6 py-4 font-bold">Classroom ID</th>
                    <th className="px-6 py-4 font-bold">Block</th>
                    <th className="px-6 py-4 font-bold">Device Status</th>
                    <th className="px-6 py-4 font-bold">Signal</th>
                    <th className="px-6 py-4 font-bold">Last Sync</th>
                    <th className="px-6 py-4 font-bold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-surface-container)]">
                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">CR-402</td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-sm">North Wing</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-sm font-medium text-green-700">Online</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-slate-400">
                        <span className="material-symbols-outlined text-lg text-blue-600">signal_cellular_4_bar</span>
                        <span className="text-xs font-medium text-slate-600">-52dBm</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-xs">2 mins ago</td>
                    <td className="px-6 py-4">
                      <button className="text-[var(--color-primary)] hover:underline text-sm font-medium">Logs</button>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">CR-105</td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-sm">South Wing</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-[var(--color-error)]">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-error)]"></span>
                        <span className="text-sm font-medium">Offline</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-slate-400">
                        <span className="material-symbols-outlined text-lg">signal_cellular_0_bar</span>
                        <span className="text-xs font-medium">No Link</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-xs">14 hours ago</td>
                    <td className="px-6 py-4">
                      <button className="text-[var(--color-error)] hover:underline text-sm font-medium">Restart</button>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">LAB-301</td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-sm">Tech Block</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-sm font-medium text-green-700">Online</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-slate-400">
                        <span className="material-symbols-outlined text-lg text-blue-600">signal_cellular_4_bar</span>
                        <span className="text-xs font-medium text-slate-600">-48dBm</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-xs">Just now</td>
                    <td className="px-6 py-4">
                      <button className="text-[var(--color-primary)] hover:underline text-sm font-medium">Logs</button>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">SEM-12</td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-sm">Admin Wing</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                        <span className="text-sm font-medium text-yellow-700">Lags</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-slate-400">
                        <span className="material-symbols-outlined text-lg text-yellow-500">signal_cellular_1_bar</span>
                        <span className="text-xs font-medium text-slate-600">-94dBm</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-xs">5 mins ago</td>
                    <td className="px-6 py-4">
                      <button className="text-[var(--color-primary)] hover:underline text-sm font-medium">Debug</button>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-semibold text-slate-900">CR-204</td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-sm">North Wing</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-sm font-medium text-green-700">Online</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-slate-400">
                        <span className="material-symbols-outlined text-lg text-blue-600">signal_cellular_3_bar</span>
                        <span className="text-xs font-medium text-slate-600">-65dBm</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-on-surface-variant)] text-xs">1 min ago</td>
                    <td className="px-6 py-4">
                      <button className="text-[var(--color-primary)] hover:underline text-sm font-medium">Logs</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-4 bg-[var(--color-surface-container-low)] flex justify-center border-t border-[var(--color-surface-container)]">
              <button className="text-sm text-[var(--color-primary)] font-bold hover:underline">View All 128 Nodes</button>
            </div>
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden border border-slate-100/50">
            <div className="p-5 border-b border-[var(--color-surface-container)] flex items-center justify-between">
              <h4 className="font-bold text-slate-900 font-headline">Topology Map</h4>
              <span className="material-symbols-outlined text-[var(--color-on-surface-variant)]">map</span>
            </div>
            <div className="relative h-64 bg-slate-100 flex items-center justify-center">
              <img alt="campus map diagram" className="w-full h-full object-cover opacity-50 grayscale contrast-125" data-alt="simplified vector architectural blueprint of a modern university campus layout with highlighted classroom nodes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB32HSwBba6KQ-JDO9w2SP36ldJLcwmxfxuRqAJF0Qo1vXLI0pCBi2M-p8x3LrAdkRAnjon8KVv0O_TMayNoL_OKyZHALzLFzs6rKPkZLxOJmaBEZZGUR4iltXwGBce-NVK1Hw_IOsemf0Qq4LpHcoYIz5T9NReWlWRqG6yQbuo19QCON87kGGJh5N2oQMXtaa3FzNoV5Dw-0G13cuQbLitUUd-41NUqdKU9cGj-vMMK7S8C2EslwBHwhc8su6BRv9CcQv3OXHpw5o"/>
              <div className="absolute top-1/4 left-1/3 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm ring-4 ring-green-500/20"></div>
              <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-[var(--color-error)] rounded-full border-2 border-white shadow-sm ring-4 ring-error/20"></div>
              <div className="absolute bottom-1/4 right-1/4 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm ring-4 ring-green-500/20"></div>
              <div className="absolute top-1/3 right-1/3 w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-sm ring-4 ring-green-500/20"></div>

              <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg text-xs font-medium border border-white/50">
                <div className="flex items-center gap-3 justify-center text-slate-600">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-500"></span> Online</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[var(--color-error)]"></span> Failure</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-yellow-500"></span> Latency</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] p-6 border border-slate-100/50">
            <h4 className="font-bold text-slate-900 mb-4 font-headline">Hardware Maintenance</h4>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 rounded-xl border-l-4 border-red-500 flex gap-4">
                <span className="material-symbols-outlined text-[var(--color-error)]">warning</span>
                <div>
                  <p className="text-sm font-bold text-slate-900">Critical Fault: CR-105</p>
                  <p className="text-xs text-[var(--color-on-surface-variant)] mt-1 leading-relaxed">ESP32 Module not responding to heartbeat. Potential power supply failure in South Wing.</p>
                  <button className="mt-2 text-xs font-bold text-[var(--color-error)] uppercase tracking-wider">Deploy Technician</button>
                </div>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border-l-4 border-blue-500 flex gap-4">
                <span className="material-symbols-outlined text-[var(--color-primary)]">update</span>
                <div>
                  <p className="text-sm font-bold text-slate-900">Firmware Update Pending</p>
                  <p className="text-xs text-[var(--color-on-surface-variant)] mt-1 leading-relaxed">24 nodes are running v1.0.8. Recommended update to v1.2.1 for security patches.</p>
                  <button className="mt-2 text-xs font-bold text-[var(--color-primary)] uppercase tracking-wider">Schedule Sync</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[var(--color-surface-container-low)] rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center border border-[var(--color-surface-container-high)]/50">
          <div className="flex-1">
            <h4 className="text-xl font-bold font-headline text-slate-900 mb-3">Network Utilization</h4>
            <p className="text-sm text-[var(--color-on-surface-variant)] leading-relaxed mb-6">Real-time data throughput from all edge devices to the central management server. Monitoring for packet collision and bandwidth spikes.</p>
            <div className="flex items-center gap-8">
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Incoming</p>
                <p className="text-xl font-bold text-[var(--color-primary)] font-headline">42.8 KB/s</p>
              </div>
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Outgoing</p>
                <p className="text-xl font-bold text-[var(--color-secondary)] font-headline">12.5 KB/s</p>
              </div>
            </div>
          </div>
          <div className="w-32 h-32 relative">
            <svg className="w-full h-full transform -rotate-90">
              <circle className="text-[var(--color-surface-container-highest)]" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeWidth="12"></circle>
              <circle className="text-[var(--color-primary)] transition-all duration-500" cx="64" cy="64" fill="transparent" r="58" stroke="currentColor" strokeDasharray="364.4" strokeDashoffset="145.7" strokeWidth="12"></circle>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-slate-900 leading-none">60%</span>
              <span className="text-[10px] text-[var(--color-on-surface-variant)] uppercase font-bold">Load</span>
            </div>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-low)] rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center border border-[var(--color-surface-container-high)]/50">
          <div className="flex-1">
            <h4 className="text-xl font-bold font-headline text-slate-900 mb-3">Server Latency</h4>
            <p className="text-sm text-[var(--color-on-surface-variant)] leading-relaxed mb-6">Latency performance for attendance logging across all clusters. Current response times are within the academic threshold.</p>
            <div className="space-y-4">
              <div className="flex justify-between text-xs font-bold text-[var(--color-on-surface-variant)]">
                <span>Main Node Response</span>
                <span>12ms</span>
              </div>
              <div className="w-full bg-[var(--color-surface-container-highest)] rounded-full h-2 overflow-hidden">
                <div className="bg-[var(--color-secondary)] w-3/4 h-full"></div>
              </div>
            </div>
          </div>
          <div className="hidden md:block">
            <div className="w-24 h-24 bg-[var(--color-surface-container-lowest)] rounded-2xl flex items-center justify-center text-[var(--color-secondary)] rotate-12 shadow-sm border border-white">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>speed</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
