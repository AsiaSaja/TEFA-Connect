export default function TrainingDeliverables() {
  return (
    <section className="py-24 bg-primary overflow-hidden text-white">
      <div className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-3xl md:text-headline-lg text-on-primary font-bold">
            Apa yang Anda Dapatkan?
          </h2>
          <p className="text-secondary-fixed-dim font-body-md opacity-85 mt-2 text-sm md:text-base">
            Output nyata yang menunjang karir profesional Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Deliverable 1: Certificate (md:col-span-2) */}
          <div className="md:col-span-2 glass-card p-8 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center gap-6 hover:shadow-xl duration-300 transition-shadow">
            <div className="bg-secondary p-4 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
              <span className="material-symbols-outlined text-white text-4xl">
                workspace_premium
              </span>
            </div>
            <div>
              <h4 className="font-headline-md text-lg md:text-xl font-bold text-primary mb-2">
                Sertifikat Resmi Berbasis Kompetensi
              </h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Diakui oleh jaringan industri mitra OSI dan TEFA Connect di seluruh Indonesia.
              </p>
            </div>
          </div>

          {/* Deliverable 2: Modul Pelatihan (col-span-1) */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-center items-center text-center hover:shadow-xl duration-300 transition-shadow">
            <span className="material-symbols-outlined text-secondary text-5xl mb-4">
              inventory_2
            </span>
            <h4 className="font-headline-md text-lg font-bold text-primary">
              Modul Pelatihan Lengkap
            </h4>
          </div>

          {/* Deliverable 3: Project Portfolio (col-span-1) */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-center items-center text-center hover:shadow-xl duration-300 transition-shadow">
            <span className="material-symbols-outlined text-secondary text-5xl mb-4">
              folder_special
            </span>
            <h4 className="font-headline-md text-lg font-bold text-primary">
              Project Portfolio
            </h4>
          </div>

          {/* Deliverable 4: Pendampingan Pasca-Training (md:col-span-2) */}
          <div className="md:col-span-2 glass-card p-8 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center gap-6 hover:shadow-xl duration-300 transition-shadow">
            <div className="bg-secondary p-4 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
              <span className="material-symbols-outlined text-white text-4xl">
                support_agent
              </span>
            </div>
            <div>
              <h4 className="font-headline-md text-lg md:text-xl font-bold text-primary mb-2">
                Pendampingan Pasca-Training
              </h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Dukungan teknis dan konsultasi karir melalui grup alumni eksklusif.
              </p>
            </div>
          </div>

          {/* Deliverable 5: Source Code Template (col-span-1) */}
          <div className="glass-card p-8 rounded-3xl flex flex-col justify-center items-center text-center hover:shadow-xl duration-300 transition-shadow">
            <span className="material-symbols-outlined text-secondary text-5xl mb-4">
              terminal
            </span>
            <h4 className="font-headline-md text-lg font-bold text-primary">
              Source Code / Template
            </h4>
          </div>

          {/* Deliverable 6: Grup Diskusi Aktif (md:col-span-2) */}
          <div className="md:col-span-2 glass-card p-8 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center gap-6 hover:shadow-xl duration-300 transition-shadow">
            <div className="bg-secondary p-4 rounded-2xl flex items-center justify-center shrink-0 shadow-md">
              <span className="material-symbols-outlined text-white text-4xl">
                forum
              </span>
            </div>
            <div>
              <h4 className="font-headline-md text-lg md:text-xl font-bold text-primary mb-2">
                Grup Diskusi Aktif
              </h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">
                Akses ke komunitas profesional untuk sharing info lowongan kerja dan update teknologi.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
