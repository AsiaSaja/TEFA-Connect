"use client";

import { useState } from "react";

interface BlogSearchProps {
  categories: string[];
  onSearch: (query: string) => void;
  onCategoryChange: (category: string) => void;
  selectedCategory: string;
}

export default function BlogSearch({
  categories,
  onSearch,
  onCategoryChange,
  selectedCategory,
}: BlogSearchProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch(value);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 md:px-8 py-12">
      {/* Search Bar */}
      <div className="relative mb-8">
        <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
          search
        </span>
        <input
          type="text"
          placeholder="Cari artikel, topik, atau penulis..."
          value={searchQuery}
          onChange={handleSearchChange}
          className="w-full pl-12 pr-4 py-3 bg-surface-container-high border border-outline rounded-xl text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
        />
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap gap-2 md:gap-3">
        <button
          onClick={() => onCategoryChange("Semua")}
          className={`px-4 md:px-6 py-2 rounded-full font-semibold text-sm transition-all ${
            selectedCategory === "Semua"
              ? "bg-secondary text-on-secondary shadow-md"
              : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container border border-outline-variant"
          }`}
        >
          Semua
        </button>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-4 md:px-6 py-2 rounded-full font-semibold text-sm transition-all ${
              selectedCategory === category
                ? "bg-secondary text-on-secondary shadow-md"
                : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container border border-outline-variant"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
