import Image from "next/image";

interface Program {
  title: string;
  level: "Basic" | "Intermediate" | "Advanced";
  badgeClass: string;
  audience: string;
  duration: string;
  mode: "Online" | "Offline" | "Hybrid";
  modeIcon: string;
  description: string;
  price: string;
  image: string;
}

const PROGRAMS: Program[] = [
  {
    title: "Web Development Dasar",
    level: "Basic",
    badgeClass: "bg-secondary-fixed text-on-secondary-fixed",
    audience: "SMK / Mahasiswa",
    duration: "4 Minggu",
    mode: "Hybrid",
    modeIcon: "distance",
    description: "Mempelajari HTML5, CSS3, dan JavaScript modern untuk membangun website statis profesional.",
    price: "Rp 499.000",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCI31Yz-uJSFqERI_HdLs9Ph7hma3Xu0f_2560OCK5Vwlnrm0IUjAzeO_04_ekIxkQgF7MCrls2ukvCIzkyS_pTFBfgUR3YNmf7mknY_7QEI9jKlAGMMaHkF6opu1yNYHpEitQwsORS9BCJXSAnzYn--bRicfXN5w8DWWmPJcAFnGOzlPnnBtsEDPbTP4MPzESaN_cgDHwbF49m2Vr3yRFj6o8UqqousBg08pSO0-kjxXcKh_zPACcgxsUeokxV1IdMyc3BAfKxcq4",
  },
  {
    title: "Laravel untuk Sistem Informasi",
    level: "Intermediate",
    badgeClass: "bg-tertiary-fixed-dim text-on-tertiary-fixed",
    audience: "Mahasiswa / Umum",
    duration: "6 Minggu",
    mode: "Online",
    modeIcon: "online_prediction",
    description: "Membangun aplikasi enterprise berskala besar menggunakan Framework Laravel 10 dan MySQL.",
    price: "Rp 899.000",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCk3JQRdo-7ivrpCwpbj1JBg1uHJH4JO2OLvHSIJTj0M5AdQ8Snq3WkHYyqvftDXw0XlC-sRt7a5FhNiJCSshORxnTmls6H6WZJKsrz0R5RuR0GZNvjBsdtFg1luja1CSoR2nScIGf0NVLn7UNRFBjFdVwWQjzyzsde24_U7SJwC0Os17bvW8-KOthGkXZwovWqol3hgI-ssKNrb6wO10eVSIIN0f-IRO91OKy9EJ7qobZKNholS6ep0ysMiCZ3PCQiMr5mNwtKaxY",
  },
  {
    title: "Frontend React/Next.js",
    level: "Advanced",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
    audience: "Mahasiswa / Umum",
    duration: "8 Minggu",
    mode: "Offline",
    modeIcon: "corporate_fare",
    description: "Optimasi performance dan SEO website modern menggunakan React Hooks dan Next.js App Router.",
    price: "Rp 1.250.000",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBSzGongsBk2RtcVZ6hI5FumxALwGwMI25cP5KOIdh4f6S61M5OSUKPamNiswolONs6EaEQyK6vgh-LRLoCJXx9cw_W3gBH3GnuLa459yLZ8UCDUU3HYyRRGRR0lyRo7g9-Q0E1DocyOKD_T6mKraSKlYzmxpLzapMPva8-dfiwBi6lMmMXSy-fBvFWg3m6x68crANODCsSeI0DrEqzDV7fbmqOhoGUBx7ZqY7gqsCq6bBTXQYnQ_iUi7dLMYRfgrXppyGYFfZZC0w",
  },
  {
    title: "IoT ESP32 Dasar",
    level: "Basic",
    badgeClass: "bg-secondary-fixed text-on-secondary-fixed",
    audience: "SMK / Siswa",
    duration: "3 Hari",
    mode: "Offline",
    modeIcon: "corporate_fare",
    description: "Dasar pemrograman mikrokontroler dan integrasi sensor melalui protokol HTTP/MQTT.",
    price: "Rp 750.000",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAychYcO2vBxdnTerAh3F6gu5k8SP2bicxL2E9t15TZ1N6EgYCgy9wL_yUCTt-K6OyUvd4E5ZcQpqBRm3ER6omX2Lt_pAB6qP8AUtj12ko_mWAz9o64icp9t0CaW5XDPuMFqhEyvHTIqU_dkIxinEgmQEBNrcS5tcxtGqxG-gyAL6f0YBI1MRn7W0ymHCaT8pEcUbCzbW0yrDqYptgx8fv8LJH-iL_IaKr68e6_Ztepto2F7kG-_lVeq5Xuh0LugjhZslmtfXjDrAU",
  },
  {
    title: "AI untuk Guru",
    level: "Basic",
    badgeClass: "bg-secondary-fixed text-on-secondary-fixed",
    audience: "Guru SMK",
    duration: "2 Minggu",
    mode: "Hybrid",
    modeIcon: "distance",
    description: "Pemanfaatan AI Generative untuk meningkatkan efisiensi administrasi dan pengajaran di kelas.",
    price: "Rp 350.000",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBv-DEOu3S-zQON5rSMqatL7GQ_1vhTomyEDdz-8Gu0ceByaIHsTZHPhW9NDlkDIH08InPlC3_c2CDWi5BgQ7BoPiU3VVDhYcPfAcKLeNv9UVw3qGb9_yyg0zHYiie3khCIedYcTOsciv9URkd3Az2RRH5vqbkAFQ5IqVZnRntd6hsVfctVVwJtjtvbWLvIvFarD-HzsSqu1ZDLnH6PhqMBHgNCF-fvMqou_ZWibkAC3dR3EoqzmeuThb8BpGCi2ILTyTCwpyf8IfE",
  },
  {
    title: "Computer Vision YOLO",
    level: "Intermediate",
    badgeClass: "bg-tertiary-fixed-dim text-on-tertiary-fixed",
    audience: "Industri / Umum",
    duration: "5 Minggu",
    mode: "Online",
    modeIcon: "online_prediction",
    description: "Implementasi deteksi objek real-time menggunakan algoritma YOLO v8 untuk otomasi industri.",
    price: "Rp 1.500.000",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCs11zx7vDsTz8_vlkfk-hDfyR2vIPwWRviHLFxWxOBKUVoxdA62vC0TaV3mZ0eJcXcDFIxisCap_PH_0LhgIX6CbClwBuayKDcnDwAScrkpBHunPOOlIrRdTb9LXJJbhwvgQoPY3vAFRPqL8FyxleG9NMo1T7FF3GwmOwEbf1ytdjukPSswgIQw7ruzqkcJlB-gUndnrIIlwnoZtP5qTNN5mZP-WshsjWGGQ5Q8r32yB3CTZPpyGN3zpHWBPxv35XQED9uHnhYvFE",
  },
];

