"use client";

import { useEffect, useState } from "react";
import Image from "next/image"

export default function AboutHero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative w-full h-130 md:h-150 flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          alt="Industrial Tech Background"
          fill
          sizes="100vw"
          className="w-full h-full object-cover brightness-[0.3]"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAee9HmmqdCPPJf8uX4UesD5QAapu3db6QktmDk3lp4wdGbM3WiwnjDak1SiB6arvUJpwsznR-puTlWq8MrMiy4Vcv0YPfNVGObo7gYaHk4oEg5m7NSndGW1069hMtA5oGVspgumMQibUeMKPeFHACj7KaUET3Bb1y0Kr2frxtk4RodQuN2Mj2Xbd6ArEEz7fZqEHVUl6iyXaLkWRRKmgK9q3bW33eJU2uidEWyJk95qygudLunAV2VrnZGbsU7Dx83mKiJUaePdlA"
        />
        {/* Gradient overlay for depth */}
        <div className="absolute inset-0 bg-linear-to-r from-[#000a1e]/80 via-[#000a1e]/50 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-[#000a1e]/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-margin-mobile md:px-margin-desktop w-full">
        <div
          className={`max-w-2xl transition-all duration-1000 ${
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-8"
          }`}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="w-12 h-0.5 bg-secondary-container" />
            <span className="font-label-md text-label-md text-secondary-container uppercase tracking-[0.2em]">
              About Us
            </span>
          </div>
          <h1 className="font-display-lg text-[2.5rem] md:text-display-lg text-white mb-6 leading-tight">
            Tentang TEFA Connect by OSI
          </h1>
          <p className="font-body-lg text-body-lg text-primary-fixed-dim/90 max-w-xl leading-relaxed">
            Kami membangun ekosistem digital yang menghubungkan Teaching Factory
            SMK dengan pasar, teknologi, dan industri.
          </p>
        </div>
      </div>
    </section>
  );
}
