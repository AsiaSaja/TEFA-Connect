interface Category {
  title: string;
  icon: string;
  isSpecial?: boolean;
}

const CATEGORIES: Category[] = [
  { title: "Web Development", icon: "code" },
  { title: "Mobile Development", icon: "smartphone" },
  { title: "IoT Solutions", icon: "memory" },
  { title: "AI & CV", icon: "psychology" },
  { title: "Cybersecurity", icon: "shield_lock" },
  { title: "Data Analytics", icon: "analytics" },
  { title: "Digital Marketing", icon: "ads_click" },
  { title: "UI/UX Design", icon: "design_services" },
  { title: "Odoo/ERP", icon: "apartment" },
  { title: "Lihat Semua", icon: "more_horiz", isSpecial: true },
];

export default function TrainingCategories() {
  return (
    <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-[1280px] mx-auto">
      <h2 className="font-headline-lg text-3xl md:text-headline-lg text-center mb-16 text-primary font-bold">
        Kategori Pelatihan Unggulan
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {CATEGORIES.map((category, index) => {
          if (category.isSpecial) {
            return (
              <button
                key={index}
                className="flex flex-col items-center justify-center p-8 bg-primary text-white rounded-2xl hover:shadow-xl hover:scale-105 active:scale-95 duration-200 transition-all cursor-pointer group"
              >
                <span className="material-symbols-outlined text-5xl mb-4 group-hover:scale-110 duration-200 transition-transform">
                  {category.icon}
                </span>
                <p className="font-label-md text-center text-sm font-semibold">
                  {category.title}
                </p>
              </button>
            );
          }

          return (
            <div
              key={index}
              className="flex flex-col items-center justify-center p-8 bg-surface-container-lowest border border-outline-variant rounded-2xl hover:shadow-lg hover:scale-105 duration-200 transition-all group"
            >
              <span className="material-symbols-outlined text-5xl text-secondary mb-4 group-hover:scale-110 duration-200 transition-transform">
                {category.icon}
              </span>
              <p className="font-label-md text-center text-sm font-semibold text-primary">
                {category.title}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
