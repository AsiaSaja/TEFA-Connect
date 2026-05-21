"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export default function AboutCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 md:py-24">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div
          className={`relative bg-primary-container rounded-[32px] md:rounded-[40px] overflow-hidden p-10 md:p-20 text-center transition-all duration-700 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          {/* Abstract Background Decorations */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute -top-24 -left-24 w-72 md:w-96 h-72 md:h-96 bg-secondary-container rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-72 md:w-96 h-72 md:h-96 bg-primary rounded-full blur-3xl" />
          </div>

          <div className="relative z-10">
            <h2 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-white mb-6 md:mb-8 leading-tight">
              Bangun ekosistem TEFA bersama kami.
            </h2>
            <p className="font-body-lg text-body-lg text-primary-fixed-dim mb-10 md:mb-12 max-w-2xl mx-auto leading-relaxed">
              Mari bergabung dalam transformasi digital pendidikan vokasi untuk
              menciptakan masa depan industri Indonesia yang lebih kompetitif.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center">
              <Link
                href="/konsultasi"
                className="px-8 md:px-10 py-3.5 md:py-4 bg-secondary-container text-on-secondary-container font-label-md text-label-md rounded-xl hover:brightness-110 transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
              >
                Hubungi Kami
              </Link>
              <Link
                href="/login?tab=register"
                className="px-8 md:px-10 py-3.5 md:py-4 bg-white text-primary font-label-md text-label-md rounded-xl hover:bg-surface-container transition-all shadow-lg hover:shadow-xl active:scale-[0.98]"
              >
                Daftarkan Sekolah
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
