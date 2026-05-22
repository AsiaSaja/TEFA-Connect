'use client';

export default function KeyPersonnelForm() {
  return (
    <div className="bg-white p-8 rounded-xl border border-outline-variant shadow-sm">
      <div className="flex items-center gap-2 mb-6 text-primary">
        <span className="material-symbols-outlined">person</span>
        <h3 className="font-headline-md text-headline-md">Personel Kunci</h3>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Nama PIC TEFA
          </label>
          <input
            type="text"
            placeholder="Masukkan nama penanggung jawab"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Nomor WhatsApp PIC
          </label>
          <input
            type="tel"
            placeholder="0812xxxxxxxx"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
      </div>
    </div>
  );
}
