"use client";

import Link from "next/link";

interface Program {
  id: string;
  icon: string;
  title: string;
  description: string;
  bgClass: string;
  iconClass: string;
}

const PROGRAMS: Program[] = [
  {
    id: "3-bulan",
    icon: "calendar_month",
    title: "Pendampingan TEFA 3 Bulan",
    description: "Program akselerasi awal untuk merancang model bisnis TEFA, sinkronisasi kurikulum dasar, dan pemetaan potensi produk unggulan sekolah.",
    bgClass: "bg-surface-container-low text-primary border-outline-variant",
    iconClass: "bg-primary text-white",
  },
  {
    id: "6-bulan",
    icon: "update",
    title: "Pendampingan TEFA 6 Bulan",
    description: "Standardisasi kualitas proses produksi, perancangan SOP komprehensif, pelatihan intensif guru, dan peluncuran produk TEFA ke pasar.",
    bgClass: "bg-surface-container-low text-primary border-outline-variant",
    iconClass: "bg-secondary text-white",
  },
  {
    id: "12-bulan",
    icon: "verified",
    title: "Pendampingan TEFA 12 Bulan",
    description: "Transformasi menyeluruh TEFA menuju pengelolaan mandiri (BLUD), koneksi industri strategis, perancangan dashboard performa, dan scale-up digital.",
    bgClass: "bg-primary-container text-white border-white/10",
    iconClass: "bg-secondary-container text-on-secondary-container",
  },
  {
    id: "industri-mengajar",
    icon: "school",
    title: "Industri Mengajar",
    description: "Pembelajaran langsung di kelas oleh praktisi ahli dari industri untuk mentransfer wawasan teknologi terbaru dan budaya kerja industri kepada siswa.",
    bgClass: "bg-surface-container-low text-primary border-outline-variant",
    iconClass: "bg-secondary text-white",
  },
  {
    id: "pbl-industri",
    icon: "inventory",
    title: "PBL Industri",
    description: "Project-Based Learning berbasis proyek riil dari industri mitra untuk melatih kemampuan pemecahan masalah dan kolaborasi siswa sesuai standar.",
    bgClass: "bg-surface-container-low text-primary border-outline-variant",
    iconClass: "bg-primary text-white",
  },
  {
    id: "magang",
    icon: "work",
    title: "Magang Terstruktur",
    description: "Program magang siswa dan guru yang terencana rapi, berfokus pada penguasaan kompetensi industri spesifik didampingi mentor profesional.",
    bgClass: "bg-surface-container-low text-primary border-outline-variant",
    iconClass: "bg-secondary text-white",
  },
];

export default function MentoringPrograms() {
  const handleScrollToCTA = () => {
    const element = document.getElementById("pendampingan-cta");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="pendampingan-programs" className="py-24 bg-surface-container-lowest">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="text-secondary font-bold font-label-md uppercase tracking-wider text-xs bg-secondary/10 px-4 py-1.5 rounded-full">
            Katalog Layanan
          </span>
          <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold text-primary">
            Program Unggulan Pendampingan
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Pilihlah skema pembinaan yang sesuai dengan kebutuhan dan target kematangan ekosistem vokasi di SMK Anda.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 pt-4">
          {PROGRAMS.map((prog) => (
            <div
              key={prog.id}
              className={`p-8 rounded-3xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 flex flex-col justify-between group ${prog.bgClass}`}
            >
              <div>
                {/* Icon */}
                <div className={`w-14 h-14 ${prog.iconClass} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <span className="material-symbols-outlined text-3xl">{prog.icon}</span>
                </div>
                
                {/* Content */}
                <h3 className="font-headline-md text-xl md:text-headline-md font-bold mb-4">
                  {prog.title}
                </h3>
                <p className="text-sm opacity-90 leading-relaxed mb-8">
                  {prog.description}
                </p>
              </div>

              {/* Action Button */}
              <button
                onClick={handleScrollToCTA}
                className="font-label-md font-bold text-sm flex items-center gap-2 group-hover:gap-4 transition-all duration-200 mt-auto cursor-pointer"
              >
                Konsultasikan Sekarang
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
