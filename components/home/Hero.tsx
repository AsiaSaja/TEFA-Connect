// src/components/sections/Hero.tsx
'use client'

import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-primary-container py-20 md:py-32">
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-secondary to-transparent rounded-l-full blur-3xl" />
      </div>
      <div className="max-w-[1280px] mx-auto px-4 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-6 items-center relative z-10">
        <div className="text-on-primary">
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg mb-6 leading-tight">
            Marketplace Produk, Training, dan Pendampingan TEFA Berbasis Industri
          </h1>
          <p className="font-body-lg text-body-lg mb-10 text-on-primary-container max-w-xl">
            TEFA Connect menghubungkan produk Teaching Factory SMK, solusi digital OSI, pelatihan teknologi, dan pendampingan industri dalam satu platform digital.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-label-md hover:shadow-lg transition-all active:scale-95">
              Jelajahi Produk
            </button>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-xl font-label-md hover:bg-white/20 transition-all">
              Konsultasi TEFA
            </button>
            <button className="border border-secondary-container text-secondary-container px-8 py-4 rounded-xl font-label-md hover:bg-secondary-container/10 transition-all">
              Lihat Training
            </button>
          </div>
        </div>
        <div className="hidden lg:block relative">
          <div className="aspect-video rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 relative bg-gradient-to-br from-primary/20 to-secondary/20">
            <Image
              src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&q=80&w=800"
              alt="Vocational Technology and Engineering Lab"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent pointer-events-none" />
          </div>
          <div className="absolute -bottom-8 -left-8 glass-card p-6 rounded-2xl shadow-xl max-w-xs">
            <div className="flex items-center gap-4 mb-2">
              <span className="material-symbols-outlined text-secondary text-3xl">verified_user</span>
              <span className="font-headline-md text-headline-md text-primary">Industri Terakreditasi</span>
            </div>
            <p className="text-caption text-on-surface-variant">
              Kurikulum dan output yang diselaraskan langsung dengan kebutuhan industri global.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}