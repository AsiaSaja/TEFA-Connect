interface Step {
  num: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    num: "01",
    title: "Assessment",
    description: "Audit awal kesiapan infrastruktur dan SDM SMK secara mendalam.",
  },
  {
    num: "02",
    title: "Perancangan",
    description: "Desain model TEFA dan produk unggulan yang relevan dengan pasar.",
  },
  {
    num: "03",
    title: "Roadmap & SOP",
    description: "Penyusunan panduan strategis dan operasional jangka panjang.",
  },
  {
    num: "04",
    title: "Implementasi",
    description: "Eksekusi pilot project produksi berstandar industri nyata.",
  },
  {
    num: "05",
    title: "Evaluasi",
    description: "Analisis hasil pilot project dan perluasan jangkauan pasar.",
  },
];

export default function ConsultationMethodology() {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden relative">
      {/* Visual Skew Background Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-secondary-container/5 -skew-x-12 transform translate-x-1/2 z-0" />

      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop relative z-10 w-full">
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold">
            Metodologi Pendampingan
          </h2>
          <p className="font-body-md text-sm md:text-base opacity-80 max-w-2xl mx-auto leading-relaxed">
            Kami menggunakan pendekatan sistematis untuk memastikan setiap tahapan berjalan efektif dan berdampak nyata.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative mt-10">
          {/* Progress Connecting Line (Hidden on mobile) */}
          <div className="hidden md:block absolute top-8 left-0 w-full h-0.5 bg-white/20 -z-10" />

          {STEPS.map((step, index) => (
            <div
              key={index}
              className="flex flex-col items-center text-center hover:scale-105 duration-200 transition-transform group"
            >
              {/* Rounded Index Badge */}
              <div className="w-16 h-16 bg-secondary text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 border-4 border-primary ring-4 ring-white/10 shadow-xl group-hover:bg-secondary-container group-hover:text-on-secondary-container duration-200 transition-all shrink-0">
                {step.num}
              </div>

              {/* Title & Desc */}
              <h4 className="font-headline-md text-base md:text-lg font-bold mb-2">
                {step.title}
              </h4>
              <p className="font-caption text-xs opacity-80 leading-relaxed max-w-[200px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
