import Image from "next/image";

export default function ConsultationHero() {
  return (
    <section className="relative bg-primary-container text-white py-24 md:py-32 overflow-hidden">
      {/* Background Image Layer */}
      <div className="absolute inset-0 opacity-20 z-0">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuB_hgYrwrbY2gGLTn_LZxftdtGcj05jwPO2NGvjf7SaByXR7Jc4pWtxkAvOEiBb4UiBEKAEs1NxYeWZFcndCAl62UBqLo0-JrtBtFuvSnGe77CcHHLF6KOQ7fR1rXD5ugjTBZwr8mikCBp1wHXtcmXM15kg_vf3TqXYG6By5hzrh3Hf-w9JFzoGdhi9G5pj_1spJoBnQmtrsrSfVYFmn5XOXxOSWhvwTmlGbNjYB60LnK9A-iac-Mx9nQNH4dfykdnEGyWWAejb8bE"
          alt="Modern vocational workshop"
          fill
          priority
          className="object-cover"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop grid md:grid-cols-2 gap-12 items-center w-full">
        <div className="space-y-6">
          <h1 className="font-display-lg text-4xl md:text-5xl lg:text-display-lg font-extrabold mb-6 leading-tight tracking-tight">
            Konsultasi Pembangunan TEFA Berbasis Industri
          </h1>
          <p className="font-body-lg text-base md:text-body-lg text-on-primary-container mb-10 max-w-xl opacity-90 leading-relaxed">
            Kami membantu SMK membangun Teaching Factory yang produktif, terukur, terdigitalisasi, dan terhubung dengan kebutuhan industri.
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-secondary-container text-on-secondary-container px-8 py-4 rounded-xl font-bold font-label-md hover:brightness-110 active:scale-95 duration-200 transition-all cursor-pointer shadow-lg shadow-secondary-container/20">
              Ajukan Konsultasi TEFA
            </button>
            <button className="border-2 border-on-primary-container text-white px-8 py-4 rounded-xl font-bold font-label-md hover:bg-white/10 active:scale-95 duration-200 transition-all cursor-pointer">
              Lihat Paket Layanan
            </button>
          </div>
        </div>

        {/* Side Card info (desktop only) */}
        <div className="hidden md:block">
          <div className="bg-white/5 backdrop-blur-md p-2 rounded-3xl border border-white/10 shadow-2xl">
            <div className="bg-surface-container-lowest rounded-2xl p-8 text-primary">
              <div className="flex items-center gap-4 mb-6">
                <span className="material-symbols-outlined text-4xl text-secondary">
                  verified
                </span>
                <div className="font-bold font-headline-md text-xl lg:text-headline-md">
                  Sertifikasi Industri
                </div>
              </div>
              <p className="font-body-md text-sm lg:text-body-md text-on-surface-variant mb-6 leading-relaxed">
                Metodologi kami diselaraskan dengan standar PT. OSI untuk memastikan output SMK kompetitif di pasar global.
              </p>
              <div className="flex justify-between items-center text-secondary font-bold text-sm lg:text-base border-t border-outline-variant/30 pt-4">
                <span>150+ SMK Terbantu</span>
                <span>98% Kepuasan Mitra</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
