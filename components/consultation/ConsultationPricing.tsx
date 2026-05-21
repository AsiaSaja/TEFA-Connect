interface Feature {
  text: string;
  active: boolean;
}

interface Tier {
  level: string;
  title: string;
  description: string;
  features: Feature[];
  buttonClass: string;
  isPopular?: boolean;
}

const TIERS: Tier[] = [
  {
    level: "Level 1",
    title: "Paket Starter",
    description: "Ideal untuk pemetaan awal.",
    features: [
      { text: "Assessment Awal", active: true },
      { text: "Audit Kesiapan SMK", active: true },
      { text: "Laporan Rekomendasi", active: true },
      { text: "Roadmap Strategis", active: false },
      { text: "Digitalisasi Sistem", active: false },
    ],
    buttonClass: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  },
  {
    level: "Level 2",
    title: "Paket Growth",
    description: "Pendampingan manajemen intensif.",
    isPopular: true,
    features: [
      { text: "Assessment & Audit", active: true },
      { text: "Roadmap Strategis 5 Thn", active: true },
      { text: "Penyusunan SOP Lengkap", active: true },
      { text: "Perancangan Model Bisnis", active: true },
      { text: "Pendampingan Implementasi", active: false },
    ],
    buttonClass: "bg-secondary-container text-on-secondary-container hover:brightness-110",
  },
  {
    level: "Level 3",
    title: "Paket Complete",
    description: "Transformasi total SMK-Industri.",
    features: [
      { text: "Semua fitur Paket Growth", active: true },
      { text: "Digitalisasi (Sistem/Web)", active: true },
      { text: "Mediasi Kerja Sama Industri", active: true },
      { text: "Pendampingan Implementasi", active: true },
      { text: "Pelatihan Guru & Siswa", active: true },
    ],
    buttonClass: "border-2 border-primary text-primary hover:bg-primary hover:text-white",
  },
];

export default function ConsultationPricing() {
  return (
    <section className="py-24 bg-surface-container-lowest">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold text-primary">
            Pilih Paket Konsultasi Anda
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Tersedia berbagai pilihan paket yang disesuaikan dengan tingkat kematangan TEFA SMK Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
          {TIERS.map((tier, index) => {
            if (tier.isPopular) {
              return (
                <div
                  key={index}
                  className="bg-primary p-10 rounded-3xl border-4 border-secondary shadow-2xl flex flex-col md:scale-105 relative z-10 hover:shadow-3xl duration-300 transition-all text-white"
                >
                  <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-secondary text-white px-6 py-1 rounded-full text-xs font-bold uppercase tracking-widest whitespace-nowrap shadow-md">
                    Paling Populer
                  </div>
                  <div className="mb-8">
                    <span className="text-secondary-fixed font-bold font-label-md uppercase mb-2 block text-xs">
                      {tier.level}
                    </span>
                    <h3 className="font-headline-lg text-2xl md:text-headline-lg font-bold mb-2">
                      {tier.title}
                    </h3>
                    <p className="text-on-primary-container text-sm">
                      {tier.description}
                    </p>
                  </div>
                  <ul className="space-y-4 mb-10 flex-grow">
                    {tier.features.map((feature, fIdx) => (
                      <li
                        key={fIdx}
                        className={`flex items-center gap-3 text-sm ${
                          feature.active ? "text-white" : "opacity-40"
                        }`}
                      >
                        <span className="material-symbols-outlined text-lg shrink-0">
                          {feature.active ? "check_circle" : "block"}
                        </span>
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-4 font-bold rounded-2xl active:scale-95 duration-200 transition-all cursor-pointer text-center text-sm ${tier.buttonClass}`}>
                    Pilih Paket
                  </button>
                </div>
              );
            }

            return (
              <div
                key={index}
                className="bg-white p-10 rounded-3xl border border-outline-variant hover:shadow-2xl hover:-translate-y-1 duration-300 transition-all flex flex-col"
              >
                <div className="mb-8">
                  <span className="text-secondary font-bold font-label-md uppercase mb-2 block text-xs">
                    {tier.level}
                  </span>
                  <h3 className="font-headline-lg text-2xl md:text-headline-lg font-bold text-primary mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-on-surface-variant text-sm">
                    {tier.description}
                  </p>
                </div>
                <ul className="space-y-4 mb-10 flex-grow text-primary">
                  {tier.features.map((feature, fIdx) => (
                    <li
                      key={fIdx}
                      className={`flex items-center gap-3 text-sm ${
                        feature.active ? "text-primary font-semibold" : "opacity-30"
                      }`}
                    >
                      <span className="material-symbols-outlined text-lg shrink-0 text-secondary">
                        {feature.active ? "check_circle" : "block"}
                      </span>
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>
                <button className={`w-full py-4 font-bold rounded-2xl active:scale-95 duration-200 transition-all cursor-pointer text-center text-sm ${tier.buttonClass}`}>
                  Pilih Paket
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
