import React from "react";

export default function Insights() {
  return (
    <>
      <section className="grid grid-cols-12 gap-6 mb-10">
        <div className="col-span-8 bg-gradient-to-br from-[var(--color-primary)] to-[var(--color-primary-container)] p-8 rounded-3xl text-white relative overflow-hidden shadow-lg">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-md">
              <span className="material-symbols-outlined text-sm" data-icon="auto_awesome">auto_awesome</span>
              <span className="text-xs font-semibold tracking-wide">AI-DRIVEN PREDICTION</span>
            </div>
            <h3 className="text-2xl font-extrabold font-headline mb-2 leading-tight">Projected Graduation Risk: 12% Reductions</h3>
            <p className="text-[var(--color-primary-fixed)] leading-relaxed max-w-xl opacity-90">Based on recent mid-term marks and attendance patterns, 14 students are drifting towards the &quot;At-Risk&quot;quot;At-Risk&quot;At-Risk&quot;quot; category. Early intervention is recommended for Semester 4 Computer Science.</p>
            <div className="flex gap-4 mt-6">
              <button className="bg-white text-[var(--color-primary)] px-5 py-2 rounded-xl font-bold text-sm shadow-md hover:bg-[var(--color-surface-container-lowest)] transition-all">Generate Report</button>
              <button className="bg-[var(--color-primary-container)] border border-white/20 text-white px-5 py-2 rounded-xl font-bold text-sm hover:bg-white/10 transition-all">View Interventions</button>
            </div>
          </div>
          <div className="absolute right-[-10%] top-[-20%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute right-[5%] bottom-[-10%] w-40 h-40 bg-[var(--color-secondary)]/20 rounded-full blur-2xl"></div>
        </div>

        <div className="col-span-4 bg-[var(--color-secondary-container)] p-8 rounded-3xl relative overflow-hidden">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div>
              <p className="text-[var(--color-on-secondary-container)] font-bold text-sm mb-1">Attendance Trend</p>
              <p className="text-3xl font-black text-[var(--color-on-secondary-fixed-variant)] font-headline">94.2%</p>
            </div>
            <div className="h-24 flex items-end gap-1.5">
              <div className="flex-1 bg-[var(--color-on-secondary-container)]/20 rounded-t-lg h-[60%]"></div>
              <div className="flex-1 bg-[var(--color-on-secondary-container)]/20 rounded-t-lg h-[75%]"></div>
              <div className="flex-1 bg-[var(--color-on-secondary-container)]/20 rounded-t-lg h-[65%]"></div>
              <div className="flex-1 bg-[var(--color-on-secondary-container)]/40 rounded-t-lg h-[85%]"></div>
              <div className="flex-1 bg-[var(--color-on-secondary-container)]/60 rounded-t-lg h-[90%]"></div>
              <div className="flex-1 bg-[var(--color-primary)] rounded-t-lg h-full"></div>
            </div>
            <p className="text-xs text-[var(--color-on-secondary-container)]/80 mt-4">+2.4% from last academic week</p>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-12 gap-8">
        <div className="col-span-12 lg:col-span-7 space-y-6">
          <div className="flex justify-between items-end px-2">
            <div>
              <h4 className="text-lg font-extrabold text-[var(--color-on-surface)] font-headline tracking-tight">At-Risk Students</h4>
              <p className="text-sm text-[var(--color-on-surface-variant)] font-medium">Flagged for attendance &lt; 75% or performance drops</p>
            </div>
            <button className="text-[var(--color-primary)] font-bold text-sm flex items-center gap-1 hover:underline">
              View All <span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
            </button>
          </div>

          <div className="bg-[var(--color-surface-container-lowest)] rounded-[2rem] shadow-sm overflow-hidden p-2 border border-slate-100/50">
            <table className="w-full text-left border-separate border-spacing-y-2">
              <thead>
                <tr className="text-[var(--color-on-surface-variant)]/60 text-[10px] uppercase tracking-widest font-bold px-4">
                  <th className="pb-3 pl-6">Student</th>
                  <th className="pb-3">Course</th>
                  <th className="pb-3">Attendance</th>
                  <th className="pb-3">Risk Level</th>
                  <th className="pb-3 pr-6">Action</th>
                </tr>
              </thead>
              <tbody className="space-y-4">
                <tr className="bg-[var(--color-surface-container-low)]/40 rounded-2xl hover:bg-[var(--color-surface-container-low)] transition-colors group">
                  <td className="py-4 pl-6 rounded-l-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                        <img className="w-full h-full object-cover" data-alt="candid close-up of a young male student with dark hair and thoughtful expression" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDVS_xhz4l9WbmVEap7aSpQta3mESHoivUXbFSj_MbQE6qD1xgdFAdOns3TUxvNCM5-ySjuRj_ug4bBaEJkvDPTCulNUAzjFakfKd9lwGPY3GUygLN7oLKKly1ajoHa_1OjN-eVqrwG9ELDIl00leuMioiFgEP0N68CEqGsUtZ8hAOsz44EO6pljWOjvVw5y5eY1hC2B8tpqFGdgBZbscC_E_uHbPC3cKtgmSPzgpBwZqPeu1cBEF-erVHuffgvLzzv9ngWlps0CwQ"/>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[var(--color-on-surface)]">Julian Vance</p>
                        <p className="text-[11px] text-[var(--color-on-surface-variant)]">ID: CS-2023-042</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <p className="text-xs font-semibold">Adv. Data Structures</p>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[var(--color-surface-container-highest)] rounded-full overflow-hidden">
                        <div className="bg-[var(--color-error)] w-[68%] h-full"></div>
                      </div>
                      <span className="text-xs font-bold text-[var(--color-error)]">68%</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--color-error-container)] text-[var(--color-on-error-container)] text-[10px] font-bold uppercase">Critical</span>
                  </td>
                  <td className="py-4 pr-6 rounded-r-2xl">
                    <button className="p-2 rounded-full text-[var(--color-on-surface-variant)] hover:bg-white transition-all">
                      <span className="material-symbols-outlined text-lg" data-icon="mail">mail</span>
                    </button>
                  </td>
                </tr>

                <tr className="bg-[var(--color-surface-container-low)]/40 rounded-2xl hover:bg-[var(--color-surface-container-low)] transition-colors group">
                  <td className="py-4 pl-6 rounded-l-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                        <img className="w-full h-full object-cover" data-alt="smiling female university student with curly hair and glasses in a bright indoor setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNBIYUBtdH5A7k2tiWt4va7SgxqmDMqVHT71waEbqcDowutkPPK2k7ugfRdno9Q9PIPgngpdcL5-QXDY_NL8o3oVVkcQCJygBLMpsR0iZ8KYkbS1k_9hzXIwfvlGdxpHs_mKKa3FrS1gOQ8Ufs8GBDA6I_vzSo3R6mrtRbZQTOME9VfCasv0eWw2xS43zisVQgh1mPKc8paNxJep86S5QAh19EglHDwAgvNVkG-hYR-2GkxHgCc3OORo_EbtnECE36hV7vgzVwoN4"/>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[var(--color-on-surface)]">Elena Rodriguez</p>
                        <p className="text-[11px] text-[var(--color-on-surface-variant)]">ID: CS-2023-119</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <p className="text-xs font-semibold">Theory of Computation</p>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[var(--color-surface-container-highest)] rounded-full overflow-hidden">
                        <div className="bg-[var(--color-tertiary)] w-[74%] h-full"></div>
                      </div>
                      <span className="text-xs font-bold text-[var(--color-tertiary)]">74%</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--color-tertiary-fixed)] text-[var(--color-on-tertiary-fixed)] text-[10px] font-bold uppercase">Warning</span>
                  </td>
                  <td className="py-4 pr-6 rounded-r-2xl">
                    <button className="p-2 rounded-full text-[var(--color-on-surface-variant)] hover:bg-white transition-all">
                      <span className="material-symbols-outlined text-lg" data-icon="mail">mail</span>
                    </button>
                  </td>
                </tr>

                <tr className="bg-[var(--color-surface-container-low)]/40 rounded-2xl hover:bg-[var(--color-surface-container-low)] transition-colors group">
                  <td className="py-4 pl-6 rounded-l-2xl">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                        <img className="w-full h-full object-cover" data-alt="professional headshot of a serious young man with a slight beard in business casual attire" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBFZGfN0qG27zpHNJLbJqhwRqKzsdBNiPQHzQY7vZkvYwZUThVrb8SbyLpyWaD-xUVNhvTOJmJHOZAYG3z9MRyC-k4-ozWRmYH3RzM14Ry1OXBChhzd2h2-A29giQRcx1M2nyB_goJbxeQkx4j9z7HpJAzZv-4yR6TW5QLJm00jaS2U7510mPfmJFAeZXpnKolIVhZgmobejhpRdOtHbtNmAbDdAff3u3ApUkw0NCyFfKK3AR-iYQ9SIPTEzBvon8DHgydIeft7de8"/>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[var(--color-on-surface)]">Marcus Chen</p>
                        <p className="text-[11px] text-[var(--color-on-surface-variant)]">ID: CS-2023-088</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <p className="text-xs font-semibold">Digital Logic Design</p>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-[var(--color-surface-container-highest)] rounded-full overflow-hidden">
                        <div className="bg-[var(--color-error)] w-[62%] h-full"></div>
                      </div>
                      <span className="text-xs font-bold text-[var(--color-error)]">62%</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className="px-2.5 py-1 rounded-lg bg-[var(--color-error-container)] text-[var(--color-on-error-container)] text-[10px] font-bold uppercase">Critical</span>
                  </td>
                  <td className="py-4 pr-6 rounded-r-2xl">
                    <button className="p-2 rounded-full text-[var(--color-on-surface-variant)] hover:bg-white transition-all">
                      <span className="material-symbols-outlined text-lg" data-icon="mail">mail</span>
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="col-span-12 lg:col-span-5 space-y-6">
          <div className="flex justify-between items-end px-2">
            <div>
              <h4 className="text-lg font-extrabold text-[var(--color-on-surface)] font-headline tracking-tight">Attendance Alerts</h4>
              <p className="text-sm text-[var(--color-on-surface-variant)] font-medium">Nearing critical thresholds (75-78%)</p>
            </div>
          </div>
          <div className="bg-[var(--color-surface-container-low)] rounded-[2rem] p-6 space-y-4">
            <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border-l-4 border-[var(--color-primary)]">
              <div className="flex items-center gap-3">
                <div className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] p-2 rounded-xl">
                  <span className="material-symbols-outlined" data-icon="warning">warning</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--color-on-surface)]">Sophia Lane</p>
                  <p className="text-xs text-[var(--color-on-surface-variant)]">76.2% — 2 classes missed</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-[var(--color-on-surface-variant)]/40 bg-[var(--color-surface-container)] px-2 py-1 rounded">2H AGO</span>
            </div>

            <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border-l-4 border-[var(--color-primary)]">
              <div className="flex items-center gap-3">
                <div className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] p-2 rounded-xl">
                  <span className="material-symbols-outlined" data-icon="warning">warning</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--color-on-surface)]">Leo Sterling</p>
                  <p className="text-xs text-[var(--color-on-surface-variant)]">77.8% — 1 class missed</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-[var(--color-on-surface-variant)]/40 bg-[var(--color-surface-container)] px-2 py-1 rounded">5H AGO</span>
            </div>

            <div className="bg-white p-4 rounded-2xl flex items-center justify-between shadow-sm border-l-4 border-[var(--color-primary)]">
              <div className="flex items-center gap-3">
                <div className="bg-[var(--color-primary)]/10 text-[var(--color-primary)] p-2 rounded-xl">
                  <span className="material-symbols-outlined" data-icon="warning">warning</span>
                </div>
                <div>
                  <p className="text-sm font-bold text-[var(--color-on-surface)]">Ava Brooks</p>
                  <p className="text-xs text-[var(--color-on-surface-variant)]">75.5% — Borderline</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-[var(--color-on-surface-variant)]/40 bg-[var(--color-surface-container)] px-2 py-1 rounded">9H AGO</span>
            </div>

            <button className="w-full py-4 rounded-2xl border-2 border-dashed border-[var(--color-outline-variant)]/30 text-[var(--color-on-surface-variant)] font-bold text-sm hover:bg-white hover:border-[var(--color-primary)] transition-all">
              Schedule Parent Notification
            </button>
          </div>
        </div>

        <div className="col-span-12 space-y-6 mt-4">
          <div className="flex justify-between items-end px-2">
            <div>
              <h4 className="text-lg font-extrabold text-[var(--color-on-surface)] font-headline tracking-tight">Academic Excellence</h4>
              <p className="text-sm text-[var(--color-on-surface-variant)] font-medium">Top 5 performers across department semesters</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-[var(--color-secondary-fixed)] border-slate-100/50">
              <div className="relative w-16 h-16 mb-4">
                <img className="w-full h-full object-cover rounded-2xl" data-alt="close up headshot of a happy young man with short dark hair and vibrant eyes" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLro6zEM2_Mbh3L0OD-od9HhkNFGM9J5NO78ltq7CwLzCV8QHNPMIOrkMrua8RdiQu0bidbbv9vp0omOyE2JlKb6g5gtdcmAZOUum9Xi1wKHpWsj6WksTzvlftPLJg5zhNYS_hhlgBRsGC1NurhftaaF9MXG9gwx9rIPmKbUnI3P9TSFIXx4fv_pVkKLwYdr0vyEuGvOLgBbyMtSKpUuhk1H1TWYYhpfPdQ-NzKaw67BOyDGtnvZbduMSk60cn9SNs2ozMQd82Yto"/>
                <div className="absolute -top-2 -right-2 bg-[var(--color-secondary-fixed)] text-[var(--color-on-secondary-fixed)] w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">#1</div>
              </div>
              <p className="text-sm font-black text-[var(--color-on-surface)] mb-1">Adrian Wu</p>
              <p className="text-[10px] text-[var(--color-on-surface-variant)] font-bold tracking-wider mb-4">SEM 7 • CS</p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[var(--color-secondary)] text-sm" data-icon="star" data-weight="fill">star</span>
                <span className="text-sm font-extrabold text-[var(--color-on-surface)]">9.82 CGPA</span>
              </div>
            </div>

            <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-[var(--color-secondary-fixed)] border-slate-100/50">
              <div className="relative w-16 h-16 mb-4">
                <img className="w-full h-full object-cover rounded-2xl" data-alt="headshot of a serious female student with auburn hair in soft natural light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvYXIfnpobUFQ2is1n1ueBDpQGvHquYhaO2RAqOLCRnPuIqY8gkUxVvL-p01lK6I6FxE10hBI6OQ4muZ_ZZn5OUzJ6gl29Qq0yPMh4kWJFbhoLROC66L7T8ngrIRcZOXa1V1i0o1din6fTAc0U0OnfYPPkojMFwrVplhqiyeXmGDInYtcQeFjvbp1vr9JzQDHyUgvjdQj9Ibe79yOOe4slxBdXCp4NpLXPPC6AY_kpA1K-Q55PGaRVA59zQYyL_B-8mY6viMJy9U0"/>
                <div className="absolute -top-2 -right-2 bg-slate-200 text-slate-700 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">#2</div>
              </div>
              <p className="text-sm font-black text-[var(--color-on-surface)] mb-1">Sarah Croft</p>
              <p className="text-[10px] text-[var(--color-on-surface-variant)] font-bold tracking-wider mb-4">SEM 3 • AI/ML</p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[var(--color-secondary)] text-sm" data-icon="star" data-weight="fill">star</span>
                <span className="text-sm font-extrabold text-[var(--color-on-surface)]">9.65 CGPA</span>
              </div>
            </div>

            <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-[var(--color-secondary-fixed)] border-slate-100/50">
              <div className="relative w-16 h-16 mb-4">
                <img className="w-full h-full object-cover rounded-2xl" data-alt="portrait of a confident male university student wearing a simple dark t-shirt against a blurred classroom background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzcIG9lDXKjLxk8AtQ96v9HxVW4sQaXyZ5RJ5axvmPWlzzxVCbAHOMsVQfN2pKlQyJHO218vdey4rsjapN1-q5hweFOSN_-SDzJVLfDQDyVc1hCry8PQ1qdEIaxrRc8p-e6Vh1nBrlvUdqdtf19TCHGcgbkcl2RkJFxkD-EVu5DUxDUj5lkkzNVj0OyM1Ey94N5UVECKxotvJ3xVT5HzQgeyHmQH1fizzRW5Cz9SqZ9AFqAx2ZLdGbBQdPxqE4Q9_R9p2HUzu6Mjk"/>
                <div className="absolute -top-2 -right-2 bg-slate-100 text-slate-500 w-6 h-6 rounded-full flex items-center justify-center font-bold text-xs">#3</div>
              </div>
              <p className="text-sm font-black text-[var(--color-on-surface)] mb-1">David Okafor</p>
              <p className="text-[10px] text-[var(--color-on-surface-variant)] font-bold tracking-wider mb-4">SEM 5 • DATA</p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[var(--color-secondary)] text-sm" data-icon="star" data-weight="fill">star</span>
                <span className="text-sm font-extrabold text-[var(--color-on-surface)]">9.55 CGPA</span>
              </div>
            </div>

            <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-[var(--color-secondary-fixed)] border-slate-100/50">
              <div className="relative w-16 h-16 mb-4">
                <img className="w-full h-full object-cover rounded-2xl" data-alt="smiling young female student with short dark hair in a bright outdoor campus environment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfIADOBVBvbtRCuE7bfN9li7UrtG6sbVWrqWHLnvS2-VxzxFe0EpPIq-ofVZ4ADxim1z_bOy-StmUdXSS5ezo4AmjkB6HlXVoupE29YwH4ZXiIHN8WSnTb8zQbZovlV9O3xpU_wMV4UqUsIJMgN8dy7znqDoYGNb8TJIy8ehsarmW9SUrR_IvrwLV37mzbWlOhpOhdBtKB-QQR7Gg5-PGNj9vSRrpHAwRuwPOMWMyRYD0WBIcWY7dMUmQHOD1aXP6homatg7jbmb0"/>
                <div className="absolute -top-2 -right-2 text-slate-400 font-bold text-xs">#4</div>
              </div>
              <p className="text-sm font-black text-[var(--color-on-surface)] mb-1">Li Wei</p>
              <p className="text-[10px] text-[var(--color-on-surface-variant)] font-bold tracking-wider mb-4">SEM 7 • CS</p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[var(--color-secondary)] text-sm" data-icon="star" data-weight="fill">star</span>
                <span className="text-sm font-extrabold text-[var(--color-on-surface)]">9.42 CGPA</span>
              </div>
            </div>

            <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-3xl shadow-sm hover:shadow-md transition-all group border border-transparent hover:border-[var(--color-secondary-fixed)] border-slate-100/50">
              <div className="relative w-16 h-16 mb-4">
                <img className="w-full h-full object-cover rounded-2xl" data-alt="portrait of a stylish young man with glasses and a friendly smile in a modern office or university building" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5wde-coSgrtwpYf8eIy21FNg0uRNvW9wG4lKj-x1VtN_rRn4gvB7RIdxSFIkwgTs_gz0oymt_GHQoMYMopuU63orfGHi2EMCPjNrnkMP-aNDE76Mrdpz-5RTSKh2E9PTV92LbZQYMKlLD6GywgyOadQh34lyuZWl7NRbtLE3uhyHEoCab895aJ0JG9-GfYaHK9l4n-l-PoE-QQqh6aVpLStnYJIH3drBiMRgyOiMKjmf5V-JMe4C8PUqrJTEZ-bDjpfGxoL-KEtw"/>
                <div className="absolute -top-2 -right-2 text-slate-400 font-bold text-xs">#5</div>
              </div>
              <p className="text-sm font-black text-[var(--color-on-surface)] mb-1">Nigel Parks</p>
              <p className="text-[10px] text-[var(--color-on-surface-variant)] font-bold tracking-wider mb-4">SEM 1 • AI/ML</p>
              <div className="flex items-center gap-1">
                <span className="material-symbols-outlined text-[var(--color-secondary)] text-sm" data-icon="star" data-weight="fill">star</span>
                <span className="text-sm font-extrabold text-[var(--color-on-surface)]">9.38 CGPA</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-[60]">
        <button className="flex items-center gap-3 bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-primary-container)] text-white px-6 py-4 rounded-full shadow-xl hover:scale-105 active:scale-95 transition-all">
          <span className="material-symbols-outlined" data-icon="send">send</span>
          <span className="font-bold text-sm">Notify Guardians</span>
        </button>
      </div>
    </>
  );
}
