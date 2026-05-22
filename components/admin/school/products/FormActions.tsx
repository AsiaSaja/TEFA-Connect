'use client';

import { useRouter } from "next/navigation";

export default function FormActions() {
  const router = useRouter();

  return (
    <div className="mt-12 bg-white rounded-xl border border-outline-variant shadow-lg p-6 flex flex-col md:flex-row justify-between items-center gap-4 transition-all">
      {/* Auto-save Status Indicator */}
      <div className="flex items-center gap-2 text-on-surface-variant">
        <span className="material-symbols-outlined text-[20px] text-secondary animate-pulse">
          save
        </span>
        <p className="text-body-md italic font-medium">
          Semua draf disimpan otomatis ke server lokal: Barusan
        </p>
      </div>

      {/* Button Actions */}
      <div className="flex items-center gap-4 w-full md:w-auto">
        <button
          type="button"
          onClick={() => router.push("/school/products")}
          className="flex-grow md:flex-grow-0 px-8 py-3 rounded-lg border border-outline text-primary font-bold hover:bg-surface-container-high active:scale-95 transition-all text-body-md cursor-pointer"
        >
          Batalkan
        </button>
        
        <button
          type="button"
          className="flex-grow md:flex-grow-0 px-8 py-3 rounded-lg border border-secondary text-secondary font-bold hover:bg-secondary-fixed active:scale-95 transition-all text-body-md cursor-pointer"
        >
          Simpan Draft
        </button>

        <button
          type="submit"
          className="flex-grow md:flex-grow-0 px-10 py-3 rounded-lg bg-primary text-on-primary font-bold shadow-md hover:bg-secondary active:scale-95 transition-all flex items-center justify-center gap-2 text-body-md cursor-pointer"
        >
          <span className="material-symbols-outlined text-[20px]">send</span>
          Ajukan Publikasi
        </button>
      </div>
    </div>
  );
}
