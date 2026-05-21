interface Service {
  title: string;
  description: string;
  icon: string;
  output: string;
  duration: string;
}

const SERVICES: Service[] = [
  {
    title: "Konsultasi Pendirian",
    description: "Perencanaan awal pendirian TEFA sesuai dengan kompetensi keahlian dan potensi daerah.",
    icon: "business_center",
    output: "Dokumen Analisis Kelayakan",
    duration: "2-4 Minggu",
  },
  {
    title: "Audit Kesiapan",
    description: "Evaluasi komprehensif terhadap infrastruktur, SDM, dan tata kelola TEFA eksisting.",
    icon: "fact_check",
    output: "Laporan Audit & Rekomendasi",
    duration: "1-2 Minggu",
  },
  {
    title: "Penyusunan Roadmap",
    description: "Pemetaan langkah strategis pengembangan TEFA jangka pendek dan panjang.",
    icon: "map",
    output: "Buku Roadmap 5 Tahun",
    duration: "3-4 Minggu",
  },
  {
    title: "Penyusunan SOP",
    description: "Standarisasi prosedur operasional mulai dari produksi hingga QC berstandar industri.",
    icon: "settings_suggest",
    output: "Manual SOP Lengkap",
    duration: "4-6 Minggu",
  },
  {
    title: "Digitalisasi TEFA",
    description: "Implementasi sistem manajemen digital untuk inventory, produksi, dan penjualan online.",
    icon: "devices",
    output: "Sistem & Dashboard Digital",
    duration: "8-12 Minggu",
  },
  {
    title: "Model Bisnis & Kemitraan",
    description: "Perancangan skema bisnis yang menguntungkan dan mediasi dengan industri besar.",
    icon: "handshake",
    output: "PKS Industri & Business Plan",
    duration: "4-8 Minggu",
  },
];

export default function ConsultationServices() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="max-w-xl mb-16 space-y-2">
          <span className="text-secondary font-bold font-label-md uppercase tracking-wider text-xs md:text-sm block">
            Solusi Kami
          </span>
          <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold text-primary">
            Layanan Konsultasi Strategis
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl border border-outline-variant overflow-hidden hover:border-secondary hover:shadow-lg transition-all duration-300 group flex flex-col h-full"
            >
              <div className="p-8 flex flex-col flex-grow">
                {/* Icon Container */}
                <div className="w-14 h-14 bg-surface-container-low rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary duration-300 transition-colors shrink-0">
                  <span className="material-symbols-outlined text-secondary text-2xl group-hover:text-white duration-300 transition-colors">
                    {service.icon}
                  </span>
                </div>

                {/* Info Text */}
                <h3 className="font-headline-md text-xl font-bold mb-4 text-primary group-hover:text-secondary duration-200 transition-colors">
                  {service.title}
                </h3>
                <p className="font-body-md text-sm text-on-surface-variant mb-6 leading-relaxed flex-grow">
                  {service.description}
                </p>

                {/* Output Details */}
                <div className="space-y-3 mb-8 border-t border-outline-variant/30 pt-4 mt-auto">
                  <div className="flex items-center gap-3 text-on-surface text-xs md:text-sm">
                    <span className="material-symbols-outlined text-secondary text-lg shrink-0">
                      description
                    </span>
                    <span className="leading-snug">
                      <strong className="text-primary font-semibold">Output:</strong> {service.output}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-on-surface text-xs md:text-sm">
                    <span className="material-symbols-outlined text-secondary text-lg shrink-0">
                      schedule
                    </span>
                    <span>
                      <strong className="text-primary font-semibold">Durasi:</strong> {service.duration}
                    </span>
                  </div>
                </div>

                {/* Action button */}
                <button className="w-full py-3.5 border-2 border-primary hover:border-secondary text-primary hover:text-white hover:bg-secondary font-bold text-sm rounded-xl active:scale-95 duration-200 transition-all cursor-pointer">
                  Detail
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
