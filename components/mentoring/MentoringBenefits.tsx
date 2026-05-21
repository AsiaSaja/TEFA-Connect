"use client";

interface Benefit {
  title: string;
  description: string;
  icon: string;
}

const BENEFITS: Benefit[] = [
  {
    title: "Produk TEFA Siap Pasar",
    description: "Membantu standardisasi produk karya siswa hingga memiliki kualitas kemasan, performa, dan fungsi yang layak dipasarkan secara komersial.",
    icon: "shopping_bag",
  },
  {
    title: "Insight Industri bagi Guru",
    description: "Memperkaya kompetensi vokasi dan wawasan praktis guru pendidik perihal perkembangan teknologi terbaru serta budaya kerja industri modern.",
    icon: "psychology",
  },
  {
    title: "Portofolio Nyata Siswa",
    description: "Siswa terlibat langsung dalam pengerjaan proyek riil industri, membangun reputasi profesional, dan portofolio portabel untuk modal karir mereka.",
    icon: "article",
  },
  {
    title: "Unit Produksi Aktif",
    description: "Mengakselerasi tata kelola unit bisnis sekolah secara mandiri dan profesional, menghasilkan pendapatan finansial yang sehat bagi institusi.",
    icon: "storefront",
  },
  {
    title: "Akses Talenta Unggul",
    description: "Membangun jembatan rekrutmen langsung bagi industri mitra untuk mendapatkan suplai lulusan terbaik yang siap kerja tanpa pelatihan ulang.",
    icon: "person_search",
  },
  {
    title: "KPI & Target Terukur",
    description: "Menyediakan parameter evaluasi performa yang transparan dengan dukungan dashboard monitoring progres untuk menjamin ketercapaian target.",
    icon: "query_stats",
  },
];

export default function MentoringBenefits() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Decorative patterns */}
      <div 
        className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none" 
        style={{ 
          backgroundImage: "radial-gradient(#ffffff 2px, transparent 2px)", 
          backgroundSize: "40px 40px" 
        }}
      ></div>
      <div className="absolute -left-40 top-1/3 w-96 h-96 bg-secondary-container rounded-full opacity-10 blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute -right-40 bottom-1/4 w-96 h-96 bg-secondary rounded-full opacity-15 blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-secondary-fixed font-bold font-label-md uppercase tracking-wider text-xs bg-white/10 px-4 py-1.5 rounded-full">
            Dampak & Manfaat
          </span>
          <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold text-white">
            Manfaat Strategis Pendampingan
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-primary-container max-w-2xl mx-auto leading-relaxed opacity-85">
            Integrasi kolaboratif antara sekolah dan industri menghasilkan ekosistem pembelajaran yang aplikatif, mandiri, dan berkesinambungan.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {BENEFITS.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 hover:bg-white/10 hover:shadow-3xl hover:-translate-y-1.5 duration-300 transition-all group flex flex-col justify-start"
            >
              {/* Header inside card */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-secondary-container text-on-secondary-container flex items-center justify-center group-hover:scale-110 duration-200 transition-transform">
                  <span className="material-symbols-outlined text-2xl font-bold">{benefit.icon}</span>
                </div>
                <h3 className="font-headline-md text-lg font-bold text-white">
                  {benefit.title}
                </h3>
              </div>
              
              {/* Description */}
              <p className="text-sm text-on-primary-container leading-relaxed opacity-90">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
