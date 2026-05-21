"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutValues() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-24 bg-surface">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop text-center mb-14">
        <h2
          className={`font-headline-lg text-headline-lg text-primary mb-4 transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Nilai Inti Kami
        </h2>
        <p
          className={`font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto transition-all duration-600 delay-100 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          Prinsip yang mendasari setiap langkah kami dalam memberdayakan
          pendidikan vokasi.
        </p>
      </div>

      <div
        className={`max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 md:grid-cols-6 gap-5 transition-all duration-700 delay-200 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        {/* Kolaborasi - Large */}
        <div className="md:col-span-3 bg-white p-8 md:p-10 rounded-3xl border border-outline-variant hover:shadow-xl transition-all duration-300 flex flex-col justify-end min-h-[280px] md:min-h-[300px] group">
          <span className="material-symbols-outlined text-5xl text-secondary mb-5 transition-transform duration-300 group-hover:scale-110 block">
            group_work
          </span>
          <h3 className="font-headline-lg text-headline-lg text-primary mb-2">
            Kolaborasi
          </h3>
          <p className="text-on-surface-variant text-body-md">
            Membangun sinergi yang kuat antara pendidikan dan dunia usaha.
          </p>
        </div>

        {/* Inovasi - Large Accent */}
        <div className="md:col-span-3 bg-secondary p-8 md:p-10 rounded-3xl text-white hover:shadow-xl transition-all duration-300 flex flex-col justify-end min-h-[280px] md:min-h-[300px] group">
          <span className="material-symbols-outlined text-5xl text-white mb-5 transition-transform duration-300 group-hover:scale-110 block">
            lightbulb
          </span>
          <h3 className="font-headline-lg text-headline-lg mb-2">Inovasi</h3>
          <p className="text-secondary-fixed text-body-md">
            Selalu mengadopsi teknologi terbaru untuk solusi pendidikan vokasi.
          </p>
        </div>

        {/* Produktivitas */}
        <div className="md:col-span-2 bg-white p-8 md:p-10 rounded-3xl border border-outline-variant hover:shadow-xl transition-all duration-300 flex flex-col justify-end min-h-[230px] md:min-h-[250px] group">
          <span className="material-symbols-outlined text-5xl text-secondary mb-5 transition-transform duration-300 group-hover:scale-110 block">
            precision_manufacturing
          </span>
          <h3 className="font-headline-md text-headline-md text-primary mb-2">
            Produktivitas
          </h3>
          <p className="text-on-surface-variant text-caption">
            Fokus pada hasil nyata yang berkualitas.
          </p>
        </div>

        {/* Keberlanjutan */}
        <div className="md:col-span-2 bg-primary-container p-8 md:p-10 rounded-3xl hover:shadow-xl transition-all duration-300 flex flex-col justify-end min-h-[230px] md:min-h-[250px] group">
          <span className="material-symbols-outlined text-5xl text-secondary-container mb-5 transition-transform duration-300 group-hover:scale-110 block">
            eco
          </span>
          <h3 className="font-headline-md text-headline-md text-white mb-2">
            Keberlanjutan
          </h3>
          <p className="text-on-primary-container text-caption">
            Program yang memberikan manfaat jangka panjang bagi SMK.
          </p>
        </div>

        {/* Dampak Nyata */}
        <div className="md:col-span-2 bg-white p-8 md:p-10 rounded-3xl border border-outline-variant hover:shadow-xl transition-all duration-300 flex flex-col justify-end min-h-[230px] md:min-h-[250px] group">
          <span className="material-symbols-outlined text-5xl text-secondary mb-5 transition-transform duration-300 group-hover:scale-110 block">
            ads_click
          </span>
          <h3 className="font-headline-md text-headline-md text-primary mb-2">
            Dampak Nyata
          </h3>
          <p className="text-on-surface-variant text-caption">
            Perubahan terukur pada kualitas lulusan dan sekolah.
          </p>
        </div>
      </div>
    </section>
  );
}
