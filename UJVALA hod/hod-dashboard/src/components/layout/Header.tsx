"use client";
import React from "react";

export default function Header() {
  return (
    <header className="fixed top-0 right-0 left-64 z-40 h-16 glass-header flex justify-between items-center px-8 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" data-icon="search">search</span>
          <input className="w-full bg-[var(--color-surface-container-low)] border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-[var(--color-primary)]/20" placeholder="Search analytics, faculty or students..." type="text"/>
        </div>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-slate-500 hover:text-[var(--color-primary)] transition-colors cursor-pointer" data-icon="notifications">notifications</span>
          <span className="material-symbols-outlined text-slate-500 hover:text-[var(--color-primary)] transition-colors cursor-pointer" data-icon="help_outline">help_outline</span>
        </div>
        <div className="h-8 w-px bg-slate-200"></div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="text-sm font-bold text-slate-900 leading-tight">Dr. Aris Thorne</p>
            <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider">Head of Department</p>
          </div>
          <img alt="Professor Profile Avatar" className="w-10 h-10 rounded-full border-2 border-[var(--color-primary)]/20 object-cover" data-alt="portrait of a distinguished middle-aged male professor with glasses and a friendly expression in a formal suit" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfCYyOE6saf45QOxQ8Ywy8OuPkxXd-JcfGVp7VZqRFo8_L_kEFGh7KXTziliYnT5SyJW9wOoM_4_bVQc07n54fIhI0Ia53chlCH6Y6hQGLB3_Yfbt9FdbEA6J4U9nk6ZH8u3i9aRDzaTMI6UxsrfkTWMMeKfXMGREfOGkktexyv1ouMtonSTdoJMFB0jlY3Whb42P0pqqyUIsAXU2qrl-S4YqlNxMPVBKpOFkr6RY9xEg4iPrL6ZCUGGYkCw1qnRci2BK_Jd5wynY"/>
        </div>
      </div>
    </header>
  );
}
