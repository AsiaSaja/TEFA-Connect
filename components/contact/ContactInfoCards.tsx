"use client";

import { useEffect, useRef, useState } from "react";

const contactCards = [
  {
    icon: "chat",
    title: "WhatsApp",
    value: "+62 812-3456-7890",
    color: "text-green-600",
  },
  {
    icon: "mail",
    title: "Email",
    value: "info@tefaconnect.id",
    color: "text-secondary",
  },
  {
    icon: "location_on",
    title: "Alamat Kantor",
    value: "Jl. Industri No. 123, Kawasan Edukasi Modern",
    color: "text-secondary",
  },
  {
    icon: "schedule",
    title: "Jam Operasional",
    value: "Senin - Jumat, 08:00 - 17:00",
    color: "text-secondary",
  },
];

const socialLinks = [
  { icon: "share", label: "Follow Instagram", href: "#" },
  { icon: "work", label: "LinkedIn Professional", href: "#" },
];

export default function ContactInfoCards() {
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
    <section
      ref={sectionRef}
      className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop -mt-14 md:-mt-16 relative z-20"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-gutter">
        {contactCards.map((card, i) => (
          <div
            key={i}
            className={`bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-all duration-500 group ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-6"
            }`}
            style={{ transitionDelay: `${i * 100}ms` }}
          >
            <div className="w-12 h-12 bg-secondary-container/15 rounded-lg flex items-center justify-center mb-5 group-hover:bg-secondary-container/30 transition-colors duration-300">
              <span
                className={`material-symbols-outlined ${card.color}`}
              >
                {card.icon}
              </span>
            </div>
            <h3 className="font-headline-md text-headline-md mb-2">
              {card.title}
            </h3>
            <p className="text-body-md text-on-surface-variant leading-relaxed">
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Social Links */}
      <div
        className={`flex flex-wrap justify-center mt-8 gap-6 transition-all duration-600 delay-500 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        {socialLinks.map((link, i) => (
          <a
            key={i}
            className="flex items-center gap-2 text-secondary font-label-md text-label-md hover:underline transition-all hover:gap-3"
            href={link.href}
          >
            <span className="material-symbols-outlined text-[20px]">
              {link.icon}
            </span>
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}
