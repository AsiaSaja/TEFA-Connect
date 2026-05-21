"use client";

import Image from "next/image";

interface SchoolPartner {
  name: string;
  location: string;
  image: string;
  sector: string;
  productsCount: number;
  rating: number;
  highlight: string;
}

const PARTNERS: SchoolPartner[] = [
  {
    name: "SMK Negeri 1 Jakarta",
    location: "Jakarta Pusat",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=600",
    sector: "Pertanian & Teknologi",
    productsCount: 12,
    rating: 4.8,
    highlight: "Pelopor Smart Agriculture Hidroponik"
  },
  {
    name: "SMK Negeri 2 Solo",
    location: "Surakarta",
    image: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=600",
    sector: "Otomotif & Manufaktur",
    productsCount: 8,
    rating: 4.9,
    highlight: "Spesialis Komponen Presisi & Mesin Bubut"
  },
  {
    name: "SMK Negeri 4 Yogyakarta",
    location: "Yogyakarta",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600",
    sector: "Tata Busana & Seni Kreatif",
    productsCount: 15,
    rating: 4.9,
    highlight: "Eksportir Busana Batik Desain Modern"
  },
  {
    name: "SMK Telkom Malang",
    location: "Malang",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=600",
    sector: "TIK & Rekayasa Perangkat Lunak",
    productsCount: 18,
    rating: 5.0,
    highlight: "Developer Aplikasi & Integrasi IoT"
  }
];

export default function SchoolPartners() {
  return (
    <section className="py-24 px-4 md:px-margin-desktop bg-white">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display-lg text-headline-lg font-bold text-primary">
            Profil Sekolah Mitra
          </h2>
          <div className="h-1.5 w-24 bg-secondary rounded-full mx-auto"></div>
          <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto pt-2">
            Direktori sekolah vokasi unggulan yang memproduksi karya berkualitas industri dengan pembinaan standardisasi TEFA.
          </p>
        </div>

        {/* Partners Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="bg-white rounded-2xl overflow-hidden border border-outline-variant shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col"
            >
              {/* Image with grayscale hover effect */}
              <div className="h-48 relative overflow-hidden bg-surface-container">
                <Image
                  src={partner.image}
                  alt={partner.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <div className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  {partner.location}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 flex-grow flex flex-col">
                <span className="text-xs font-semibold text-secondary mb-1">
                  {partner.sector}
                </span>
                <h4 className="font-headline-md text-body-lg font-bold text-primary group-hover:text-secondary transition-colors mb-2">
                  {partner.name}
                </h4>
                <p className="font-caption text-caption text-on-surface-variant leading-relaxed mb-4 flex-grow italic">
                  &ldquo;{partner.highlight}&rdquo;
                </p>

                {/* Metrics */}
                <div className="flex items-center justify-between pt-4 border-t border-outline-variant/60 mt-auto text-caption font-medium text-on-surface-variant">
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-base text-secondary">
                      shopping_bag
                    </span>
                    <span>{partner.productsCount} Produk</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-base text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>
                      star
                    </span>
                    <span className="font-bold text-on-surface">{partner.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
