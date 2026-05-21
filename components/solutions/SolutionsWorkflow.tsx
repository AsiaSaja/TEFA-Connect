"use client";

interface WorkflowStep {
  number: number;
  title: string;
  description: string;
}

const STEPS: WorkflowStep[] = [
  {
    number: 1,
    title: "Konsultasi",
    description: "Diskusi mendalam mengenai tantangan dan kebutuhan digital Anda."
  },
  {
    number: 2,
    title: "Proposal",
    description: "Penyusunan solusi teknis dan penawaran biaya yang transparan."
  },
  {
    number: 3,
    title: "Implementasi",
    description: "Proses development sistem oleh tim ahli dengan standar industri."
  },
  {
    number: 4,
    title: "Training",
    description: "Pelatihan intensif bagi tim Anda untuk mengoperasikan sistem."
  },
  {
    number: 5,
    title: "Support",
    description: "Pemeliharaan sistem dan dukungan teknis berkelanjutan."
  }
];

export default function SolutionsWorkflow() {
  return (
    <section className="py-24 bg-primary text-white relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-12 relative z-10">
        
        {/* Section Header */}
        <h2 className="font-display-lg text-headline-lg text-center mb-24 font-bold">
          Alur Kolaborasi Digital
        </h2>

        {/* Steps Container */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 relative">
          
          {/* Horizontal Connection Line (Desktop only) */}
          <div className="hidden md:block absolute top-8 left-12 right-12 h-1 bg-white/10 -z-0"></div>

          {STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col items-center text-center relative z-10 group"
            >
              {/* Number Badge */}
              <div className="w-16 h-16 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-xl mb-6 shadow-xl border-4 border-primary group-hover:scale-110 group-hover:bg-[#22C55E] group-hover:text-white transition-all duration-300 select-none">
                {step.number}
              </div>

              {/* Text */}
              <h4 className="font-headline-md text-headline-md font-bold mb-2 group-hover:text-secondary-fixed transition-colors">
                {step.title}
              </h4>
              <p className="font-caption text-caption opacity-75 px-4 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
