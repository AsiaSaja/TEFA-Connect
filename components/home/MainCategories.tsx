import Link from "next/link";

export default function MainCategories() {
  const categories = [
    {
      icon: "inventory_2",
      title: "Produk TEFA",
      desc: "Hasil karya orisinal siswa SMK dengan kualitas standar industri.",
      bgClass: "bg-primary-container text-on-primary",
      link: "#",
    },
    {
      icon: "devices",
      title: "Solusi Digital",
      desc: "Implementasi sistem digital profesional dari OSI untuk SMK.",
      bgClass: "bg-secondary text-white",
      link: "#",
    },
    {
      icon: "school",
      title: "Training",
      desc: "Bootcamp intensif teknologi terbaru untuk siswa dan guru.",
      bgClass: "bg-secondary-container text-on-secondary-container",
      link: "#",
    },
    {
      icon: "support_agent",
      title: "Konsultasi",
      desc: "Pendampingan strategis pendirian dan optimalisasi TEFA.",
      bgClass: "bg-outline text-white",
      link: "#",
    },
    {
      icon: "handshake",
      title: "Pendampingan",
      desc: "Integrasi SMK dengan ekosistem industri berkelanjutan.",
      bgClass: "bg-primary text-white",
      link: "#",
    },
  ];

  return (
    <section className="py-20 bg-surface">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
            Layanan Utama Kami
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">
            Pilih kategori layanan yang sesuai dengan kebutuhan pengembangan institusi atau karir profesional Anda.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat, i) => (
            <div
              key={i}
              className="bg-white border border-outline-variant p-8 rounded-2xl hover:border-secondary hover:shadow-xl transition-all group"
            >
              <div
                className={`w-14 h-14 ${cat.bgClass} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}
              >
                <span className="material-symbols-outlined text-3xl">{cat.icon}</span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-3">{cat.title}</h3>
              <p className="text-caption text-on-surface-variant mb-6">{cat.desc}</p>
              <Link
                href={cat.link}
                className="text-secondary font-label-md flex items-center gap-2 group-hover:gap-4 transition-all"
              >
                Lihat Detail <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}