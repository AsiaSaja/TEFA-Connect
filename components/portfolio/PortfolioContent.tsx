"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PORTFOLIO_ITEMS, PortfolioItem } from "@/lib/portfolios";

const CATEGORIES = [
  "Semua",
  "Produk TEFA",
  "Website",
  "Mobile App",
  "IoT",
  "AI & Computer Vision",
  "Training",
  "Konsultasi TEFA",
  "Pendampingan Industri",
];

export default function PortfolioContent() {
  const [activeCategory, setActiveCategory] = useState("Semua");

  const filteredItems =
    activeCategory === "Semua"
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-screen bg-background text-on-background font-body-md selection:bg-secondary-fixed selection:text-on-secondary-fixed">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[#000a1e]/70 mix-blend-multiply z-10"></div>
          <Image
            alt="Hero Industrial Banner"
            fill
            priority
            className="object-cover"
            sizes="100vw"
            src="https://lh3.googleusercontent.com/aida/ADBb0uiHZf3WfrsSRguEPmHLnqESWWU8f_EhYIR95z2Jo6IJsg2mho8GDPfiTXvx4EfiZ-YtW4yB9XqOI4QyKF0xbOg0Bua7mT5df8ksEM-1slhxqjB_xGLWlIsHiBeNgCZI9-yfZABuSB_gPlEoxZXCl2zoq_70ibuRH3feDxyWckCXqgI9VnT7lHu2GW7D8gkPUevlvsed2VBimOa54DD7aPY_iK0x4ciUwvclcVy63AJEVUMm21ZUBCXwv2g"
          />
        </div>
        <div className="relative z-20 px-6 md:px-12 max-w-[1280px] mx-auto w-full">
          <div className="max-w-2xl">
            <h1 className="font-display-lg text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
              Portofolio Karya dan Implementasi
            </h1>
            <p className="font-body-lg text-lg text-[#aec7f6] mb-10 leading-relaxed">
              Lihat berbagai karya TEFA SMK, implementasi teknologi OSI, dan kolaborasi project bersama industri untuk mencetak masa depan vokasi Indonesia.
            </p>
            <div className="flex gap-4">
              <Link
                href="/solusi"
                className="bg-[#2dbcfe] text-[#004866] hover:bg-[#c6e7ff] hover:text-[#001e2d] transition-all px-8 py-4 rounded-xl font-bold flex items-center gap-2 shadow-lg active:scale-95 duration-200"
              >
                Mulai Project Baru
                <span className="material-symbols-outlined select-none">trending_flat</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Portofolio */}
      <section className="py-6 bg-surface-container-low border-b border-outline-variant sticky top-[80px] z-40 backdrop-blur-md bg-opacity-95 shadow-sm">
        <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
          <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`whitespace-nowrap px-6 py-3 rounded-full font-label-md text-sm font-semibold transition-all active:scale-95 duration-150 cursor-pointer ${
                    isActive
                      ? "bg-[#000a1e] text-white shadow-md font-bold scale-105"
                      : "bg-white text-on-surface border border-outline-variant hover:border-[#00658d] hover:text-[#00658d]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Grid Portofolio */}
      <section className="py-20 px-6 md:px-12 max-w-[1280px] mx-auto">
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500">
            {filteredItems.map((project) => (
              <div
                key={project.id}
                className="group bg-white rounded-xl border border-outline-variant overflow-hidden hover:shadow-xl hover:border-secondary/40 transition-all duration-300 flex flex-col h-full"
              >
                <div className="aspect-video relative overflow-hidden bg-surface-container">
                  <Image
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    src={project.image}
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-[#00658d] text-white text-[10px] uppercase tracking-wider font-bold px-3.5 py-1.5 rounded-full shadow-md">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6 flex flex-col flex-grow justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <h3 className="font-headline-md text-lg md:text-xl font-bold text-primary group-hover:text-secondary transition-colors duration-200 line-clamp-1">
                        {project.title}
                      </h3>
                      <span className="text-xs font-semibold text-outline py-0.5 px-2 bg-surface-container rounded-md flex-shrink-0">
                        {project.year}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mb-4">
                      <span className="material-symbols-outlined text-base text-[#00658d] select-none">
                        {project.type === "school" ? "school" : "business"}
                      </span>
                      <span className="font-label-md text-xs font-semibold text-on-surface-variant line-clamp-1">
                        {project.institution}
                      </span>
                    </div>
                    <p className="font-body-md text-sm text-on-surface-variant mb-6 line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                  <button className="w-full py-3 bg-surface-container-high text-primary font-bold rounded-lg group-hover:bg-primary group-hover:text-white transition-all duration-300 flex items-center justify-center gap-2 active:scale-98">
                    Lihat Detail
                    <span className="material-symbols-outlined text-sm font-bold group-hover:translate-x-1 transition-transform select-none">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-20 text-center flex flex-col items-center justify-center">
            <span className="material-symbols-outlined text-6xl text-outline mb-4 select-none">
              search_off
            </span>
            <h3 className="text-xl font-bold text-primary mb-2">Projek Tidak Ditemukan</h3>
            <p className="text-on-surface-variant max-w-md">
              Belum ada projek portofolio di kategori &quot;{activeCategory}&quot;. Coba filter kategori yang lain.
            </p>
          </div>
        )}
      </section>

      {/* Section Highlight Case Study */}
      <section className="py-24 bg-primary text-white">
        <div className="px-6 md:px-12 max-w-[1280px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-12 items-center mb-20">
            <div className="lg:w-1/2">
              <h2 className="font-headline-lg text-3xl md:text-4xl font-extrabold mb-6 text-white leading-tight">
                Kisah Sukses Transformasi Digital
              </h2>
              <p className="font-body-lg text-lg text-[#aec7f6] leading-relaxed">
                Mempelajari bagaimana kolaborasi strategis antara TEFA SMK dan OSI menghasilkan dampak nyata bagi industri dan pendidikan.
              </p>
            </div>
            <div className="lg:w-1/2 flex justify-end w-full relative h-[320px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                alt="Collaboration Illustration"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                src="https://lh3.googleusercontent.com/aida/ADBb0uj-TzFnl2X8turQp0W6T-SqPG144fAuwStrctKQSyWZuFxglPEwKbmde9Hmx8CWQUYUYEFcxgPfCBL_k3UrW0dlB2i8qp6c4NOuiFVuc6ayMWUaXAzd-HMj0FqSRtEuDYA-vTwYr2ATP9asbzKI8zBKCOnUWk41Sip4iCyUdiQjuiAt8igAy7cZAjgxMvlPQjTo4G4KohoI4177A_M04Q8wuspauiczz0q7J6m-AojM1pc5ttHlP9siDxc"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Case Study 1 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between cursor-pointer group">
              <div>
                <div className="w-16 h-16 bg-[#2dbcfe]/20 text-[#2dbcfe] rounded-xl flex items-center justify-center mb-6 shadow-inner">
                  <span className="material-symbols-outlined text-4xl select-none">cloud_done</span>
                </div>
                <h4 className="font-headline-md text-xl font-bold mb-3 text-white">
                  Digitalisasi TEFA
                </h4>
                <p className="font-body-md text-sm text-[#aec7f6] mb-6 leading-relaxed">
                  Transformasi cloud untuk unit produksi sekolah guna manajemen inventaris dan transaksi real-time.
                </p>
              </div>
              <Link
                href="/solusi"
                className="text-[#c6e7ff] font-bold flex items-center gap-2 group-hover:text-white transition-colors duration-200 mt-auto"
              >
                Baca Selengkapnya
                <span className="material-symbols-outlined group-hover:translate-x-1.5 transition-transform text-lg select-none">
                  chevron_right
                </span>
              </Link>
            </div>

            {/* Case Study 2 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between cursor-pointer group">
              <div>
                <div className="w-16 h-16 bg-[#2dbcfe]/20 text-[#2dbcfe] rounded-xl flex items-center justify-center mb-6 shadow-inner">
                  <span className="material-symbols-outlined text-4xl select-none">sensors</span>
                </div>
                <h4 className="font-headline-md text-xl font-bold mb-3 text-white">
                  IoT Monitoring
                </h4>
                <p className="font-body-md text-sm text-[#aec7f6] mb-6 leading-relaxed">
                  Implementasi sensor industri pada lini produksi SMK untuk efisiensi energi dan perawatan prediktif.
                </p>
              </div>
              <Link
                href="/solusi"
                className="text-[#c6e7ff] font-bold flex items-center gap-2 group-hover:text-white transition-colors duration-200 mt-auto"
              >
                Baca Selengkapnya
                <span className="material-symbols-outlined group-hover:translate-x-1.5 transition-transform text-lg select-none">
                  chevron_right
                </span>
              </Link>
            </div>

            {/* Case Study 3 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 hover:bg-white/15 transition-all duration-300 flex flex-col justify-between cursor-pointer group">
              <div>
                <div className="w-16 h-16 bg-[#2dbcfe]/20 text-[#2dbcfe] rounded-xl flex items-center justify-center mb-6 shadow-inner">
                  <span className="material-symbols-outlined text-4xl select-none">shopping_cart</span>
                </div>
                <h4 className="font-headline-md text-xl font-bold mb-3 text-white">
                  Marketplace Produk SMK
                </h4>
                <p className="font-body-md text-sm text-[#aec7f6] mb-6 leading-relaxed">
                  Skalabilitas platform e-commerce nasional untuk menghubungkan ribuan sekolah dengan pembeli retail.
                </p>
              </div>
              <Link
                href="/marketplace"
                className="text-[#c6e7ff] font-bold flex items-center gap-2 group-hover:text-white transition-colors duration-200 mt-auto"
              >
                Baca Selengkapnya
                <span className="material-symbols-outlined group-hover:translate-x-1.5 transition-transform text-lg select-none">
                  chevron_right
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 md:px-12 max-w-[1280px] mx-auto text-center">
        <div className="bg-surface-container rounded-3xl p-8 md:p-16 relative overflow-hidden border border-outline-variant/60 shadow-sm">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#00658d]/5 rounded-full -mr-32 -mt-32"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#000a1e]/5 rounded-full -ml-24 -mb-24"></div>
          <h2 className="font-headline-lg text-2xl md:text-3xl font-bold text-primary mb-6 relative z-10">
            Siap membuat portofolio digital untuk sekolah atau bisnis Anda?
          </h2>
          <p className="font-body-lg text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto mb-10 relative z-10 leading-relaxed">
            Hubungi tim ahli kami untuk mulai merancang solusi teknologi yang tepat sasaran dan berdampak luas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center relative z-10">
            <Link
              href="/konsultasi"
              className="px-8 py-4 bg-primary text-on-primary hover:bg-[#000a1e]/90 text-white rounded-xl font-bold transition-all shadow-md active:scale-95 duration-150"
            >
              Konsultasi Project
            </Link>
            <Link
              href="/solusi"
              className="px-8 py-4 border-2 border-[#00658d] text-[#00658d] hover:bg-[#00658d]/5 rounded-xl font-bold transition-all active:scale-95 duration-150"
            >
              Lihat Solusi OSI
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
