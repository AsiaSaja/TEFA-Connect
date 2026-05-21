import Image from "next/image";

const OUTPUTS = [
  "Dokumen roadmap strategis",
  "RAB alat & sistem digital",
  "SOP operasional industri",
  "Struktur organisasi TEFA",
  "Model bisnis berkelanjutan",
  "Katalog produk unggulan",
  "Rencana kerja sama industri",
  "Rekomendasi digitalisasi",
];

export default function ConsultationOutputs() {
  return (
    <section className="py-24 bg-surface-container-low/50">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left Column: Outputs List */}
          <div className="space-y-6">
            <h2 className="font-headline-lg text-3xl md:text-headline-lg font-bold text-primary leading-tight">
              Lengkap Dengan Output Dokumen &amp; Sistem
            </h2>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
              Setiap sesi konsultasi kami menghasilkan aset konkret yang dapat langsung diimplementasikan oleh SMK.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-4">
              {OUTPUTS.map((output, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-secondary-fixed rounded-full flex items-center justify-center shadow-sm">
                    <span
                      className="material-symbols-outlined text-secondary text-sm font-extrabold"
                      style={{ fontVariationSettings: "'FILL' 1" }}
                    >
                      check
                    </span>
                  </div>
                  <span className="font-label-md text-sm text-primary font-semibold">
                    {output}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Visual Dashboard Mockup & Floating Quote */}
          <div className="relative pt-6 lg:pt-0">
            {/* Dashboard Mockup Card */}
            <div className="bg-surface-container rounded-3xl p-4 rotate-2 shadow-xl border border-outline-variant/30 max-w-[550px] mx-auto lg:ml-auto">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-100 shadow-inner">
                <Image
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIcZ2Mz9JF534EaGVTlnqn9NXvJO_0mFxPnSwMOBHTQYrH6_F2kfN8bV3Zj4pl6YR_8Q_zjRYDqeacS59Nt8RgGY4Bnke94-4rAXnKSrXulagOvWqMcHss1QJXCglj3F9QgdGlFViTqbEALKuLlTtKDATrp3zm8UZYa9Ff3uJX-h44CdkOj2KWNv8TA-_dlXDO8GX3RZwLMLx0s4sumBpgAhQExij_HPhdbkly_zn3gPwXnJf80yQ9GgRiUVr6JAycSsg6IG51FsE"
                  alt="Digital dashboard for education"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Testimonial Badge (Overlapping) */}
            <div className="absolute -bottom-10 -left-4 md:-left-8 bg-secondary text-white p-6 md:p-8 rounded-2xl shadow-2xl max-w-xs -rotate-3 border border-secondary-container/20">
              <p className="font-headline-md text-sm md:text-base mb-2 italic font-semibold leading-relaxed">
                &ldquo;Dokumen yang dihasilkan sangat aplikatif dan membantu kami meraih akreditasi industri.&rdquo;
              </p>
              <p className="font-caption text-xs opacity-90 font-medium">
                - Kepala Sekolah SMK Mitra
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
