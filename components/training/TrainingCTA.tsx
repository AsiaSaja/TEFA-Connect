export default function TrainingCTA() {
  return (
    <section className="py-24 bg-surface-container-highest border-t border-outline-variant">
      <div className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto text-center">
        <div className="max-w-3xl mx-auto space-y-6">
          <h2 className="font-display-lg text-3xl md:text-4xl lg:text-display-lg text-primary font-extrabold leading-tight">
            Butuh training khusus untuk sekolah atau perusahaan?
          </h2>
          <p className="text-on-surface-variant font-body-lg text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Diskusikan kebutuhan kurikulum spesifik Anda dengan tim ahli kami untuk mendapatkan program yang paling efektif dan relevan.
          </p>
          <div className="flex flex-wrap justify-center gap-6 pt-6">
            <button className="bg-secondary text-on-secondary px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold font-headline-md hover:scale-105 active:scale-95 hover:shadow-xl transition-all duration-200 flex items-center gap-2.5 shadow-lg shadow-secondary/10 cursor-pointer">
              <span className="material-symbols-outlined">description</span> Request Silabus
            </button>
            <button className="bg-primary text-on-primary px-8 md:px-10 py-4 md:py-5 rounded-2xl font-bold font-headline-md hover:scale-105 active:scale-95 hover:shadow-xl transition-all duration-200 flex items-center gap-2.5 shadow-lg shadow-primary/10 cursor-pointer">
              <span className="material-symbols-outlined">forum</span> Konsultasi Program Training
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
