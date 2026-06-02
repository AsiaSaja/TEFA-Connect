'use client';

import Image from "next/image";
import { useEffect, useState } from "react";
import { ADMIN_CONFIG } from "@/lib/config";

export default function AdminTopBar() {
  const [profile, setProfile] = useState({
    name: "SMK Negeri 1 Surabaya",
    roleLabel: "Administrator Sekolah",
    logo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
  });

  const [searchVal, setSearchVal] = useState("");

  useEffect(() => {
    const raw = localStorage.getItem("tefa_user_session");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.user?.role === "vendor") {
          setProfile({
            name: parsed.user?.name || "PT Tech Solution",
            roleLabel: "Industry Admin",
            logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4eIE5J3yd5KODoXfahtrdYtPeQe933xJuXIb0avS9u_Z9qquKYHHe7QvfyLnYp9ds4ofugoxNcVy_sJ8LoZTidhpWxnp4Ir6_Dud49BCT_1qwS6q0U1RkEodtsjClCHoZVV6_Nxf8sWN8PaehMfaywRD9g8Hv0fVIftFHssdO9SpfyFNoJE1GclC_jKn66dX6su0n43pNLcSjP6xxSRJ8eDw4aZqzXmP4ZtIgtQqpUJEODDLzTOA1ZLSDYKv6HV4kQCNmSlt4A7U"
          });
        } else {
          setProfile({
            name: parsed.user?.name || "SMK Negeri 1 Surabaya",
            roleLabel: "Administrator Sekolah",
            logo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
          });
        }
      } catch {}
    } else {
      // Fallback based on URL pathname
      if (window.location.pathname.startsWith("/industry")) {
        setProfile({
          name: "PT Tech Solution",
          roleLabel: "Industry Admin",
          logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuD4eIE5J3yd5KODoXfahtrdYtPeQe933xJuXIb0avS9u_Z9qquKYHHe7QvfyLnYp9ds4ofugoxNcVy_sJ8LoZTidhpWxnp4Ir6_Dud49BCT_1qwS6q0U1RkEodtsjClCHoZVV6_Nxf8sWN8PaehMfaywRD9g8Hv0fVIftFHssdO9SpfyFNoJE1GclC_jKn66dX6su0n43pNLcSjP6xxSRJ8eDw4aZqzXmP4ZtIgtQqpUJEODDLzTOA1ZLSDYKv6HV4kQCNmSlt4A7U"
        });
      }
    }
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearchVal(val);
    // Dispatch custom event to communicate search query to the page component
    window.dispatchEvent(new CustomEvent("topbar-search", { detail: val }));
  };

  return (
    <header className="sticky top-0 z-40 flex justify-between items-center w-full px-margin-desktop h-16 bg-surface shadow-sm border-b border-outline-variant/30 transition-all">
      {/* Search */}
      <div className="flex items-center flex-1 max-w-xl">
        <div className="relative w-full">
          <span 
            className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline"
            aria-hidden="true"
          >
            search
          </span>
          <input
            type="text"
            value={searchVal}
            onChange={handleSearchChange}
            placeholder="Cari pesanan, program, atau sekolah..."
            className="w-full bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-body-md focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-all text-sm font-medium"
            aria-label="Cari konten"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6 ml-gutter">
        {/* Notification Bell */}
        <button 
          onClick={() => window.dispatchEvent(new CustomEvent("simulate-new-inquiry"))}
          className="relative group cursor-pointer hover:bg-surface-container-low p-2 rounded-full transition-colors"
          aria-label={`Notifikasi - ${ADMIN_CONFIG.NOTIFICATION_COUNT} pesan baru`}
          title="Simulasikan Notifikasi Baru"
        >
          <span 
            className="material-symbols-outlined text-on-surface-variant"
            aria-hidden="true"
          >
            notifications
          </span>
          <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-error text-white text-[10px] flex items-center justify-center rounded-full font-bold">
            {ADMIN_CONFIG.NOTIFICATION_COUNT}
          </span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3 border-l border-outline-variant pl-6">
          <div className="text-right hidden sm:block">
            <p className="font-label-md text-label-md text-on-surface leading-none font-bold text-sm">
              {profile.name}
            </p>
            <p className="text-[10px] text-on-surface-variant font-bold uppercase mt-1 tracking-wider">
              {profile.roleLabel}
            </p>
          </div>
          <div className="relative w-10 h-10 rounded-full border-2 border-outline-variant/30 overflow-hidden flex-shrink-0">
            <Image
              src={profile.logo}
              alt="Profil Admin"
              fill
              sizes="40px"
              className="object-cover"
              unoptimized={true} // Allow external logo assets smoothly
            />
          </div>
        </div>
      </div>
    </header>
  );
}

