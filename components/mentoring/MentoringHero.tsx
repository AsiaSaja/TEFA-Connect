"use client";

import Image from "next/image";

export default function MentoringHero() {
  const handleScrollToPrograms = () => {
    const element = document.getElementById("pendampingan-programs");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleScrollToCTA = () => {
    const element = document.getElementById("pendampingan-cta");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative bg-primary text-white py-24 md:py-32 overflow-hidden">
      {/* Background patterns */}
      <div 
        className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none" 
        style={{ 
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", 
          backgroundSize: "30px 30px" 
        }}
      ></div>
      {/* Blur overlay */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-secondary rounded-full opacity-20 blur-[100px] pointer-events-none animate-pulse" />

      <div className="relative z-10 max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop grid md:grid-cols-2 gap-16 items-center w-full">
        {/* Left Side: Content */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="font-display-lg text-4xl md:text-5xl lg:text-display-lg font-extrabold mb-6 leading-tight tracking-tight text-white">
            Pembinaan Berkelanjutan TEFA Bersama Industri
          </h1>
          <p className="font-body-lg text-base md:text-body-lg text-secondary-fixed mb-10 max-w-xl opacity-90 leading-relaxed mx-auto md:mx-0">
            Tingkatkan kualitas, kapasitas, dan kemandirian Teaching Factory SMK Anda melalui program pendampingan komprehensif, terstruktur, dan selaras dengan standar operasional industri global.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
            <button
              onClick={handleScrollToPrograms}
              className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-bold font-label-md hover:brightness-110 active:scale-95 duration-200 transition-all cursor-pointer shadow-lg shadow-secondary-container/20"
            >
              Pilih Program Pendampingan
            </button>
            <button
              onClick={handleScrollToCTA}
              className="border-2 border-white/80 hover:border-white text-white px-8 py-4 rounded-xl font-bold font-label-md hover:bg-white/10 active:scale-95 duration-200 transition-all cursor-pointer"
            >
              Konsultasi Program Industri
            </button>
          </div>
        </div>

        {/* Right Side: Showcase Container */}
        <div className="relative w-full max-w-xl mx-auto md:max-w-none">
          <div className="bg-white/5 backdrop-blur-md p-3 rounded-[2.5rem] border border-white/10 shadow-2xl relative">
            <div className="rounded-3xl overflow-hidden aspect-[4/3] relative bg-primary-container">
              <Image
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0sasnI1wKk-Cyzc3s_yWh1tUxcsjrq9jx8ljroI1X0j6lGhHUQC5ybqIj6KdOW96xwMnnVBCsMwmPIs3fuYFLRUQY6XPwnRmwtZL4uSYKs7PzySkQPZtw_s_F3LhcltsiaH2VgZOvohO7HN-eurxNsvrWUD0-b1GfEGKl_KJ7_klCh1OsKphexbmGLi5K9PHzsxXSgWYhYvxqNOw6HOu9P1765_Fl6q-4Xs8OXqNe_PsDQAwGgcabp2Jkfznu4qSsp6HA-nKgT6s"
                alt="Interactive Classroom Mentoring Session"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700 brightness-95"
                unoptimized
              />
            </div>
            
            {/* Floating Card for Desktop Viewports */}
            <div className="absolute -bottom-6 -left-6 bg-surface-container-lowest text-primary p-6 rounded-2xl shadow-2xl border border-outline-variant/30 hidden lg:block animate-bounce-subtle select-none max-w-[240px]">
              <div className="flex items-center gap-3 mb-2">
                <span className="material-symbols-outlined text-secondary text-3xl font-fill">
                  verified
                </span>
                <span className="font-bold font-headline-md text-sm text-primary">
                  100% Selaras Industri
                </span>
              </div>
              <p className="text-xs text-on-surface-variant leading-relaxed">
                Kurikulum, tools, dan metode disinkronisasikan langsung dengan mitra industri nasional & internasional.
              </p>
            </div>

            {/* Glowing Backdrop Circle */}
            <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-secondary rounded-full opacity-35 blur-2xl z-[-1]" />
          </div>
        </div>
      </div>
    </section>
  );
}
