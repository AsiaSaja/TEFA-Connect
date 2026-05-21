"use client";

export default function SolutionsCTA() {
  return (
    <section id="solusi-cta" className="py-24 bg-surface scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12">
        <div className="bg-secondary-container rounded-[40px] p-12 md:p-20 text-center relative overflow-hidden shadow-lg border border-outline-variant/20">
          
          {/* Decorative Blurry Spheres */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/20 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl mx-auto space-y-6">
            <h2 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-secondary-container font-extrabold leading-tight">
              Punya kebutuhan digitalisasi?
            </h2>
            <p className="font-body-lg text-body-md md:text-body-lg text-on-secondary-container/90 max-w-2xl mx-auto leading-relaxed">
              Konsultasikan kebutuhan sistem informasi, aplikasi, IoT, atau AI Anda bersama tim ahli OSI untuk hasil yang maksimal.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 pt-8">
              <button className="bg-primary text-white px-10 py-5 rounded-2xl font-headline-md text-body-lg md:text-headline-md font-bold hover:shadow-2xl active:scale-95 duration-200 transition-all shadow-md shadow-primary/10">
                Hubungi OSI
              </button>
              <button className="bg-white text-primary px-10 py-5 rounded-2xl font-headline-md text-body-lg md:text-headline-md font-bold hover:bg-surface-container active:scale-95 duration-200 transition-all shadow-sm">
                Jadwalkan Meeting
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
