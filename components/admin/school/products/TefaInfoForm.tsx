'use client';

export default function TefaInfoForm() {
  return (
    <section className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="bg-surface-container px-6 py-4 border-b border-outline-variant flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">engineering</span>
        <h3 className="font-headline-md text-headline-md text-primary font-bold">Informasi Produksi TEFA</h3>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Jurusan Select */}
          <div className="space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Jurusan / Departemen Produksi
            </label>
            <div className="relative">
              <select className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none bg-white text-body-md text-primary appearance-none cursor-pointer">
                <option value="Teknik Instalasi Tenaga Listrik">Teknik Instalasi Tenaga Listrik</option>
                <option value="Kriya Kreatif Kayu dan Rotan">Kriya Kreatif Kayu dan Rotan</option>
                <option value="Desain Komunikasi Visual">Desain Komunikasi Visual</option>
                <option value="Agribisnis Pengolahan Hasil Pertanian">Agribisnis Pengolahan Hasil Pertanian</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
                arrow_drop_down
              </span>
            </div>
          </div>

          {/* Supervisor Teacher */}
          <div className="space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Guru Pembimbing / Supervisor
            </label>
            <div className="relative">
              <input
                type="text"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary"
                placeholder="Nama Guru Penanggung Jawab"
              />
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                school
              </span>
            </div>
          </div>

          {/* Student Team */}
          <div className="space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Siswa / Tim Produksi
            </label>
            <div className="relative">
              <input
                type="text"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary"
                placeholder="Contoh: Kelas XII - Kelompok A"
              />
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                groups
              </span>
            </div>
          </div>

          {/* Quality Standards */}
          <div className="space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Standar Kualitas (ISO/SNI/Lainnya)
            </label>
            <div className="relative">
              <input
                type="text"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary"
                placeholder="Contoh: Standar Industri A-101"
              />
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                verified
              </span>
            </div>
          </div>
        </div>

        {/* Weekly Capacity */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">
            Kapasitas Produksi (Per Minggu)
          </label>
          <div className="flex items-center gap-4">
            <div className="relative w-36">
              <input
                type="number"
                min={0}
                className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary font-semibold"
                placeholder="0"
              />
            </div>
            <span className="text-body-md text-on-surface-variant font-medium">
              Unit / Pesanan
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
