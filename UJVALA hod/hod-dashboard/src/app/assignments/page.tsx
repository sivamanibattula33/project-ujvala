import React from "react";

export default function Assignments() {
  return (
    <>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-3xl font-headline font-extrabold tracking-tight text-[var(--color-on-surface)]">Pending On-Duty Requests</h2>
          <p className="text-[var(--color-on-surface-variant)] font-medium mt-1">Review and manage student OD applications for academic and extra-curricular activities.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-[var(--color-surface-container-low)] p-1 rounded-xl">
            <button className="px-4 py-2 text-sm font-semibold rounded-lg bg-white shadow-sm text-[var(--color-primary)] transition-all">All Requests</button>
            <button className="px-4 py-2 text-sm font-medium rounded-lg text-[var(--color-on-surface-variant)] hover:text-[var(--color-on-surface)] transition-all">History</button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="md:col-span-3 bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-wrap gap-4 items-center border border-slate-100/50">
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Filter by Department</label>
            <select className="w-full bg-[var(--color-surface-container-low)] border-none rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-[var(--color-primary)] outline-none">
              <option>All Departments</option>
              <option>Computer Science</option>
              <option>Information Technology</option>
              <option>Electronics</option>
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Academic Year</label>
            <select className="w-full bg-[var(--color-surface-container-low)] border-none rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-[var(--color-primary)] outline-none">
              <option>All Years</option>
              <option>1st Year</option>
              <option>2nd Year</option>
              <option>3rd Year</option>
              <option>4th Year</option>
            </select>
          </div>
          <div className="flex-1 min-w-[200px]">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">Event Category</label>
            <select className="w-full bg-[var(--color-surface-container-low)] border-none rounded-lg py-2.5 px-3 text-sm focus:ring-2 focus:ring-[var(--color-primary)] outline-none">
              <option>All Reasons</option>
              <option>Hackathon</option>
              <option>Sports</option>
              <option>Personal</option>
            </select>
          </div>
          <button className="self-end px-6 py-2.5 bg-[var(--color-primary)] text-white font-semibold rounded-lg hover:bg-[var(--color-primary-container)] transition-all active:scale-95">Apply Filters</button>
        </div>

        <div className="bg-[var(--color-primary-fixed)] p-6 rounded-2xl flex flex-col justify-between border border-[var(--color-primary)]/10">
          <span className="text-[var(--color-primary)] font-bold text-sm">Awaiting Action</span>
          <div className="mt-4">
            <span className="text-4xl font-headline font-black text-[var(--color-on-primary-fixed)] leading-none">24</span>
            <p className="text-[var(--color-on-primary-fixed-variant)] text-xs font-semibold mt-1">Pending approval</p>
          </div>
        </div>
      </div>

      <div className="bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden border border-slate-100/50 mb-8">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[var(--color-surface-container-low)]">
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500">Student Info</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500">Reason</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500">Duration</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500">Evidence</th>
                <th className="px-6 py-4 text-[11px] font-bold uppercase tracking-widest text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-surface-container)]">
              <tr className="group hover:bg-[var(--color-surface)] transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-100 overflow-hidden shrink-0">
                      <img className="h-full w-full object-cover" data-alt="student headshot for id card, clean background, neutral expression, academic style" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYmByujLWEKbsF1KXlAaTW5QQYr5iWCKun003zLjYG3sDZ-OCznV1CFzXU45usZ2J88ym71IPAi9pVq0TR5ExuIr0jLQ-obERddZHMEd3Awd_vGJPRj4YjZXHwq-DbktdwAg6lwSQVHMHwcZ-RjANAHGK1SsWnAkjfYajWGtDS_QIEI1nY6Y1FKCi-2TiFFr7ynh8HzzmqrZA1a32HMfcbCv0ZPQ_PxpErB5t0WuzWR7PQ6JwcSU_yxb4i4ig1TUvRO7kON85airE"/>
                    </div>
                    <div>
                      <div className="font-bold text-[var(--color-on-surface)]">Arjun Sharma</div>
                      <div className="text-xs text-[var(--color-on-surface-variant)] font-medium">CS-2021-045 • 3rd Year</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--color-tertiary-fixed)] text-[var(--color-on-tertiary-fixed-variant)] text-[11px] font-bold uppercase">
                    <span className="material-symbols-outlined text-sm" data-icon="terminal">terminal</span>
                    Hackathon
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm font-semibold text-[var(--color-on-surface)]">Oct 12 - Oct 14</div>
                  <div className="text-[11px] text-[var(--color-on-surface-variant)]">3 Full Days</div>
                </td>
                <td className="px-6 py-5">
                  <a className="inline-flex items-center gap-2 text-[var(--color-primary)] hover:underline font-semibold text-sm" href="#">
                    <span className="material-symbols-outlined text-xl" data-icon="picture_as_pdf">picture_as_pdf</span>
                    <span>Invite.pdf</span>
                  </a>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-4 py-2 bg-[var(--color-primary)] text-white text-xs font-bold rounded-lg hover:shadow-lg transition-all active:scale-95">Approve</button>
                    <button className="px-4 py-2 bg-[var(--color-surface-container-highest)] text-[var(--color-on-surface)] text-xs font-bold rounded-lg hover:bg-red-50 hover:text-red-600 transition-all active:scale-95 group/reject relative">
                      Reject
                      <div className="hidden group-active/reject:block absolute bottom-full right-0 mb-2 w-64 bg-white p-4 rounded-xl shadow-2xl border border-[var(--color-surface-container)] z-50 text-left">
                        <p className="text-xs mb-2 text-slate-800">Reason for rejection?</p>
                        <textarea className="w-full text-xs border border-slate-200 rounded-lg p-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] outline-none" placeholder="Type reason..."></textarea>
                      </div>
                    </button>
                  </div>
                </td>
              </tr>

              <tr className="group hover:bg-[var(--color-surface)] transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-100 overflow-hidden shrink-0">
                      <img className="h-full w-full object-cover" data-alt="female student headshot for id card, cheerful expression, university setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDP9L6eW8krAcFrGNjMVqPCijYa03JWgI5um4rDMfUYI7NehOC75PQ77mJECcz17PGNBSz7iUspqsUqNckCsF6Xq1qBbZ1VXr_ywEzujC26NohHQj951MnD-8EW12-aJv7CMaY--sbsRPJ7yWLpT2LEqzXJoBCowjjOWj9vbmezdg7T8aQSFudZU3Heo-BIgAzW_zfZA58wi1ZaXNz8cJuv_0mrgP4QpSr2YZXI_dBIATiTy1q5bUsTcqAD2i-Gt5iZRPU4z859Fzw"/>
                    </div>
                    <div>
                      <div className="font-bold text-[var(--color-on-surface)]">Meera Reddy</div>
                      <div className="text-xs text-[var(--color-on-surface-variant)] font-medium">IT-2022-112 • 2nd Year</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--color-secondary-fixed)] text-[var(--color-on-secondary-container)] text-[11px] font-bold uppercase">
                    <span className="material-symbols-outlined text-sm" data-icon="sports_basketball">sports_basketball</span>
                    Sports
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm font-semibold text-[var(--color-on-surface)]">Oct 15</div>
                  <div className="text-[11px] text-[var(--color-on-surface-variant)]">Half Day (PM)</div>
                </td>
                <td className="px-6 py-5">
                  <a className="inline-flex items-center gap-2 text-[var(--color-primary)] hover:underline font-semibold text-sm" href="#">
                    <span className="material-symbols-outlined text-xl" data-icon="picture_as_pdf">picture_as_pdf</span>
                    <span>Zonal_Schedule.pdf</span>
                  </a>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-4 py-2 bg-[var(--color-primary)] text-white text-xs font-bold rounded-lg hover:shadow-lg transition-all active:scale-95">Approve</button>
                    <button className="px-4 py-2 bg-[var(--color-surface-container-highest)] text-[var(--color-on-surface)] text-xs font-bold rounded-lg hover:bg-red-50 hover:text-red-600 transition-all active:scale-95">Reject</button>
                  </div>
                </td>
              </tr>

              <tr className="group hover:bg-[var(--color-surface)] transition-colors">
                <td className="px-6 py-5">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-100 overflow-hidden shrink-0">
                      <img className="h-full w-full object-cover" data-alt="male university student profile picture, professional lighting, outdoor academic background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfSyurPqlee2JQPEK-nPNvRAJ2eS3WK_8KykM8lZt3bkb3zmaKdvC6HgkUWkStSyXK_nHgRRHjW3Q8M6AQTgXwx2BpSDipPIsrqw8PL_l_kB9dyB4ZWBL8ztx6I_9_1GYFmPVIgPoTRvqJ3RM_Ix0pq66HIqI3oKfm47EBbz0H9cNpiql8LARGE6uXimXaKxDIUtmOLcRG68KM8XGUU89TTJVEjG8UmxPqLqzQGXmoPea_ek-Q78GT5E-FwchgT_3xNSgpd7FWOlI"/>
                    </div>
                    <div>
                      <div className="font-bold text-[var(--color-on-surface)]">Kevin Paul</div>
                      <div className="text-xs text-[var(--color-on-surface-variant)] font-medium">CS-2023-009 • 1st Year</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[var(--color-surface-variant)] text-[var(--color-on-surface-variant)] text-[11px] font-bold uppercase">
                    <span className="material-symbols-outlined text-sm" data-icon="person">person</span>
                    Personal
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="text-sm font-semibold text-[var(--color-on-surface)]">Oct 16 - Oct 16</div>
                  <div className="text-[11px] text-[var(--color-on-surface-variant)]">1 Full Day</div>
                </td>
                <td className="px-6 py-5">
                  <span className="text-xs italic text-slate-400">No Attachment</span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-end gap-2">
                    <button className="px-4 py-2 bg-[var(--color-primary)] text-white text-xs font-bold rounded-lg hover:shadow-lg transition-all active:scale-95">Approve</button>
                    <button className="px-4 py-2 bg-[var(--color-surface-container-highest)] text-[var(--color-on-surface)] text-xs font-bold rounded-lg hover:bg-red-50 hover:text-red-600 transition-all active:scale-95">Reject</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="px-6 py-4 bg-[var(--color-surface-container-low)] border-t border-[var(--color-surface-container)] flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--color-on-surface-variant)]">Showing 3 of 24 pending requests</span>
          <div className="flex items-center gap-2">
            <button className="p-2 rounded-lg hover:bg-white text-slate-400 hover:text-[var(--color-primary)] transition-all">
              <span className="material-symbols-outlined" data-icon="chevron_left">chevron_left</span>
            </button>
            <span className="text-xs font-bold px-2">Page 1</span>
            <button className="p-2 rounded-lg hover:bg-white text-slate-400 hover:text-[var(--color-primary)] transition-all">
              <span className="material-symbols-outlined" data-icon="chevron_right">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-headline font-bold text-[var(--color-on-surface)]">Recent Status History</h3>
          <button className="text-sm font-semibold text-[var(--color-primary)] hover:underline">View Full Log</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[var(--color-surface-container-lowest)] p-4 rounded-xl border-l-4 border-emerald-500 shadow-sm flex items-center justify-between border-y border-r border-slate-100/50">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined" data-icon="check_circle" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
              </div>
              <div>
                <div className="text-sm font-bold">Rahul Varma <span className="font-normal text-slate-400 ml-2">Approved</span></div>
                <div className="text-[11px] text-slate-500 font-medium">Inter-College Cricket Tournament • Oct 08</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold uppercase text-slate-400">Approved By</div>
              <div className="text-xs font-semibold">Dr. S. Karthik</div>
            </div>
          </div>

          <div className="bg-[var(--color-surface-container-lowest)] p-4 rounded-xl border-l-4 border-[var(--color-error)] shadow-sm flex items-center justify-between border-y border-r border-slate-100/50">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 bg-[var(--color-error-container)] text-[var(--color-error)] rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined" data-icon="cancel" style={{ fontVariationSettings: "'FILL' 1" }}>cancel</span>
              </div>
              <div>
                <div className="text-sm font-bold">Sanya Malhotra <span className="font-normal text-slate-400 ml-2">Rejected</span></div>
                <div className="text-[11px] text-slate-500 font-medium">Insufficient Proof of Attendance • Oct 07</div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-[10px] font-bold uppercase text-slate-400">Rejected By</div>
              <div className="text-xs font-semibold">Dr. S. Karthik</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
