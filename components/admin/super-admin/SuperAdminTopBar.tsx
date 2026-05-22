'use client';

import Image from "next/image";
import { useEffect, useState } from "react";

export default function SuperAdminTopBar() {
  const [adminName, setAdminName] = useState("Admin OSI");
  const [adminRole, setAdminRole] = useState("Super Admin");

  useEffect(() => {
    // Attempt to load live user details from localStorage
    try {
      const sessionStr = localStorage.getItem("tefa_user_session");
      if (sessionStr) {
        const session = JSON.parse(sessionStr);
        if (session?.user) {
          Promise.resolve().then(() => {
            setAdminName(session.user.name || "Admin OSI");
            setAdminRole(session.user.role || "Super Admin");
          });
        }
      }
    } catch (e) {
      console.error("Error parsing user session in SuperAdminTopBar:", e);
    }
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-outline-variant h-16 flex justify-between items-center px-margin-desktop shadow-sm transition-all duration-200">
      {/* Search Input */}
      <div className="relative w-96 max-w-xs md:max-w-md">
        <span 
          className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]"
          aria-hidden="true"
        >
          search
        </span>
        <input 
          type="text"
          placeholder="Cari data, laporan, atau transaksi..." 
          className="w-full bg-surface-container-low border-none rounded-full pl-10 pr-4 py-2 text-body-md focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-all"
        />
      </div>

      {/* Action Items */}
      <div className="flex items-center gap-6">
        {/* Notifications */}
        <button 
          className="relative text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-colors cursor-pointer"
          aria-label="Lihat Notifikasi"
        >
          <span className="material-symbols-outlined">notifications</span>
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full border border-surface"></span>
        </button>

        {/* Help Outlines */}
        <button 
          className="text-on-surface-variant hover:bg-surface-container-high p-2 rounded-full transition-colors cursor-pointer hidden md:inline-flex"
          aria-label="Pusat Bantuan"
        >
          <span className="material-symbols-outlined">help_outline</span>
        </button>

        {/* Separator Divider */}
        <div className="h-8 w-px bg-outline-variant"></div>

        {/* Profile Card */}
        <div className="flex items-center gap-3 cursor-pointer group">
          <div className="text-right hidden sm:block">
            <p className="font-label-md text-label-md text-on-surface group-hover:text-primary transition-colors duration-200">
              {adminName}
            </p>
            <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mt-0.5">
              {adminRole}
            </p>
          </div>
          
          <div className="relative w-10 h-10 rounded-full border-2 border-primary/10 overflow-hidden shadow-xs group-hover:border-primary/30 transition-all duration-200">
            <Image 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=150&auto=format&fit=crop"
              alt="Profil Super Admin" 
              fill
              sizes="40px"
              priority
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
