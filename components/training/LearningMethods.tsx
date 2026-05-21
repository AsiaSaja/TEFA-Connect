export default function LearningMethods() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
      <h2 className="font-headline-lg text-3xl md:text-headline-lg text-primary text-center font-bold mb-16">
        Metode Belajar Fleksibel
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch pt-4">
        {/* Card 1: Online Class */}
        <div className="p-10 bg-surface-container rounded-3xl border border-outline-variant flex flex-col items-center text-center hover:shadow-lg duration-300 transition-shadow">
          <span className="material-symbols-outlined text-6xl text-secondary mb-6">
            video_chat
          </span>
          <h3 className="font-headline-md text-xl font-bold text-primary mb-4">
            Online Class
          </h3>
          <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">
            Belajar dari mana saja melalui sesi live webinar dan akses rekaman selamanya. Cocok untuk jadwal fleksibel.
          </p>
          <ul className="text-label-md space-y-3 mb-8 text-left w-full max-w-[200px] mx-auto">
            <li className="flex items-center gap-2.5 text-sm text-primary">
              <span className="material-symbols-outlined text-green-600 text-lg">
                check_circle
              </span>{" "}
              Live Q&A Session
            </li>
            <li className="flex items-center gap-2.5 text-sm text-primary">
              <span className="material-symbols-outlined text-green-600 text-lg">
                check_circle
              </span>{" "}
              Akses LMS 24/7
            </li>
          </ul>
        </div>

        {/* Card 2: Offline Workshop (Highlighted) */}
        <div className="p-10 bg-primary text-white rounded-3xl border border-outline-variant flex flex-col items-center text-center shadow-xl md:scale-105 z-10 hover:shadow-2xl duration-300 transition-shadow">
          <span className="material-symbols-outlined text-6xl text-secondary-container mb-6">
            groups
          </span>
          <h3 className="font-headline-md text-xl font-bold mb-4">
            Offline Workshop
          </h3>
          <p className="text-white/80 text-sm mb-6 leading-relaxed">
            Tatap muka langsung dengan mentor di lab industri TEFA Connect. Fokus pada praktik hardware dan alat nyata.
          </p>
          <ul className="text-label-md space-y-3 mb-8 text-left w-full max-w-[200px] mx-auto">
            <li className="flex items-center gap-2.5 text-sm text-secondary-fixed">
              <span className="material-symbols-outlined text-lg">
                check_circle
              </span>{" "}
              Intensive 1-on-1 Help
            </li>
            <li className="flex items-center gap-2.5 text-sm text-secondary-fixed">
              <span className="material-symbols-outlined text-lg">
                check_circle
              </span>{" "}
              Networking Lunch
            </li>
          </ul>
        </div>

        {/* Card 3: In-House Training */}
        <div className="p-10 bg-surface-container rounded-3xl border border-outline-variant flex flex-col items-center text-center hover:shadow-lg duration-300 transition-shadow">
          <span className="material-symbols-outlined text-6xl text-secondary mb-6">
            business
          </span>
          <h3 className="font-headline-md text-xl font-bold text-primary mb-4">
            In-House Training
          </h3>
          <p className="text-on-surface-variant text-sm mb-6 leading-relaxed">
            Pelatihan eksklusif di lokasi sekolah atau perusahaan Anda dengan kurikulum yang dicustom sesuai kebutuhan.
          </p>
          <ul className="text-label-md space-y-3 mb-8 text-left w-full max-w-[200px] mx-auto">
            <li className="flex items-center gap-2.5 text-sm text-primary">
              <span className="material-symbols-outlined text-green-600 text-lg">
                check_circle
              </span>{" "}
              Custom Syllabus
            </li>
            <li className="flex items-center gap-2.5 text-sm text-primary">
              <span className="material-symbols-outlined text-green-600 text-lg">
                check_circle
              </span>{" "}
              Group Pricing
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
