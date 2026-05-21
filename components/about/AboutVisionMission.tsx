"use client";

import { useEffect, useRef, useState } from "react";

export default function AboutVisionMission() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const missions = [
    {
      icon: "storefront",
      title: "Pemasaran Digital",
      desc: "Mendorong pemasaran digital untuk seluruh produk unggulan TEFA SMK.",
    },
    {
      icon: "school",
      title: "Project-based Training",
      desc: "Pelatihan teknologi berbasis proyek nyata untuk mengasah kompetensi teknis.",
    },
    {
      icon: "architecture",
      title: "Pendampingan TEFA",
      desc: "Membantu sekolah dalam membangun dan merancang ekosistem TEFA yang standar.",
    },
    {
      icon: "hub",
      title: "Koneksi Industri",
      desc: "Menghubungkan SMK dengan jaringan industri luas milik OSI.",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-24 bg-primary text-white overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Vision */}
          <div
            className={`lg:col-span-5 transition-all duration-700 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-headline-lg text-headline-lg mb-8">
              Visi Kami
            </h2>
            <div className="p-8 md:p-10 bg-primary-container rounded-2xl border border-on-primary-container/20 relative overflow-hidden">
              {/* Decorative blur */}
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-secondary-container/20 rounded-full blur-3xl" />
              <p className="font-headline-md text-headline-md italic leading-relaxed text-primary-fixed-dim relative z-10">
                &ldquo;Menjadi platform kolaborasi TEFA dan industri yang
                membantu SMK menghasilkan produk, talenta, dan layanan yang siap
                bersaing di pasar nyata.&rdquo;
              </p>
            </div>
          </div>

          {/* Mission */}
          <div
            className={`lg:col-span-7 transition-all duration-700 delay-200 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="font-headline-lg text-headline-lg mb-8">
              Misi Strategis
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {missions.map((m, i) => (
                <div
                  key={i}
                  className="p-6 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300 border border-white/10 group cursor-default"
                  style={{ transitionDelay: `${(i + 1) * 100}ms` }}
                >
                  <span className="material-symbols-outlined text-secondary-container mb-4 text-4xl block transition-transform duration-300 group-hover:scale-110">
                    {m.icon}
                  </span>
                  <h3 className="font-headline-md text-headline-md mb-2">
                    {m.title}
                  </h3>
                  <p className="text-body-md text-on-primary-container">
                    {m.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
