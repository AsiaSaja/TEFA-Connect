"use client";

interface StoryPillar {
  title: string;
  icon: string;
  description: string;
}

const PILLARS: StoryPillar[] = [
  {
    title: "Belajar dari Proyek Nyata",
    icon: "school",
    description: "Siswa terlibat langsung dalam proses produksi standar industri."
  },
  {
    title: "Unit Produksi Mandiri",
    icon: "precision_manufacturing",
    description: "Sekolah membangun ekosistem bisnis yang berkelanjutan."
  },
  {
    title: "Talenta Siap Kerja",
    icon: "handshake",
    description: "Industri mendapatkan calon tenaga kerja dengan pengalaman real."
  }
];

export default function TefaStory() {
  return (
    <section className="py-24 px-4 md:px-margin-desktop bg-primary text-on-primary">
      <div className="max-w-4xl mx-auto">
        
        {/* Header Title */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display-lg text-headline-lg text-white mb-stack-lg font-bold">
            Cerita TEFA
          </h2>
          <p className="font-body-lg text-body-md md:text-body-lg text-primary-fixed leading-relaxed max-w-3xl mx-auto opacity-90">
            Setiap produk TEFA adalah hasil pembelajaran berbasis produksi yang melibatkan siswa, guru, dan standar industri. Kami bukan sekadar membuat barang, tapi membangun kompetensi masa depan.
          </p>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="flex flex-col items-center text-center p-6 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 group shadow-md"
            >
              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined text-4xl text-secondary-fixed">
                  {pillar.icon}
                </span>
              </div>
              <h4 className="font-headline-md text-body-lg font-bold text-white mb-2">
                {pillar.title}
              </h4>
              <p className="font-caption text-caption text-outline-variant leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
