"use client";

interface CategoryCloudProps {
  categories: Array<{ name: string; count: number }>;
  onCategorySelect: (category: string) => void;
  selectedCategory: string;
}

export default function CategoryCloud({
  categories,
  onCategorySelect,
  selectedCategory,
}: CategoryCloudProps) {
  return (
    <div className="bg-surface-container-high rounded-xl p-6 md:p-8">
      <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-secondary">label</span>
        Kategori
      </h3>

      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.name}
            onClick={() => onCategorySelect(category.name)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              selectedCategory === category.name
                ? "bg-secondary text-on-secondary shadow-md"
                : "bg-surface-container text-on-surface-variant hover:bg-surface-container-highest border border-outline-variant"
            }`}
          >
            {category.name}
            <span className="ml-1 opacity-70">({category.count})</span>
          </button>
        ))}
      </div>
    </div>
  );
}
