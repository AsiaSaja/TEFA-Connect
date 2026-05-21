"use client";

interface Step {
  phase: string;
  title: string;
  description: string;
  icon: string;
}

const STEPS: Step[] = [
  {
    phase: "Fase 01",
    title: "Kickoff Bersama Sekolah",
    description: "Pertemuan koordinasi awal untuk merumuskan visi-misi bersama, pembentukan tim pelaksana TEFA, sinkronisasi jadwal, dan penyamaan persepsi seluruh stakeholder.",
    icon: "groups",
  },
  {
    phase: "Fase 02",
    title: "Assessment TEFA & Pemetaan",
    description: "Audit menyeluruh terhadap kompetensi SDM, fasilitas laboratorium, kesiapan kurikulum, tata kelola administrasi, dan potensi produk unggulan sekolah.",
    icon: "analytics",
  },
  {
    phase: "Fase 03",
    title: "Penentuan Produk & Project",
    description: "Pemilihan dan sinkronisasi produk/proyek unggulan sekolah yang akan diproduksi berdasarkan hasil kurasi dan analisis kebutuhan riil industri pasar.",
    icon: "category",
  },
  {
    phase: "Fase 04",
    title: "Mentoring & Implementasi SOP",
    description: "Pendampingan intensif bagi guru dan siswa, penerapan SOP industri secara ketat, proses produksi berkelanjutan, serta pengenalan kendali mutu (QC) standar industri.",
    icon: "engineering",
  },
  {
    phase: "Fase 05",
    title: "Evaluasi Bulanan & Audit",
    description: "Penilaian periodik berkala atas performa operasional TEFA, evaluasi kelayakan kualitas produk, audit penerapan SOP, serta perbaikan berkelanjutan (Kaizen).",
    icon: "assignment_turned_in",
  },
  {
    phase: "Fase 06",
    title: "Showcase & Laporan Akhir",
    description: "Pameran hasil karya unggulan TEFA, peluncuran produk secara resmi di marketplace TEFA Connect, penyerahan sertifikasi industri, dan penyusunan rencana tindak lanjut.",
    icon: "workspace_premium",
  },
];

export default function MentoringTimeline() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-secondary font-bold font-label-md uppercase tracking-wider text-xs bg-secondary/10 px-4 py-1.5 rounded-full">
            Alur Program
          </span>
          <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold text-primary">
            Alur Pelaksanaan Program
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Metodologi pendampingan sistematis One Solusi Indonesia dirancang untuk memastikan keberhasilan transformasi TEFA secara bertahap dan terukur.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pt-4">
          
          {/* Vertical central line (desktop only) */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary via-secondary to-primary-container hidden md:block opacity-20" />

          {/* Timeline steps */}
          <div className="space-y-12 md:space-y-16">
            {STEPS.map((step, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div 
                  key={idx} 
                  className={`flex flex-col md:flex-row items-center justify-between w-full relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  
                  {/* Left/Right Text Box */}
                  <div className="w-full md:w-[45%] group">
                    <div className="bg-surface-container p-8 rounded-3xl border border-outline-variant hover:border-secondary hover:shadow-2xl transition-all duration-300 hover:-translate-y-1">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-secondary font-bold text-xs bg-secondary/10 px-3 py-1 rounded-full uppercase tracking-wider">
                          {step.phase}
                        </span>
                      </div>
                      <h3 className="font-headline-md text-xl font-bold text-primary mb-3">
                        {step.title}
                      </h3>
                      <p className="text-sm text-on-surface-variant leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Numeric Bubble Indicator */}
                  <div className="absolute left-1/2 -translate-x-1/2 w-14 h-14 rounded-full bg-surface border-4 border-primary shadow-lg flex items-center justify-center text-primary font-bold text-lg z-10 hidden md:flex hover:scale-110 duration-200 transition-transform cursor-pointer">
                    <span className="material-symbols-outlined text-primary text-xl font-bold">{step.icon}</span>
                  </div>

                  {/* Empty Spacer Column (desktop only) */}
                  <div className="w-[45%] hidden md:block" />

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
