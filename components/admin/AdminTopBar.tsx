'use client';

import Image from "next/image";
import { ADMIN_CONFIG } from "@/lib/config";

export default function AdminTopBar() {
  return (
    <header className="sticky top-0 z-40 flex justify-between items-center w-full px-margin-desktop h-16 bg-surface shadow-sm transition-all">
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
            placeholder="Cari pesanan, produk, atau laporan..."
            className="w-full bg-surface-container-low border-none rounded-full py-2 pl-10 pr-4 text-body-md focus:ring-2 focus:ring-secondary/20 focus:outline-none transition-all"
            aria-label="Cari konten"
          />
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6 ml-gutter">
        {/* Notification Bell */}
        <button 
          className="relative group cursor-pointer hover:bg-surface-container-low p-2 rounded-full transition-colors"
          aria-label={`Notifikasi - ${ADMIN_CONFIG.NOTIFICATION_COUNT} pesan baru`}
          title="Lihat notifikasi"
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
          <div className="text-right">
            <p className="font-label-md text-label-md text-on-surface leading-none">
              SMK Negeri 1 Surabaya
            </p>
            <p className="text-[11px] text-on-surface-variant font-medium mt-1">
              Administrator Sekolah
            </p>
          </div>
          <div className="relative w-10 h-10 rounded-full border-2 border-outline-variant/30 overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
              alt="Profil Admin"
              fill
              sizes="40px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </header>
  );
}
