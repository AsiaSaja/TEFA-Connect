"use client";

export default function MarketplaceCTA() {
  return (
    <section id="marketplace-cta" className="mx-4 md:mx-margin-desktop my-24 bg-primary rounded-3xl p-8 md:p-16 relative overflow-hidden text-center md:text-left shadow-xl shadow-primary/10">
      {/* Premium circular glow effects */}
      <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-secondary-container opacity-20 rounded-full blur-3xl"></div>
      <div className="absolute -left-20 -top-20 w-72 h-72 bg-secondary opacity-10 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl space-y-4">
          <h2 className="font-display-lg text-headline-lg text-white font-bold leading-tight">
            Punya produk TEFA atau layanan industri yang ingin dipasarkan?
          </h2>
          <p className="font-body-lg text-body-md md:text-body-lg text-secondary-fixed opacity-90 leading-relaxed">
            Bergabunglah dengan ribuan sekolah dan mitra industri lainnya di ekosistem TEFA Connect untuk menjangkau pasar nasional yang lebih luas.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto shrink-0">
          <button className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-label-md font-bold hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-secondary-container/20 w-full sm:w-auto">
            Daftarkan Sekolah
          </button>
          <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-label-md font-bold hover:bg-white hover:text-primary transition-all active:scale-95 w-full sm:w-auto">
            Hubungi OSI
          </button>
        </div>
      </div>
    </section>
  );
}
