import React from "react";

export default function LostFound() {
  return (
    <div className="space-y-8">
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col justify-between border border-slate-100/50">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-blue-50 rounded-xl text-[var(--color-primary)]">
              <span className="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
            </div>
            <span className="text-[10px] font-bold text-[var(--color-primary)] bg-[var(--color-primary-fixed)] px-2 py-0.5 rounded-full uppercase tracking-tighter">+12%</span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-[var(--color-on-surface)] font-headline">148</p>
            <p className="text-sm text-slate-500 font-medium">Total Items Found</p>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col justify-between border border-slate-100/50">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-emerald-50 rounded-xl text-[var(--color-secondary)]">
              <span className="material-symbols-outlined" data-icon="verified">verified</span>
            </div>
            <span className="text-[10px] font-bold text-[var(--color-secondary)] bg-[var(--color-secondary-container)] px-2 py-0.5 rounded-full uppercase tracking-tighter">82% Rate</span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-[var(--color-on-surface)] font-headline">121</p>
            <p className="text-sm text-slate-500 font-medium">Items Claimed</p>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col justify-between border-l-4 border-[var(--color-tertiary)] border border-slate-100/50">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-orange-50 rounded-xl text-[var(--color-tertiary)]">
              <span className="material-symbols-outlined" data-icon="pending_actions">pending_actions</span>
            </div>
            <span className="animate-pulse w-2 h-2 bg-[var(--color-tertiary)] rounded-full"></span>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-[var(--color-on-surface)] font-headline">27</p>
            <p className="text-sm text-slate-500 font-medium">Pending Verifications</p>
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col justify-between border border-slate-100/50">
          <div className="flex justify-between items-start">
            <div className="p-2 bg-slate-100 rounded-xl text-slate-600">
              <span className="material-symbols-outlined" data-icon="schedule">schedule</span>
            </div>
          </div>
          <div className="mt-4">
            <p className="text-3xl font-bold text-[var(--color-on-surface)] font-headline">4.2h</p>
            <p className="text-sm text-slate-500 font-medium">Avg. Claim Time</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden border border-slate-100/50">
            <div className="p-6 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h3 className="text-lg font-bold text-slate-900 font-headline">Recent Reports</h3>
              <div className="flex flex-wrap items-center gap-2">
                <select className="text-xs font-medium border-none bg-slate-100 rounded-lg focus:ring-[var(--color-primary)] py-1.5 pl-3 pr-8 outline-none">
                  <option>Category: All</option>
                  <option>Electronics</option>
                  <option>ID Cards</option>
                  <option>Personal items</option>
                </select>
                <select className="text-xs font-medium border-none bg-slate-100 rounded-lg focus:ring-[var(--color-primary)] py-1.5 pl-3 pr-8 outline-none">
                  <option>Status: Pending</option>
                  <option>Verified</option>
                  <option>Returned</option>
                </select>
                <button className="p-1.5 bg-slate-100 rounded-lg text-slate-500 hover:bg-slate-200 transition-colors">
                  <span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50/50">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Item Detail</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Date Reported</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest">Location</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-widest text-center">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <tr className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                          <span className="material-symbols-outlined text-slate-400" data-icon="smartphone">smartphone</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">iPhone 13 Pro</p>
                          <p className="text-xs text-slate-500">Graphite, transparent case</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium px-2 py-1 rounded-md bg-blue-50 text-blue-600">Electronics</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">Oct 24, 2023</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-slate-600">
                        <span className="material-symbols-outlined text-xs" data-icon="location_on">location_on</span>
                        Lib Room 402
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-[10px] font-bold uppercase tracking-tighter text-[var(--color-tertiary)] bg-[var(--color-tertiary-fixed)]/30 px-2 py-1 rounded-full">Pending</span>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                          <span className="material-symbols-outlined text-slate-400" data-icon="badge">badge</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">Student ID Card</p>
                          <p className="text-xs text-slate-500">ID: 2023-ENG-442</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium px-2 py-1 rounded-md bg-purple-50 text-purple-600">Identity</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">Oct 23, 2023</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-slate-600">
                        <span className="material-symbols-outlined text-xs" data-icon="location_on">location_on</span>
                        Main Cafeteria
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-[10px] font-bold uppercase tracking-tighter text-[var(--color-secondary)] bg-[var(--color-secondary-container)] px-2 py-1 rounded-full">Verified</span>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                          <span className="material-symbols-outlined text-slate-400" data-icon="laptop">laptop</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">Dell XPS 15</p>
                          <p className="text-xs text-slate-500">Silver, sticker on lid</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium px-2 py-1 rounded-md bg-blue-50 text-blue-600">Electronics</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">Oct 22, 2023</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-slate-600">
                        <span className="material-symbols-outlined text-xs" data-icon="location_on">location_on</span>
                        Block C Lobby
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-[10px] font-bold uppercase tracking-tighter text-slate-500 bg-slate-100 px-2 py-1 rounded-full">Returned</span>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                          <span className="material-symbols-outlined text-slate-400" data-icon="key">key</span>
                        </div>
                        <div>
                          <p className="text-sm font-bold text-slate-900">Car Keys</p>
                          <p className="text-xs text-slate-500">Audi fob, leather tag</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-xs font-medium px-2 py-1 rounded-md bg-amber-50 text-amber-600">Personal</span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">Oct 21, 2023</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-1 text-sm text-slate-600">
                        <span className="material-symbols-outlined text-xs" data-icon="location_on">location_on</span>
                        Faculty Parking
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="text-[10px] font-bold uppercase tracking-tighter text-[var(--color-tertiary)] bg-[var(--color-tertiary-fixed)]/30 px-2 py-1 rounded-full">Pending</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="p-4 border-t border-slate-50 flex justify-between items-center">
              <p className="text-xs text-slate-500">Showing 1-10 of 148 items</p>
              <div className="flex gap-2">
                <button className="px-3 py-1 text-xs font-bold text-slate-400 bg-slate-100 rounded-md">Prev</button>
                <button className="px-3 py-1 text-xs font-bold text-white bg-[var(--color-primary)] rounded-md shadow-sm">Next</button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <section className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white shadow-xl relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-32 h-32 bg-[var(--color-primary)]/20 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-[var(--color-secondary-fixed)]" data-icon="auto_awesome" data-weight="fill" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 font-headline">AI Match Suggestions</h3>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                    <span className="text-[10px] font-bold text-emerald-400 uppercase font-headline">96% Accuracy</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Match #824</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase font-bold tracking-tighter">Lost Report</p>
                    <p className="font-medium">iPhone 13, Black case</p>
                  </div>
                  <div className="space-y-1 border-l border-white/10 pl-2">
                    <p className="text-slate-400 uppercase font-bold tracking-tighter">Found Item</p>
                    <p className="font-medium">iPhone 13 Pro, Graphite</p>
                  </div>
                </div>
                <div className="pt-2 flex gap-2">
                  <button className="flex-1 text-[10px] font-bold py-1.5 bg-[var(--color-secondary)] text-white rounded-lg hover:opacity-90">Verify Claim</button>
                  <button className="px-2 text-slate-300 hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-lg" data-icon="visibility">visibility</span>
                  </button>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/10 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                    <span className="text-[10px] font-bold text-amber-400 uppercase font-headline">74% Match</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Match #829</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px]">
                  <div className="space-y-1">
                    <p className="text-slate-400 uppercase font-bold tracking-tighter">Lost Report</p>
                    <p className="font-medium">Blue Wallet, Nike</p>
                  </div>
                  <div className="space-y-1 border-l border-white/10 pl-2">
                    <p className="text-slate-400 uppercase font-bold tracking-tighter">Found Item</p>
                    <p className="font-medium">Fabric Wallet, Dark Blue</p>
                  </div>
                </div>
                <div className="pt-2 flex gap-2">
                  <button className="flex-1 text-[10px] font-bold py-1.5 bg-white/20 text-white rounded-lg hover:bg-white/30">Review Match</button>
                  <button className="px-2 text-slate-300 hover:text-white transition-colors">
                    <span className="material-symbols-outlined text-lg" data-icon="close">close</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          <div className="bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] p-6 space-y-4 border border-slate-100/50">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest font-headline">Active Claims Processing</h4>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[var(--color-primary)]">
                    <span className="material-symbols-outlined text-lg" data-icon="person">person</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">John Doe (Student)</p>
                    <p className="text-[10px] text-slate-500">Claiming: ID Card</p>
                  </div>
                </div>
                <button className="text-[var(--color-primary)] hover:text-[var(--color-primary-container)]">
                  <span className="material-symbols-outlined text-xl" data-icon="check_circle">check_circle</span>
                </button>
              </div>
              <div className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[var(--color-primary)]">
                    <span className="material-symbols-outlined text-lg" data-icon="person">person</span>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Prof. Miller</p>
                    <p className="text-[10px] text-slate-500">Claiming: Dell Laptop</p>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-[var(--color-primary)]">
                  <span className="material-symbols-outlined text-xl" data-icon="mail">mail</span>
                </button>
              </div>
            </div>
            <button className="w-full py-2.5 text-xs font-bold text-[var(--color-primary)] border border-[var(--color-primary)]/20 rounded-xl hover:bg-[var(--color-primary)]/5 transition-colors">
              View All Active Claims
            </button>
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-3xl p-8 shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-50 overflow-hidden relative group">
          <div className="relative z-10">
            <h3 className="text-2xl font-bold text-slate-900 mb-2 font-headline">Campus Map</h3>
            <p className="text-sm text-slate-500 mb-6">Hotspots where items are frequently found.</p>
            <div className="aspect-video rounded-2xl bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
              <img className="w-full h-full object-cover" data-alt="minimalist architectural campus map illustration with soft pastel colors and simplified building shapes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQTEMwyw-RIJtfhNuPp4Ib9QjX4MBpoeu0LvY0F_43J_PoIkHPPEHuU0WQ5WCVTxrgEffhD8zH35qGF9sxfzUeJr9sYXKYZQyIEr-jC45Z1vRYb7R43o-PIzy1nB3acXrRuWN-h1Q_g8wXAWrK1e62H9-BdacJU_uaqeL5KqraaJzIiPrVNbH_Iq7gCj2AUeqoqdLYbgSVl01IYexYpnOleYqXajP7rEHdKjvgqm_JgxPYtVrZR7f0nGuyD6H2P1CU9QVQ5RWLQMM"/>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-[var(--color-secondary)]/5 rounded-full -mr-16 -mb-16 transition-transform group-hover:scale-150 duration-700"></div>
        </div>

        <div className="md:col-span-2 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-3xl p-8 text-white relative flex flex-col justify-between shadow-xl">
          <div className="relative z-10">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-3xl font-bold mb-2 font-headline">Policy Compliance</h3>
                <p className="text-blue-100 max-w-md">98% of items reported within the last 30 days have been correctly logged and tagged according to university standards.</p>
              </div>
              <span className="material-symbols-outlined text-5xl opacity-30" data-icon="security">security</span>
            </div>
          </div>
          <div className="mt-8 flex gap-8 items-end relative z-10">
            <div>
              <p className="text-[10px] font-bold text-blue-200 uppercase tracking-widest mb-1 font-headline">Items Unclaimed (&gt;60 Days)</p>
              <p className="text-4xl font-bold font-headline">14</p>
            </div>
            <div className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden mb-2">
              <div className="h-full bg-white rounded-full w-[90%]"></div>
            </div>
            <button className="bg-white text-blue-700 px-6 py-2.5 rounded-xl font-bold text-sm shadow-lg hover:bg-blue-50 transition-all">Archive Old Items</button>
          </div>
        </div>
      </section>

      <div className="fixed bottom-8 right-8 z-50">
        <button className="flex items-center gap-2 bg-[var(--color-primary)] text-white px-6 py-4 rounded-full shadow-[0px_12px_48px_rgba(0,89,187,0.3)] hover:scale-105 active:scale-95 transition-all group">
          <span className="material-symbols-outlined" data-icon="download">download</span>
          <span className="font-bold text-sm">Download Monthly Report</span>
        </button>
      </div>
    </div>
  );
}
