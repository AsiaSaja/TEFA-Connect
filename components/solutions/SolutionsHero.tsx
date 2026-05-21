"use client";

import Image from "next/image";

export default function SolutionsHero() {
  const handleScrollToPackages = () => {
    const element = document.getElementById("solusi-packages");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToCTA = () => {
    const element = document.getElementById("solusi-cta");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative py-24 overflow-hidden bg-primary-container text-on-primary">
      {/* Decorative Radial Pattern */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", 
          backgroundSize: "30px 30px" 
        }}
      ></div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-12 flex flex-col lg:flex-row items-center gap-16 relative z-10">
        
        {/* Left Side: Content */}
        <div className="flex-1 text-center lg:text-left space-y-6">
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg leading-tight font-bold text-white">
            Solusi Digital OSI untuk Sekolah, UMKM, dan Industri
          </h1>
          <p className="font-body-lg text-body-md md:text-body-lg text-on-primary-container leading-relaxed opacity-95 max-w-2xl mx-auto lg:mx-0">
            Kami membantu organisasi melakukan transformasi digital melalui website, aplikasi, IoT, AI, sistem informasi, ERP, cybersecurity, dan dashboard analitik.
          </p>
          
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={handleScrollToCTA}
              className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-label-md text-body-md font-bold hover:brightness-110 active:scale-95 duration-200 transition-all shadow-lg shadow-secondary-container/20"
            >
              Konsultasi Gratis
            </button>
            <button
              onClick={handleScrollToPackages}
              className="border-2 border-on-primary-container text-white px-8 py-4 rounded-xl font-label-md text-body-md hover:bg-white/10 active:scale-95 duration-200 transition-all"
            >
              Lihat Paket Solusi
            </button>
          </div>
        </div>

        {/* Right Side: Image and Badge */}
        <div className="flex-1 w-full max-w-xl lg:max-w-none relative">
          <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white/10 relative aspect-[4/3] bg-surface-container">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDLtBhuv-QbBa7ANfzLXgNDG3LjwIooRQMANQtpnXzxc672TI2QOEXRQ1ioY0ezpDZbTqOA2T-rpXNkgyUGbxbwvWUdisG6xWfVsPbkc-ZJ_dOLEB6PDUss9jtWTqjgzkkT1mID6WJcQ3XAPxnJ6WAkUnTMnp4JzC_mhlcZD-t5Y06w4l0JXNB1Hda3lEKFeJCWEIkC6bSiwHKtzS46b50bWVPiLKJWQtMSuUoA12e16cuitnL14wC0CjK1RcBlINI9fK-Fxa_Yh0I"
              alt="Professional Corporate Tech Workspace"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover hover:scale-105 transition-transform duration-700"
              unoptimized
            />
          </div>
          
          {/* Static Overlapping Counter Badge */}
          <div className="absolute -bottom-6 -left-6 bg-secondary text-white p-6 rounded-2xl shadow-xl hidden md:block border border-white/10 select-none animate-bounce-subtle">
            <p className="font-headline-md text-3xl font-extrabold">150+</p>
            <p className="font-caption text-xs font-semibold uppercase tracking-wider text-secondary-fixed opacity-90">
              Proyek Selesai
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
