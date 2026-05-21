"use client";

interface PackageItem {
  title: string;
  icon: string;
  description: string;
  price: string;
  features: string[];
}

const PACKAGES: PackageItem[] = [
  {
    title: "Paket Website UMKM",
    icon: "storefront",
    description: "Website profil profesional untuk branding bisnis lokal.",
    price: "Rp 2.500.000",
    features: [
      "Responsive Layout",
      "SEO Friendly",
      "Free Domain & Hosting"
    ]
  },
  {
    title: "Paket Website Sekolah",
    icon: "school",
    description: "Portal informasi lengkap sekolah dengan fitur PPDB.",
    price: "Rp 5.000.000",
    features: [
      "LMS Integration",
      "PPDB Online",
      "Guru & Siswa Portal"
    ]
  },
  {
    title: "Paket POS Kasir",
    icon: "receipt_long",
    description: "Sistem kasir cloud untuk manajemen stok & penjualan.",
    price: "Rp 3.500.000",
    features: [
      "Multi-outlet Support",
      "Real-time Inventory",
      "Laporan Keuangan"
    ]
  },
  {
    title: "Paket IoT Monitoring",
    icon: "precision_manufacturing",
    description: "Monitoring aset & lingkungan real-time via Dashboard.",
    price: "Rp 12.000.000",
    features: [
      "Sensor Hardware",
      "Mobile App Access",
      "Email Alert System"
    ]
  }
];

export default function SolutionsPackages() {
  const handleConsultClick = () => {
    const element = document.getElementById("solusi-cta");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="solusi-packages" className="py-24 bg-surface-container-low scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="space-y-2">
            <h2 className="font-display-lg text-headline-lg font-bold text-primary">
              Paket Siap Pakai
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
              Solusi cepat dan terstandarisasi untuk kebutuhan mendesak organisasi Anda.
            </p>
          </div>
          <button 
            onClick={handleConsultClick}
            className="text-secondary font-bold flex items-center gap-2 hover:underline transition-all group"
          >
            <span>Lihat Semua Paket</span>
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.title}
              className="bg-white rounded-2xl border border-outline-variant flex flex-col h-full overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="p-6 flex-grow flex flex-col">
                <div className="mb-4 text-secondary group-hover:scale-110 transition-transform duration-300 w-12 h-12 rounded-xl bg-secondary-container/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-3xl">
                    {pkg.icon}
                  </span>
                </div>
                
                <h3 className="font-headline-md text-body-lg font-bold text-primary mb-2">
                  {pkg.title}
                </h3>
                <p className="font-caption text-caption text-on-surface-variant mb-6 flex-grow leading-relaxed">
                  {pkg.description}
                </p>
                
                <div className="space-y-1 mb-6 pt-4 border-t border-outline-variant/60">
                  <p className="font-body-md text-xs text-on-surface-variant">Mulai dari</p>
                  <p className="font-headline-md text-xl font-extrabold text-secondary">
                    {pkg.price}
                  </p>
                </div>

                <ul className="space-y-3 mb-6 flex-grow">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2.5 font-caption text-caption text-on-surface">
                      <span className="material-symbols-outlined text-primary text-base font-bold">
                        check_circle
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Actions Footer */}
              <div className="p-6 pt-0 flex gap-3">
                <button
                  onClick={handleConsultClick}
                  className="flex-grow py-3 border border-outline text-primary rounded-lg font-label-md text-sm font-semibold hover:bg-surface-container-low transition-colors active:scale-95 duration-150"
                >
                  Detail
                </button>
                <button
                  onClick={handleConsultClick}
                  className="flex-grow py-3 bg-secondary text-white rounded-lg font-label-md text-sm font-semibold hover:brightness-110 transition-all active:scale-95 duration-150 shadow-md shadow-secondary/10"
                >
                  Ajukan
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
