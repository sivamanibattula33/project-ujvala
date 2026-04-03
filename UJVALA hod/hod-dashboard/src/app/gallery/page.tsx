import React from "react";

export default function Gallery() {
  return (
    <>
      <div className="mb-10">
        <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 font-headline mb-2">Gallery &amp; Events</h2>
        <p className="text-[var(--color-on-surface-variant)] leading-relaxed">Manage campus events, showcase achievements, and curate photo galleries.</p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col border border-slate-100/50">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Live Events</span>
          <h3 className="text-3xl font-black text-slate-900 font-headline">12</h3>
          <div className="mt-4 flex items-center text-teal-600 text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1" data-icon="trending_up">trending_up</span>
            24% from last month
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col border border-slate-100/50">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Assets</span>
          <h3 className="text-3xl font-black text-slate-900 font-headline">1.4k</h3>
          <div className="mt-4 flex items-center text-slate-400 text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1" data-icon="cloud_done">cloud_done</span>
            All synced to cloud
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col border-l-4 border-[var(--color-primary)] border border-slate-100/50">
          <span className="text-xs font-bold text-[var(--color-primary)] uppercase tracking-widest mb-1">New Submissions</span>
          <h3 className="text-3xl font-black text-slate-900 font-headline">86</h3>
          <div className="mt-4 flex items-center text-[var(--color-primary)] text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1" data-icon="notification_important">notification_important</span>
            Awaiting review
          </div>
        </div>

        <div className="bg-[var(--color-surface-container-lowest)] p-6 rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] flex flex-col border border-slate-100/50">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Member Reach</span>
          <h3 className="text-3xl font-black text-slate-900 font-headline">5.2k</h3>
          <div className="mt-4 flex items-center text-teal-600 text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1" data-icon="group_add">group_add</span>
            +120 new students
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section className="bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden border border-slate-100/50">
            <div className="px-8 py-6 flex justify-between items-center border-b border-slate-50">
              <div>
                <h2 className="text-xl font-bold text-slate-900 font-headline">Events Management Hub</h2>
                <p className="text-sm text-slate-500 mt-1">Schedule and monitor upcoming campus activities.</p>
              </div>
              <button className="flex items-center space-x-2 text-[var(--color-primary)] font-bold text-sm hover:bg-[var(--color-primary)]/5 px-4 py-2 rounded-lg transition-colors">
                <span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
                <span>Filter</span>
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-[var(--color-surface-container-low)]">
                  <tr>
                    <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Date &amp; Time</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Venue</th>
                    <th className="px-6 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Status</th>
                    <th className="px-8 py-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <p className="text-sm font-bold text-slate-900">Global Tech Hackathon</p>
                      <p className="text-xs text-slate-400">ID: EV-2024-001</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm text-slate-700">Oct 12, 2024</p>
                      <p className="text-xs text-slate-400">09:00 AM</p>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-700">Engineering Block C</td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-100 text-emerald-700">CONFIRMED</span>
                    </td>
                    <td className="px-8 py-5 text-right space-x-1">
                      <button className="p-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors"><span className="material-symbols-outlined text-lg" data-icon="edit">edit</span></button>
                      <button className="p-2 text-slate-400 hover:text-[var(--color-error)] transition-colors"><span className="material-symbols-outlined text-lg" data-icon="delete">delete</span></button>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <p className="text-sm font-bold text-slate-900">Spring Art Exhibition</p>
                      <p className="text-xs text-slate-400">ID: EV-2024-042</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm text-slate-700">Oct 15, 2024</p>
                      <p className="text-xs text-slate-400">02:00 PM</p>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-700">Main Atrium</td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-amber-100 text-amber-700">PENDING</span>
                    </td>
                    <td className="px-8 py-5 text-right space-x-1">
                      <button className="p-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors"><span className="material-symbols-outlined text-lg" data-icon="edit">edit</span></button>
                      <button className="p-2 text-slate-400 hover:text-[var(--color-error)] transition-colors"><span className="material-symbols-outlined text-lg" data-icon="delete">delete</span></button>
                    </td>
                  </tr>

                  <tr className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <p className="text-sm font-bold text-slate-900">Guest Lecture: AI Ethics</p>
                      <p className="text-xs text-slate-400">ID: EV-2024-058</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm text-slate-700">Oct 20, 2024</p>
                      <p className="text-xs text-slate-400">11:30 AM</p>
                    </td>
                    <td className="px-6 py-5 text-sm text-slate-700">Auditorium 2</td>
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-[var(--color-primary)]/10 text-[var(--color-primary)]">DRAFT</span>
                    </td>
                    <td className="px-8 py-5 text-right space-x-1">
                      <button className="p-2 text-slate-400 hover:text-[var(--color-primary)] transition-colors"><span className="material-symbols-outlined text-lg" data-icon="edit">edit</span></button>
                      <button className="p-2 text-slate-400 hover:text-[var(--color-error)] transition-colors"><span className="material-symbols-outlined text-lg" data-icon="delete">delete</span></button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="px-8 py-4 bg-slate-50 flex items-center justify-between">
              <p className="text-xs text-slate-500">Showing 3 of 42 active events</p>
              <div className="flex space-x-2">
                <button className="p-1 px-3 text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors">Previous</button>
                <button className="p-1 px-3 text-xs font-bold text-[var(--color-primary)] bg-white rounded shadow-sm border border-slate-200">1</button>
                <button className="p-1 px-3 text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors">2</button>
                <button className="p-1 px-3 text-xs font-bold text-slate-400 hover:text-slate-900 transition-colors">Next</button>
              </div>
            </div>
          </section>

          <section className="bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] p-8 border border-slate-100/50">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-slate-900 font-headline">Upload to Gallery</h2>
              <p className="text-sm text-slate-500 mt-1">High-fidelity media processing with AI-auto tagging.</p>
            </div>
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center bg-[var(--color-surface)] transition-all hover:bg-slate-50 group cursor-pointer">
              <div className="w-16 h-16 bg-[var(--color-primary)]/10 rounded-full flex items-center justify-center text-[var(--color-primary)] mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-3xl" data-icon="cloud_upload">cloud_upload</span>
              </div>
              <p className="text-lg font-bold text-slate-900 font-headline">Drag &amp; Drop photos or videos</p>
              <p className="text-sm text-slate-400 mt-2 text-center max-w-xs">Supports RAW, PNG, JPEG and 4K MP4. Maximum individual file size: 500MB.</p>
              <button className="mt-6 px-6 py-2.5 bg-slate-900 text-white text-sm font-bold rounded-lg hover:bg-slate-800 transition-colors">Browse Files</button>
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <section>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-slate-900 font-headline">Achievements</h2>
              <a className="text-xs font-bold text-[var(--color-primary)] hover:underline" href="#">View All</a>
            </div>
            <div className="grid grid-cols-1 gap-6">
              <div className="group bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden transition-transform hover:-translate-y-1 border border-slate-100/50">
                <div className="relative h-48 w-full overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="vibrant group of diverse college students celebrating with a trophy in a modern tech hub office with warm lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDHeyovkGgR0fjloDXlMCtI9eAcpQNqrI6kLQ382RPDwfWVYnh82oZLHyhVsMMiKiGeUtFLHm3M70dBK-smLu-yLltH-yHpwjTuPkjBRbxlZrox-v5dIpThG0GSWszzYJ33eeGuDRxK2htxwHgURXG2fFDTtJCxL60pbCCznv_CsvWxOypzotBvmQd3DAyv_-4qAMOtKs3mdwLznn-SNaBDBOfkkeosAoL5byHAz2VOcCb5jiPaJjg9EDBar2UjdfHRiJA8LBisx4A"/>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[var(--color-primary)]/90 text-white text-[10px] font-black uppercase tracking-widest rounded-full backdrop-blur-md">Innovation</span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-slate-900 mb-1 leading-tight font-headline">National Robotics Cup 2024 Winners</h4>
                  <p className="text-xs text-slate-500 line-clamp-2">The university robotics club secured 1st place in the autonomous navigation category with their &apos;AeroBot&apos; prototype.</p>
                  <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>Uploaded 2h ago</span>
                    <span className="flex items-center"><span className="material-symbols-outlined text-xs mr-1" data-icon="visibility">visibility</span> 1.2k</span>
                  </div>
                </div>
              </div>

              <div className="group bg-[var(--color-surface-container-lowest)] rounded-2xl shadow-[0px_12px_32px_rgba(25,28,30,0.04)] overflow-hidden transition-transform hover:-translate-y-1 border border-slate-100/50">
                <div className="relative h-48 w-full overflow-hidden">
                  <img className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="close-up of scholarly journals and a degree certificate on a polished oak table with soft morning sunlight streaming through a window" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0RkA9xSC-8Lt2P_oHdIOUqs68JubPYnuQqoEvTiHJHenkWqaZGgwEScCXUL8Sqj6bG7NhjOJ7fHYuQZIeL7j1SMbWEQiCFdMyR18zh906_hPmECVWfWWrCe2cLVNzDqy2ZQ7FlCwgpXS6oPfhkrVIyHXTGH3c4VgX_-Jt6PWKi7ICoMgh1MSWTqKvfhcTyNVpanvqodT8-C2NcnSnpEci3p-2u0kZkRcYDZUcse37jekn1aGL8Iov19gIuZ9EA7DT7sVhD09TZQg"/>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-[var(--color-secondary)]/90 text-white text-[10px] font-black uppercase tracking-widest rounded-full backdrop-blur-md">Academic</span>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-bold text-slate-900 mb-1 leading-tight font-headline">Dean&apos;s List Excellence Awards</h4>
                  <p className="text-xs text-slate-500 line-clamp-2">Celebrating the top 5% of the Faculty of Science for their outstanding research contributions this semester.</p>
                  <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    <span>Uploaded yesterday</span>
                    <span className="flex items-center"><span className="material-symbols-outlined text-xs mr-1" data-icon="visibility">visibility</span> 840</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bg-[var(--color-primary-container)]/10 p-6 rounded-2xl border-l-4 border-[var(--color-primary)]">
            <div className="flex items-start space-x-3">
              <span className="material-symbols-outlined text-[var(--color-primary)]" data-icon="lightbulb">lightbulb</span>
              <div>
                <h4 className="text-sm font-bold text-[var(--color-primary)] mb-1 font-headline">Academic Insight</h4>
                <p className="text-xs text-slate-600 leading-relaxed">Engagement in gallery events has increased by 40% when combined with social media auto-posting. Consider scheduling posts for the upcoming Hackathon.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
