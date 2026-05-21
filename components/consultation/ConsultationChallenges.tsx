interface Challenge {
  title: string;
  description: string;
  icon: string;
}

const CHALLENGES: Challenge[] = [
  {
    title: "Produk Unggulan",
    description: "TEFA belum memiliki produk atau jasa utama yang menjadi daya tarik pasar.",
    icon: "inventory_2",
  },
  {
    title: "Konsistensi Produksi",
    description: "Kegiatan produksi masih bersifat insidental dan belum terjadwal secara rutin.",
    icon: "history_toggle_off",
  },
  {
    title: "Model Bisnis",
    description: "Belum adanya skema bisnis yang jelas untuk menjamin keberlanjutan unit TEFA.",
    icon: "account_balance_wallet",
  },
  {
    title: "Standarisasi SOP",
    description: "Proses produksi belum terstandarisasi sesuai dengan regulasi industri.",
    icon: "rule",
  },
  {
    title: "Koneksi Industri",
    description: "Belum terintegrasi secara optimal dengan ekosistem mitra industri strategis.",
    icon: "hub",
  },
  {
    title: "Pemasaran Digital",
    description: "Pemasaran masih konvensional dan belum memanfaatkan platform digital.",
    icon: "shopping_cart",
  },
  {
    title: "Budaya Kerja",
    description: "SDM pengajar dan siswa belum terbiasa dengan tekanan project industri.",
    icon: "group",
  },
  {
    title: "Skalabilitas",
    description: "Sulit untuk meningkatkan kapasitas produksi tanpa strategi yang matang.",
    icon: "trending_up",
  },
];

export default function ConsultationChallenges() {
  return (
    <section className="py-24 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold text-primary">
            Tantangan Utama TEFA di SMK
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto leading-relaxed">
            Banyak SMK menghadapi hambatan operasional yang menghambat potensi penuh Teaching Factory mereka.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CHALLENGES.map((challenge, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl border border-outline-variant hover:shadow-lg hover:-translate-y-0.5 duration-200 transition-all flex flex-col gap-4"
            >
              <div className="w-12 h-12 bg-surface-container-low rounded-xl flex items-center justify-center shrink-0">
                <span
                  className="material-symbols-outlined text-secondary text-2xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {challenge.icon}
                </span>
              </div>
              <div className="space-y-1">
                <h4 className="font-headline-md text-base font-bold text-primary">
                  {challenge.title}
                </h4>
                <p className="font-caption text-xs text-on-surface-variant leading-relaxed">
                  {challenge.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
