"use client";

import { useEffect, useState } from "react";

export default function ContactHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative bg-primary-container py-20 md:py-24 overflow-hidden">
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #708ab5 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Decorative glows */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-secondary-container/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-primary/30 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop text-center relative z-10">
        <div
          className={`transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="w-10 h-0.5 bg-secondary-container" />
            <span className="font-label-md text-label-md text-secondary-container uppercase tracking-[0.2em]">
              Contact Us
            </span>
            <span className="w-10 h-0.5 bg-secondary-container" />
          </div>
          <h1 className="font-display-lg text-[2.5rem] md:text-display-lg text-white mb-6">
            Hubungi TEFA Connect
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary-container max-w-2xl mx-auto leading-relaxed">
            Kami siap membantu kebutuhan produk TEFA, training teknologi,
            konsultasi TEFA, dan solusi digital OSI.
          </p>
        </div>
      </div>
    </section>
  );
}
