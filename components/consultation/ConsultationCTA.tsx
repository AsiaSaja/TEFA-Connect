export default function ConsultationCTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="bg-primary-container rounded-[2rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl border border-white/5">
          {/* Radial blur-glow circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl z-0" />
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary-container/15 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl z-0" />

          {/* Content */}
          <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
            <h2 className="font-display-lg text-3xl md:text-4xl lg:text-display-lg text-white font-extrabold leading-tight">
              Siap membangun TEFA yang benar-benar produktif?
            </h2>
            <p className="font-body-lg text-base md:text-lg text-on-primary-container max-w-3xl mx-auto leading-relaxed opacity-95">
              Jangan biarkan aset TEFA Anda menjadi museum. Transformasikan menjadi pusat keunggulan vokasi sekarang juga.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center pt-6">
              <button className="bg-secondary-container text-on-secondary-container px-10 py-5 rounded-2xl font-bold font-headline-md shadow-xl hover:scale-105 active:scale-95 duration-200 transition-all cursor-pointer text-sm md:text-base">
                Konsultasi Sekarang
              </button>
              <button className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-bold font-headline-md backdrop-blur-sm hover:bg-white/20 active:scale-95 duration-200 transition-all cursor-pointer text-sm md:text-base">
                Unduh Proposal Layanan
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
