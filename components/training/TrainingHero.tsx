import Image from "next/image";

export default function TrainingHero() {
  return (
    <section className="relative min-h-[600px] flex items-center overflow-hidden py-12">
      {/* Background Image Overlay */}
      <div className="absolute inset-0 z-0 bg-primary">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA0sasnI1wKk-Cyzc3s_yWh1tUxcsjrq9jx8ljroI1X0j6lGhHUQC5ybqIj6KdOW96xwMnnVBCsMwmPIs3fuYFLRUQY6XPwnRmwtZL4uSYKs7PzySkQPZtw_s_F3LhcltsiaH2VgZOvohO7HN-eurxNsvrWUD0-b1GfEGKl_KJ7_klCh1OsKphexbmGLi5K9PHzsxXSgWYhYvxqNOw6HOu9P1765_Fl6q-4Xs8OXqNe_PsDQAwGgcabp2Jkfznu4qSsp6HA-nKgT6s"
          alt="A high-tech modern classroom setting where diverse students and professionals are engaged in a collaborative coding workshop"
          fill
          priority
          className="object-cover brightness-[0.25]"
        />
        {/* Soft radial overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
      </div>

      <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto text-white w-full">
        <div className="max-w-3xl space-y-6">
          <h1 className="font-display-lg text-4xl md:text-5xl lg:text-display-lg leading-tight font-extrabold tracking-tight">
            Training Teknologi untuk SMK, Guru, Siswa, dan Industri
          </h1>
          <p className="font-body-lg text-lg md:text-body-lg text-secondary-fixed opacity-95 max-w-2xl leading-relaxed">
            Tingkatkan kompetensi melalui pelatihan Web Development, IoT, Mobile Development, AI, Cybersecurity, Data Analytics, dan Digital Marketing berbasis project nyata.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-bold font-label-md hover:scale-105 active:scale-95 duration-200 transition-transform flex items-center gap-2 shadow-lg shadow-secondary-container/20 cursor-pointer">
              Lihat Jadwal Training 
              <span className="material-symbols-outlined text-xl">calendar_today</span>
            </button>
            <button className="border-2 border-white/80 hover:border-white text-white px-8 py-4 rounded-xl font-bold font-label-md hover:bg-white/10 active:scale-95 duration-200 transition-all cursor-pointer">
              Ajukan In-House Training
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
