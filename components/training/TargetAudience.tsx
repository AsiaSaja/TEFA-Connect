interface Target {
  title: string;
  icon: string;
}

const TARGETS: Target[] = [
  { title: "Siswa SMK", icon: "school" },
  { title: "Guru Produktif", icon: "co_present" },
  { title: "Mahasiswa", icon: "school" },
  { title: "Pelaku UMKM", icon: "storefront" },
  { title: "Industri", icon: "factory" },
  { title: "Pemerintah", icon: "account_balance" },
];

export default function TargetAudience() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
      <h2 className="font-headline-lg text-3xl md:text-headline-lg text-primary text-center font-bold mb-16">
        Target Peserta Training
      </h2>
      <div className="flex flex-wrap justify-center gap-10">
        {TARGETS.map((target, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-4 hover:scale-105 duration-200 transition-transform group"
          >
            <div className="w-32 h-32 rounded-full bg-surface-container-high border-4 border-secondary flex items-center justify-center shadow-md group-hover:shadow-lg group-hover:border-primary duration-200 transition-all">
              <span className="material-symbols-outlined text-5xl text-primary group-hover:scale-110 duration-200 transition-transform">
                {target.icon}
              </span>
            </div>
            <span className="font-headline-md text-base md:text-lg text-primary font-bold text-center">
              {target.title}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
