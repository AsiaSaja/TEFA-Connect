"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image"

export default function AboutStory() {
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

  const highlights = [
    {
      icon: "check_circle",
      text: "Digitalisasi produk TEFA untuk menjangkau pasar yang lebih luas dan efisien.",
    },
    {
      icon: "check_circle",
      text: "Penguatan kompetensi siswa dan guru melalui paparan teknologi industri terkini.",
    },
    {
      icon: "check_circle",
      text: "Membangun jembatan kolaborasi aktif antara SMK dan mitra industri strategis.",
    },
    {
      icon: "check_circle",
      text: "Pemasaran produk sekolah yang terukur dan berorientasi pada kualitas industri.",
    },
  ];

  return (
    <section ref={sectionRef} className="py-20 md:py-24 bg-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
          }`}
        >
          <div className="flex items-center gap-2 mb-4">
            <span className="w-12 h-0.5 bg-secondary-container" />
            <span className="font-label-md text-label-md text-secondary uppercase tracking-[0.15em]">
              Cerita Kami
            </span>
          </div>
          <h2 className="font-headline-lg text-headline-lg text-primary mb-8 leading-snug">
            Dikembangkan oleh PT Oemah Solution Indonesia (OSI)
          </h2>
          <div className="space-y-6 text-on-surface-variant">
            <p className="font-body-lg text-body-lg leading-relaxed">
              TEFA Connect lahir dari visi besar PT Oemah Solution Indonesia
              (OSI) untuk mentransformasi pendidikan vokasi di Indonesia melalui
              digitalisasi yang berkelanjutan.
            </p>
            <ul className="space-y-4">
              {highlights.map((item, i) => (
                <li
                  key={i}
                  className={`flex items-start gap-3 transition-all duration-500`}
                  style={{ transitionDelay: `${(i + 1) * 150}ms` }}
                >
                  <span className="material-symbols-outlined text-secondary-container mt-0.5 shrink-0">
                    {item.icon}
                  </span>
                  <span className="text-body-md">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Images Grid */}
        <div
          className={`grid grid-cols-2 gap-4 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
          }`}
        >
          <div className="space-y-4 pt-12">
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-3/4 group">
              <Image
                alt="Students Working"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgUZr2gUOnIVuOQ8QbEc5mSdCS_H9m46Q6hjTnm0ErduOvUuenEP6rnllUHdOI6GC6tP5ovXFTlmJ90g-s8RmlxLzbXtGQdvCugXw0__QSPEaQ095sZ4DKHsMwFPlQqxuXDPTCZmslyGelZVCb7d9MF62EtKfANxU4WoWnv_IyKaiXlbcBbJrrBiT6Q-geCz51E4FZoLog8_dQjMgViFPqz3YTzxvZD05FsqQ5Dhs60yqQJsvTXZLCyxnrFy544aczSUOnsshvhng"
              />
            </div>
          </div>
          <div className="space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-lg aspect-3/4 group">
              <Image
                alt="Tech Collaboration"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKpCobrtwryUyGW1isflL20LPcSc4p4SOLQ4QHpRPa0gZQn4aXih9gWjlZdzak0RaDzS3Ng3g3OEDxYezRgoJBw8lZc7UBtfcltWVbtauakZnlg1w9edIRFAfaWlRNBnNnD8emOf6lpDzJxseZO2sh74gAubhxB1znWAkw-k_3gezR36LoRp7iP81kU1T0D2_azjaQMs85gps-5RSc46OKVQvOMjIeEZ8uNY6DBxKrDbHmgn19F3OzMBGdJ8UBjGlXVBo67i6ImH8"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
