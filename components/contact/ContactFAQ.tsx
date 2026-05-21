"use client";

import { useEffect, useRef, useState } from "react";

const faqItems = [
  {
    question: "Apakah bisa training offline?",
    answer:
      "Ya, TEFA Connect menyediakan pilihan training baik secara online maupun offline di lokasi sekolah atau pusat training kami di kawasan edukasi modern.",
  },
  {
    question: "Apakah bisa konsultasi TEFA untuk SMK?",
    answer:
      "Tentu. Kami menyediakan layanan konsultasi TEFA yang dirancang khusus untuk membantu SMK membangun dan mengelola Teaching Factory sesuai standar industri.",
  },
  {
    question: "Apakah produk TEFA bisa dijual di platform ini?",
    answer:
      "Ya, SMK yang terdaftar dapat memasarkan produk TEFA melalui marketplace kami. Kami menyediakan pendampingan untuk digitalisasi produk, branding, dan strategi pemasaran.",
  },
  {
    question: "Apakah OSI bisa membuat sistem custom?",
    answer:
      "Bisa. PT Oemah Solution Indonesia (OSI) menerima pengembangan sistem custom sesuai kebutuhan sekolah, lembaga, atau industri mitra. Silakan hubungi kami untuk konsultasi awal.",
  },
];

export default function ContactFAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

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

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      ref={sectionRef}
      className="bg-surface-container-low py-20 md:py-24"
    >
      <div className="max-w-4xl mx-auto px-margin-mobile md:px-margin-desktop">
        <div
          className={`text-center mb-14 transition-all duration-600 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
          }`}
        >
          <h2 className="font-headline-lg text-headline-lg text-primary mb-3">
            Pertanyaan Umum
          </h2>
          <p className="text-body-md text-on-surface-variant">
            Mungkin pertanyaan Anda sudah terjawab di bawah ini.
          </p>
        </div>

        <div className="space-y-3">
          {faqItems.map((faq, i) => (
            <div
              key={i}
              className={`bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-6"
              } ${
                openIndex === i
                  ? "shadow-md border-secondary/30"
                  : "hover:shadow-sm"
              }`}
              style={{ transitionDelay: `${(i + 1) * 80}ms` }}
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left group cursor-pointer"
                onClick={() => toggleFaq(i)}
                aria-expanded={openIndex === i}
              >
                <span
                  className={`font-headline-md text-[1rem] md:text-headline-md transition-colors pr-4 ${
                    openIndex === i
                      ? "text-secondary"
                      : "text-on-surface group-hover:text-secondary"
                  }`}
                >
                  {faq.question}
                </span>
                <span
                  className={`material-symbols-outlined text-outline flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? "rotate-180 text-secondary" : ""
                  }`}
                >
                  expand_more
                </span>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIndex === i
                    ? "max-h-48 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="px-6 pb-5 text-body-md text-on-surface-variant leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
