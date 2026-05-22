"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image"

const quickActions = [
  {
    icon: "chat",
    iconColor: "text-green-600",
    label: "Chat WhatsApp",
    href: "#",
  },
  {
    icon: "description",
    iconColor: "text-secondary",
    label: "Request Proposal",
    href: "#",
  },
  {
    icon: "calendar_today",
    iconColor: "text-secondary",
    label: "Jadwalkan Meeting",
    href: "#",
  },
  {
    icon: "school",
    iconColor: "text-secondary",
    label: "Daftarkan Sekolah",
    href: "/login?tab=register",
  },
];

const needOptions = [
  "Belanja Produk",
  "Training",
  "Konsultasi TEFA",
  "Pendampingan Industri",
  "Solusi OSI",
  "Kerja Sama",
];

export default function ContactFormSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-24 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16"
    >
      {/* Contact Form */}
      <div
        className={`lg:col-span-7 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
        }`}
      >
        <div className="bg-surface-container-lowest p-8 md:p-10 rounded-2xl border border-outline-variant shadow-sm">
          <h2 className="font-headline-lg text-headline-lg text-primary mb-2">
            Kirim Pesan
          </h2>
          <p className="text-body-md text-on-surface-variant mb-8">
            Sampaikan pesan atau pertanyaan Anda, tim kami akan merespons dalam
            waktu 24 jam.
          </p>

          {formSubmitted ? (
            <div className="flex flex-col items-center justify-center py-16 text-center animate-fadeIn">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-green-600 text-4xl">
                  check_circle
                </span>
              </div>
              <h3 className="font-headline-md text-headline-md text-primary mb-2">
                Pesan Terkirim!
              </h3>
              <p className="text-body-md text-on-surface-variant max-w-sm">
                Terima kasih! Tim kami akan segera menghubungi Anda dalam 24 jam
                kerja.
              </p>
            </div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-label-md text-label-md mb-2 text-on-surface">
                    Nama Lengkap
                  </label>
                  <input
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
                    placeholder="John Doe"
                    type="text"
                    required
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md mb-2 text-on-surface">
                    Email
                  </label>
                  <input
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
                    placeholder="john@example.com"
                    type="email"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block font-label-md text-label-md mb-2 text-on-surface">
                    Nomor WhatsApp
                  </label>
                  <input
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
                    placeholder="+62 8xx xxxx xxxx"
                    type="tel"
                  />
                </div>
                <div>
                  <label className="block font-label-md text-label-md mb-2 text-on-surface">
                    Instansi/Sekolah/Perusahaan
                  </label>
                  <input
                    className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
                    placeholder="Nama Lembaga Anda"
                    type="text"
                  />
                </div>
              </div>

              <div>
                <label className="block font-label-md text-label-md mb-2 text-on-surface">
                  Jenis Kebutuhan
                </label>
                <select className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all appearance-none cursor-pointer">
                  {needOptions.map((opt) => (
                    <option key={opt}>{opt}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-label-md text-label-md mb-2 text-on-surface">
                  Pesan
                </label>
                <textarea
                  className="w-full bg-surface border border-outline-variant rounded-lg px-4 py-3 text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all resize-none"
                  placeholder="Tuliskan pesan Anda di sini..."
                  rows={4}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-primary py-4 rounded-xl text-on-primary font-label-md text-body-md hover:bg-primary-container transition-all active:scale-[0.98] shadow-sm hover:shadow-md"
              >
                Kirim Pesan
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Quick Actions + Map */}
      <div
        className={`lg:col-span-5 flex flex-col gap-6 transition-all duration-700 delay-200 ${
          isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
        }`}
      >
        {/* Quick Actions Panel */}
        <div className="bg-secondary-container/8 p-8 md:p-10 rounded-2xl border border-secondary/15">
          <h2 className="font-headline-md text-headline-md text-secondary mb-2">
            Aksi Cepat
          </h2>
          <p className="text-body-md text-on-surface-variant mb-6">
            Pilih jalur komunikasi instan sesuai kebutuhan Anda.
          </p>
          <div className="flex flex-col gap-3">
            {quickActions.map((action, i) => (
              <Link
                key={i}
                href={action.href}
                className="w-full flex items-center justify-between bg-white border border-outline-variant p-4 rounded-xl hover:border-secondary hover:bg-surface transition-all duration-200 group"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`material-symbols-outlined ${action.iconColor}`}
                  >
                    {action.icon}
                  </span>
                  <span className="font-label-md text-label-md text-on-surface">
                    {action.label}
                  </span>
                </div>
                <span className="material-symbols-outlined text-outline group-hover:text-secondary group-hover:translate-x-0.5 transition-all">
                  chevron_right
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Map Card */}
        <div className="relative h-65 md:h-70 rounded-2xl overflow-hidden border border-outline-variant group">
          <Image
            alt="Lokasi Kantor"
            className="w-full h-full object-cover grayscale opacity-80 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCqEj1rWqU0cmx6gEBksUsyWmyZVhU15_HkOU2oFJJfI4i_aUiqhmpT3ImxFbsWk-bJDhcQL4Z388G3V2WPLzsRgwKYLolP-2WDqIVA3fpiPWC3z1EF7PzAQT2Tuhhy4CheAQBiSMzS5WMHcgsxC3bRkKPnYefCEf-uX4ecHVHyeUqNxTTGpkL1PyBonI-vMvXgtzRf-pz4k-xYEs9_hUiKPb0Oo5b4T-2NdA3EpWQVfWOQZHtLkU1oWSnd3RyX7x-bjQ1tBbwMBxE"
          />
          <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-colors duration-500 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
            <div className="bg-white p-3 rounded-full shadow-lg mb-3 group-hover:scale-110 transition-transform duration-300">
              <span
                className="material-symbols-outlined text-primary text-3xl"
                style={{
                  fontVariationSettings: "'FILL' 1",
                }}
              >
                pin_drop
              </span>
            </div>
            <h4 className="text-white font-headline-md text-headline-md drop-shadow-md">
              Office HQ
            </h4>
            <p className="text-white/90 font-caption text-caption drop-shadow">
              Klik untuk navigasi Google Maps
            </p>
          </div>
          <a
            aria-label="Buka Peta"
            className="absolute inset-0"
            href="https://maps.google.com"
            target="_blank"
            rel="noopener noreferrer"
          />
        </div>
      </div>
    </section>
  );
}
