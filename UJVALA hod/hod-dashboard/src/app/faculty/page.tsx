import React from "react";

export default function Faculty() {
  return (
    <>
      <div className="flex justify-between items-end mb-10">
        <div>
          <nav className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-medium">
            <span>Performance</span>
            <span className="material-symbols-outlined text-[10px]">chevron_right</span>
            <span className="text-slate-600">Faculty Monitoring</span>
          </nav>
          <h2 className="text-3xl font-extrabold text-[var(--color-on-surface)] tracking-tight">Faculty Monitoring</h2>
          <p className="text-slate-500 mt-1">Real-time performance metrics and efficiency tracking for Q3 2024.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-[var(--color-surface-container-highest)] text-[var(--color-primary)] font-semibold px-5 py-2.5 rounded-xl hover:bg-[var(--color-surface-container-high)] transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">download</span>
            Export PDF
          </button>
          <button className="bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-container)] text-white font-semibold px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20 hover:opacity-90 active:scale-95 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-lg">add</span>
            Assign Review
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-8 mb-10">
        <div className="col-span-8 bg-[var(--color-surface-container-lowest)] rounded-[2rem] p-8 shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col border border-slate-100/50">
          <div className="flex justify-between items-start mb-8">
            <div>
              <h3 className="text-lg font-bold text-[var(--color-on-surface)]">Faculty Efficiency Trends</h3>
              <p className="text-sm text-slate-500">Handling efficiency across all departments over the last 6 months.</p>
            </div>
            <div className="flex bg-[var(--color-surface-container-low)] rounded-lg p-1">
              <button className="px-4 py-1.5 text-xs font-bold rounded-md bg-white shadow-sm text-[var(--color-primary)]">Monthly</button>
              <button className="px-4 py-1.5 text-xs font-semibold text-slate-500">Weekly</button>
            </div>
          </div>

          <div className="flex-1 flex items-end gap-4 h-64 px-4 relative">
            <div className="absolute inset-x-0 top-0 h-px bg-slate-100"></div>
            <div className="absolute inset-x-0 top-1/4 h-px bg-slate-100"></div>
            <div className="absolute inset-x-0 top-2/4 h-px bg-slate-100"></div>
            <div className="absolute inset-x-0 top-3/4 h-px bg-slate-100"></div>

            <div className="flex-1 bg-[var(--color-primary)]/10 rounded-t-xl relative group" style={{ height: "65%" }}>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--color-on-surface)] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">65%</div>
            </div>
            <div className="flex-1 bg-[var(--color-primary)]/20 rounded-t-xl relative group" style={{ height: "72%" }}>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--color-on-surface)] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">72%</div>
            </div>
            <div className="flex-1 bg-[var(--color-primary)]/40 rounded-t-xl relative group" style={{ height: "58%" }}>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--color-on-surface)] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">58%</div>
            </div>
            <div className="flex-1 bg-[var(--color-primary)]/60 rounded-t-xl relative group" style={{ height: "85%" }}>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--color-on-surface)] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">85%</div>
            </div>
            <div className="flex-1 bg-[var(--color-primary)]/80 rounded-t-xl relative group" style={{ height: "78%" }}>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--color-on-surface)] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">78%</div>
            </div>
            <div className="flex-1 bg-[var(--color-primary)] rounded-t-xl relative group" style={{ height: "92%" }}>
              <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-[var(--color-on-surface)] text-white text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">92%</div>
            </div>
          </div>
          <div className="flex justify-between mt-6 px-4 text-xs font-bold text-slate-400 uppercase tracking-widest">
            <span>Mar</span>
            <span>Apr</span>
            <span>May</span>
            <span>Jun</span>
            <span>Jul</span>
            <span>Aug</span>
          </div>
        </div>

        <div className="col-span-4 flex flex-col gap-6">
          <div className="bg-gradient-to-br from-[var(--color-tertiary-container)] to-[var(--color-tertiary)] p-8 rounded-[2rem] text-white shadow-xl relative overflow-hidden">
            <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-8xl opacity-10 rotate-12">warning</span>
            <h3 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Needs Attention</h3>
            <p className="text-4xl font-black mb-4">04</p>
            <p className="text-sm font-medium leading-relaxed opacity-90">Faculty members are currently flagged for low attendance efficiency or result dips.</p>
            <button className="mt-6 bg-white/20 backdrop-blur-md text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-white/30 transition-all">Review List</button>
          </div>
          <div className="bg-[var(--color-secondary-container)] p-8 rounded-[2rem] text-[var(--color-on-secondary-container)] shadow-sm flex-1 border border-slate-100/50">
            <h3 className="text-sm font-bold uppercase tracking-widest opacity-80 mb-2">Avg. Student Result</h3>
            <p className="text-4xl font-black mb-2">78.4%</p>
            <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
              <span className="material-symbols-outlined text-sm">trending_up</span>
              <span>+2.4% from last semester</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[var(--color-surface-container-lowest)] rounded-[2rem] overflow-hidden shadow-[0px_12px_32px_rgba(25,28,30,0.04)] border border-slate-100/50">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-white">
          <div>
            <h3 className="text-xl font-bold text-[var(--color-on-surface)]">Faculty Performance Index</h3>
            <p className="text-sm text-slate-500">Comparative analysis of active teaching staff.</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[var(--color-surface-container-low)] px-3 py-1.5 rounded-lg border border-slate-200/50">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Filter:</span>
              <select className="bg-transparent border-none text-xs font-bold text-[var(--color-on-surface)] p-0 focus:ring-0 cursor-pointer outline-none">
                <option>All Departments</option>
                <option>Computer Science</option>
                <option>Mathematics</option>
                <option>Physics</option>
              </select>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-slate-400 text-[10px] font-black uppercase tracking-[0.15em] bg-[var(--color-surface-container-low)]/50">
                <th className="px-8 py-5">Teacher Name</th>
                <th className="px-6 py-5">Department</th>
                <th className="px-6 py-5">Attendance Efficiency</th>
                <th className="px-6 py-5">Avg. Results</th>
                <th className="px-6 py-5">Status</th>
                <th className="px-8 py-5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <img className="w-10 h-10 rounded-full object-cover" data-alt="portrait of a professional male educator in his late 30s with a neat beard, academic office background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXEEFdHB04aDsL4ew7MgOkdr9w5eJ17oc6eQQ23wcsXXaTM5Fjz3KPf90oeHt4qs67PZBhTlQQwbvapNw6X-f_4v5BMH85eb2HFyxgMjKkXicZuo0-no2Ab0_5R_zDewg9Ev9GCIbrwq09HzuSBqG3COppDv3cmQxrX-Q86gHHg44rcbuLSfhoTVAQiMe5a-4k9QWD7DFHuatkZnhNTdyB56zJgao_3N6bhh2L783QEK7aYSsayF094mYjmnuccv1O7qwkX78J1h4"/>
                    <div>
                      <p className="text-sm font-bold text-[var(--color-on-surface)]">Prof. Julian Vane</p>
                      <p className="text-xs text-slate-400">Senior Lecturer</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">Computer Science</span>
                </td>
                <td className="px-6 py-5">
                  <div className="w-full max-w-[120px]">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-[var(--color-on-surface)]">94%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 rounded-full" style={{ width: "94%" }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 font-bold text-sm">88.5%</td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                    Excellent
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="p-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <img className="w-10 h-10 rounded-full object-cover" data-alt="portrait of a focused female educator with dark hair in a professional navy blazer, soft natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClnSravznxNkvpgsMyuBnfaK3q1B7n9Ns7lpOGGiXTi5uQhInKEwpiLP5MKphEWYsvoDih44vVa3PwBsltLfi4XYkQyTCQ96z8LbfyJQDMpJh9Ge5G89dABfNW5Pvz-LjAyBQycueOm1kpqRPTF6wgsLhos5hCI2DPMIpozDlTZZAOM4Mn-jXPsDC6Yc43wLqep-y1k7Qby1X1LDZpYx-Pq1B0Hv6DWVnE_UBuDfBHN0dSyv5zy3Gz7MszextZBCZysbowEnxCnys"/>
                    <div>
                      <p className="text-sm font-bold text-[var(--color-on-surface)]">Dr. Elena Kostic</p>
                      <p className="text-xs text-slate-400">Assistant Professor</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">Mathematics</span>
                </td>
                <td className="px-6 py-5">
                  <div className="w-full max-w-[120px]">
                    <div className="flex justify-between items-center mb-1 text-[var(--color-error)]">
                      <span className="text-xs font-bold">52%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--color-error)] rounded-full" style={{ width: "52%" }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 font-bold text-sm text-[var(--color-error)]">61.2%</td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase bg-[var(--color-error-container)] text-[var(--color-on-error-container)] px-2.5 py-1 rounded-md">
                    <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
                    Low performing
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="bg-[var(--color-error)] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">Urgent Action</button>
                  <button className="p-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors inline-block align-middle ml-2">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <img className="w-10 h-10 rounded-full object-cover" data-alt="friendly male professor in casual attire, blurred library background, warm natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA23-Fx0KUuIE-9K04tzMm2gYz2TnPRJXjywIUdaAtSzzHZ5olG8NwhmVEJHNwaWRs66U8NfO86zb18pFAyXfPZzMA-9K7DLZET97XP1Tt0C8yp_bSRrnfGE0U_E_o2PcHpDc1I0ph5PcdWdxcrjIyQWzhq-YcrxVRds4GFCDubavgth_6r85dzUEr8q8UdYCJ27F72A-WfQ_aLudkQumqpLpRYGaqvwkPBIF9eES5wE2N3EmABVd8wpP5PgGhzBiTro6lZPcmzIsM"/>
                    <div>
                      <p className="text-sm font-bold text-[var(--color-on-surface)]">Prof. Marcus Chen</p>
                      <p className="text-xs text-slate-400">Lecturer</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">Physics</span>
                </td>
                <td className="px-6 py-5">
                  <div className="w-full max-w-[120px]">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs font-bold text-[var(--color-on-surface)]">81%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--color-primary)] rounded-full" style={{ width: "81%" }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 font-bold text-sm">74.8%</td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase bg-[var(--color-surface-container)] text-slate-600 px-2.5 py-1 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400"></span>
                    Stable
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="p-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </td>
              </tr>

              <tr className="hover:bg-slate-50/80 transition-colors group">
                <td className="px-8 py-5">
                  <div className="flex items-center gap-4">
                    <img className="w-10 h-10 rounded-full object-cover" data-alt="portrait of a confident woman with short hair and glasses, academic setting, professional lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBz_dKZdV8wg8WVWtfjssIUvgvrfQ_CuIS2L-MOIEuSchhpXYFclX-NZcPmVkzeDY4Gqj5Cvlf25icQf6ZSup0Xw88XUFdP_ntdxbQTEuywpdL9jz8Phom961BgtOkj-XI-j2mWz_hmU3MtGHKUphXvY-4v5HcsS6KLfNP-_s3FGkk8HicSx9F6HnyxI11axxj5iXT0jkkTKKojcCGZ9HY5uNEEYE8MV62jTc4gdC6Pcw7gNscSdiEfUczaluvxqyWi0BMxYLilX0M"/>
                    <div>
                      <p className="text-sm font-bold text-[var(--color-on-surface)]">Dr. Sarah O&apos;Neil</p>
                      <p className="text-xs text-slate-400">Associate Professor</p>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">Computer Science</span>
                </td>
                <td className="px-6 py-5">
                  <div className="w-full max-w-[120px]">
                    <div className="flex justify-between items-center mb-1 text-[var(--color-error)]">
                      <span className="text-xs font-bold">58%</span>
                    </div>
                    <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div className="h-full bg-[var(--color-error)] rounded-full" style={{ width: "58%" }}></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5 font-bold text-sm text-[var(--color-error)]">65.0%</td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase bg-[var(--color-error-container)] text-[var(--color-on-error-container)] px-2.5 py-1 rounded-md">
                    <span className="material-symbols-outlined text-[12px]" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
                    Low performing
                  </span>
                </td>
                <td className="px-8 py-5 text-right">
                  <button className="bg-[var(--color-error)] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">Urgent Action</button>
                  <button className="p-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors inline-block align-middle ml-2">
                    <span className="material-symbols-outlined">more_vert</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="px-8 py-5 border-t border-slate-100 flex items-center justify-between bg-white/50">
          <p className="text-xs font-semibold text-slate-500 tracking-wide">Showing <span className="text-[var(--color-on-surface)]">4</span> of 32 faculty members</p>
          <div className="flex gap-2">
            <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined">chevron_left</span>
            </button>
            <button className="p-1.5 rounded-lg border border-slate-200 text-slate-400 hover:bg-slate-50 transition-colors">
              <span className="material-symbols-outlined">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-8">
        <div className="col-span-1 bg-white p-8 rounded-[2rem] border border-slate-100">
          <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-6">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>trending_up</span>
          </div>
          <h4 className="text-lg font-bold mb-2">High Efficiency Peak</h4>
          <p className="text-sm text-slate-500 leading-relaxed">Prof. Julian Vane recorded a department-high 94% efficiency this month. Consider him for the next Faculty Mentor role.</p>
        </div>

        <div className="col-span-1 bg-white p-8 rounded-[2rem] border border-slate-100">
          <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center mb-6">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
          </div>
          <h4 className="text-lg font-bold mb-2">Attendance Gaps</h4>
          <p className="text-sm text-slate-500 leading-relaxed">System identified a recurrent attendance handling gap on Tuesday mornings. Automated alerts sent to 3 faculty members.</p>
        </div>

        <div className="col-span-1 bg-white p-8 rounded-[2rem] border border-slate-100">
          <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center mb-6">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          </div>
          <h4 className="text-lg font-bold mb-2">Curriculum Impact</h4>
          <p className="text-sm text-slate-500 leading-relaxed">New lab-first approach in Physics has increased student average results by 12% across Prof. Chen&apos;s sections.</p>
        </div>
      </div>

      <div className="fixed bottom-10 right-10">
        <button className="w-16 h-16 bg-[var(--color-primary)] hover:bg-[var(--color-primary-container)] text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 group relative">
          <span className="material-symbols-outlined text-2xl group-hover:rotate-90 transition-transform">add</span>
          <div className="absolute right-full mr-4 bg-[var(--color-on-surface)] text-white text-xs font-bold px-3 py-2 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap shadow-xl">
            Create Assessment
          </div>
        </button>
      </div>
    </>
  );
}