export default function PopularPrograms() {
  return (
    <section className="py-20 bg-surface-container-low">
      <div className="px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div>
            <h2 className="font-headline-lg text-3xl md:text-headline-lg text-primary font-bold mb-2">
              Program Training Terpopuler
            </h2>
            <p className="text-on-surface-variant font-body-md text-sm md:text-base">
              Pilihan terbaik untuk mengawali karir digital Anda.
            </p>
          </div>
          <button className="text-secondary font-label-md text-sm md:text-base flex items-center gap-2 hover:underline cursor-pointer group">
            Lihat Semua Kurikulum{" "}
            <span className="material-symbols-outlined group-hover:translate-x-1 duration-200 transition-transform">
              arrow_forward
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS.map((program, index) => (
            <div
              key={index}
              className="bg-surface-container-lowest rounded-2xl border border-outline-variant overflow-hidden hover:shadow-xl hover:-translate-y-1 duration-300 transition-all flex flex-col h-full"
            >
              {/* Card Image */}
              <div className="relative h-48 w-full bg-slate-100">
                <Image
                  src={program.image}
                  alt={program.title}
                  fill
                  className="object-cover"
                />
                <span className="absolute top-4 left-4 bg-primary text-on-primary text-xs px-3 py-1.5 rounded-full font-bold shadow-md">
                  {program.audience}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex justify-between items-start gap-4 mb-3">
                  <h3 className="font-headline-md text-lg font-bold text-primary leading-tight">
                    {program.title}
                  </h3>
                  <span
                    className={`text-xs px-2.5 py-1 rounded font-semibold ${program.badgeClass}`}
                  >
                    {program.level}
                  </span>
                </div>

                {/* Info row */}
                <div className="flex items-center gap-4 text-outline mb-4">
                  <span className="flex items-center gap-1 text-xs">
                    <span className="material-symbols-outlined text-sm">
                      schedule
                    </span>{" "}
                    {program.duration}
                  </span>
                  <span className="flex items-center gap-1 text-xs">
                    <span className="material-symbols-outlined text-sm">
                      {program.modeIcon}
                    </span>{" "}
                    {program.mode}
                  </span>
                </div>

                <p className="text-on-surface-variant text-sm leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>

                {/* Footer price & action */}
                <div className="flex items-center justify-between pt-4 border-t border-outline-variant mt-auto">
                  <div>
                    <p className="text-xs text-outline mb-0.5">Mulai dari</p>
                    <p className="font-headline-md text-lg font-bold text-primary">
                      {program.price}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button className="border border-outline px-4 py-2 rounded-lg text-xs font-bold text-primary hover:bg-surface-container-high active:scale-95 duration-200 transition-all cursor-pointer">
                      Detail
                    </button>
                    <button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-xs font-bold hover:bg-secondary active:scale-95 duration-200 transition-all cursor-pointer">
                      Daftar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* More programs button */}
          <div className="col-span-full text-center mt-10">
            <button className="bg-surface-container-highest text-primary font-bold font-headline-md px-10 py-4 rounded-xl hover:bg-outline-variant active:scale-95 duration-200 transition-all cursor-pointer">
              Muat Lebih Banyak Program
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
