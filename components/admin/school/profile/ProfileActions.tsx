'use client';

export default function ProfileActions() {
  return (
    <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-md space-y-3">
      <button className="w-full py-3 bg-primary-container text-white font-bold rounded-lg hover:bg-secondary transition-colors flex items-center justify-center gap-2 shadow-lg active:scale-[0.98]">
        <span className="material-symbols-outlined">save</span>
        Simpan Perubahan
      </button>
      <button className="w-full py-3 bg-white border border-outline-variant text-primary font-bold rounded-lg hover:bg-surface-container-low transition-colors flex items-center justify-center gap-2">
        <span className="material-symbols-outlined">visibility</span>
        Preview Profil
      </button>
      <p className="text-[11px] text-on-surface-variant text-center mt-2 px-2 italic">
        Perubahan akan langsung diperbarui di portal publik setelah disimpan.
      </p>
    </div>
  );
}
