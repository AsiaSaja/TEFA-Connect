"use client";

interface CategoryItem {
  name: string;
  icon: string;
}

const CATEGORIES: CategoryItem[] = [
  { name: "Kuliner", icon: "restaurant" },
  { name: "Fashion", icon: "styler" },
  { name: "Percetakan", icon: "print" },
  { name: "Multimedia", icon: "movie_filter" },
  { name: "Otomotif", icon: "directions_car" },
  { name: "Pertanian", icon: "agriculture" },
  { name: "Elektronik", icon: "memory" },
  { name: "IoT & Robotik", icon: "smart_toy" },
  { name: "Produk Digital", icon: "terminal" },
  { name: "Jasa Produksi", icon: "settings_suggest" }
];

interface MarketplaceCategoriesProps {
  onSelectCategory?: (category: string) => void;
}

export default function MarketplaceCategories({ onSelectCategory }: MarketplaceCategoriesProps) {
  return (
    <section className="py-24 px-4 md:px-margin-desktop bg-surface-bright">
      <div className="flex flex-col items-center mb-16 text-center">
        <h2 className="font-display-lg text-headline-lg mb-stack-md font-bold text-primary">
          Kategori Produk TEFA
        </h2>
        <div className="h-1.5 w-24 bg-secondary rounded-full"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6">
        {CATEGORIES.map((cat) => (
          <div
            key={cat.name}
            onClick={() => onSelectCategory?.(cat.name)}
            className="bg-white p-6 rounded-2xl border border-outline-variant flex flex-col items-center justify-center gap-4 hover:shadow-lg hover:-translate-y-1 hover:border-secondary transition-all cursor-pointer group select-none"
          >
            <div className="w-16 h-16 rounded-xl bg-surface-container-low flex items-center justify-center text-primary group-hover:bg-secondary group-hover:text-white transition-colors duration-300 shadow-sm">
              <span className="material-symbols-outlined text-3xl">
                {cat.icon}
              </span>
            </div>
            <span className="font-headline-md text-body-md md:text-headline-md font-semibold text-on-surface text-center group-hover:text-secondary transition-colors">
              {cat.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
