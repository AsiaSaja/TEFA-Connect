'use client';

export default function DescriptionHighlightsForm() {
  return (
    <div className="bg-white p-8 rounded-xl border border-outline-variant shadow-sm">
      <div className="flex items-center gap-2 mb-6 text-primary">
        <span className="material-symbols-outlined">star</span>
        <h3 className="font-headline-md text-headline-md">
          Deskripsi &amp; Unggulan
        </h3>
      </div>
      <div className="space-y-6">
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Deskripsi Sekolah
          </label>
          <textarea
            rows={5}
            placeholder="Gambarkan visi, misi, dan keunggulan TEFA sekolah Anda..."
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all resize-none"
          />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
              Jurusan Unggulan
            </label>
            <input
              type="text"
              placeholder="Contoh: Rekayasa Perangkat Lunak, Multimedia"
              className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
              Produk Unggulan
            </label>
            <input
              type="text"
              placeholder="Contoh: Jasa Pembuatan Website, Animasi 3D"
              className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
