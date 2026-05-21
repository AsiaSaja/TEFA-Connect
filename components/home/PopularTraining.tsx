'use client'
import Image from "next/image";

export default function PopularTraining() {
  return (
    <section className="py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="mb-12">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-2">Training Terpopuler</h2>
          <p className="text-on-surface-variant">
            Asah skill masa depan dengan kurikulum berbasis proyek nyata industri.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[250px]">
          {/* Main featured */}
          <div className="md:col-span-2 md:row-span-2 rounded-3xl overflow-hidden relative group">
            <div className="w-full h-full relative group-hover:scale-105 transition-transform duration-500">
              <Image
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800"
                alt="Full-stack Web Development"
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 to-tertiary/40 mix-blend-overlay" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/40 to-transparent" />
            <div className="absolute bottom-8 left-8 text-on-primary">
              <span className="bg-secondary-container text-on-secondary-container px-4 py-1 rounded-full text-xs font-bold mb-4 inline-block">
                MOST POPULAR
              </span>
              <h3 className="text-2xl font-bold mb-2">Full-stack Web Development</h3>
              <p className="text-on-primary-container opacity-90">
                Kuasai React, Node.js, dan Database dalam 12 minggu.
              </p>
            </div>
          </div>
          {/* Secondary cards */}
          <div className="rounded-3xl bg-secondary-fixed p-8 flex flex-col justify-between hover:shadow-lg transition-all">
            <span className="material-symbols-outlined text-secondary text-5xl">memory</span>
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-2">IoT Advanced</h3>
              <p className="text-on-secondary-fixed-variant text-caption">
                Implementasi sensor industri dengan ESP32 & MQTT.
              </p>
            </div>
          </div>
          <div className="rounded-3xl bg-tertiary-fixed p-8 flex flex-col justify-between hover:shadow-lg transition-all">
            <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-5xl">smartphone</span>
            <div>
              <h3 className="font-headline-md text-headline-md text-primary mb-2">Mobile App (Flutter)</h3>
              <p className="text-on-tertiary-fixed-variant text-caption">
                Bangun aplikasi Android & iOS dari satu basis kode.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}