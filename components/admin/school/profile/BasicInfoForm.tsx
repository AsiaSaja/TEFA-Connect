'use client';

export default function BasicInfoForm() {
  return (
    <div className="bg-white p-8 rounded-xl border border-outline-variant shadow-sm">
      <div className="flex items-center gap-2 mb-6 text-primary">
        <span className="material-symbols-outlined">info</span>
        <h3 className="font-headline-md text-headline-md">Informasi Dasar</h3>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="col-span-2">
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Nama Sekolah
          </label>
          <input
            type="text"
            defaultValue="SMK Negeri 1 Surabaya"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            NPSN
          </label>
          <input
            type="text"
            defaultValue="20532145"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Jenis Sekolah
          </label>
          <select className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all bg-white">
            <option>SMK Negeri</option>
            <option>SMK Swasta</option>
          </select>
        </div>
      </div>
    </div>
  );
}
