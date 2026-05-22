'use client';

export default function LocationContactForm() {
  return (
    <div className="bg-white p-8 rounded-xl border border-outline-variant shadow-sm">
      <div className="flex items-center gap-2 mb-6 text-primary">
        <span className="material-symbols-outlined">location_on</span>
        <h3 className="font-headline-md text-headline-md">
          Lokasi &amp; Kontak
        </h3>
      </div>
      <div className="grid grid-cols-2 gap-6">
        <div className="col-span-2">
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Alamat Lengkap
          </label>
          <textarea
            rows={3}
            defaultValue="Jl. SMEA No.4, Wonokromo, Kec. Wonokromo, Kota SBY, Jawa Timur 60243"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all resize-none"
          />
        </div>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Kota/Kabupaten
          </label>
          <input
            type="text"
            defaultValue="Surabaya"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Provinsi
          </label>
          <input
            type="text"
            defaultValue="Jawa Timur"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Nomor Telepon
          </label>
          <input
            type="tel"
            defaultValue="031-8292038"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Email
          </label>
          <input
            type="email"
            defaultValue="info@smkn1surabaya.sch.id"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
        <div className="col-span-2">
          <label className="block font-label-md text-label-md text-on-surface-variant mb-2">
            Website
          </label>
          <input
            type="url"
            defaultValue="https://smkn1surabaya.sch.id"
            className="w-full p-3 rounded-lg border border-outline-variant focus:border-secondary focus:ring-2 focus:ring-secondary/20 outline-none transition-all"
          />
        </div>
      </div>
    </div>
  );
}
