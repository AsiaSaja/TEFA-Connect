'use client';

import { useState, KeyboardEvent } from "react";

export default function SEOMarketplaceForm() {
  const [tags, setTags] = useState<string[]>(["Meja", "Jati", "Furniture"]);
  const [inputValue, setInputValue] = useState<string>("");

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      addTag();
    }
  };

  const addTag = () => {
    const trimmed = inputValue.trim().replace(/,$/, '');
    if (trimmed && !tags.includes(trimmed)) {
      setTags(prev => [...prev, trimmed]);
      setInputValue("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(prev => prev.filter(tag => tag !== tagToRemove));
  };

  return (
    <section className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="bg-surface-container px-6 py-4 border-b border-outline-variant flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">public</span>
        <h3 className="font-headline-md text-headline-md text-primary font-bold">SEO & Marketplace</h3>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Product Tags Input & Chips */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">Tag Produk</label>
          <div className="relative">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              onBlur={addTag}
              className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary font-medium"
              placeholder="Ketik tag dan tekan Enter..."
            />
          </div>
          
          {/* Tag Chips */}
          <div className="flex flex-wrap gap-2 mt-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 bg-secondary-fixed text-on-secondary-fixed-variant rounded-md text-caption font-bold flex items-center gap-1.5 transition-all hover:brightness-95 animate-fade-in"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => removeTag(tag)}
                  className="material-symbols-outlined text-[14px] leading-none hover:bg-on-secondary-fixed-variant/10 rounded-full p-0.5 transition-colors focus:outline-none"
                >
                  close
                </button>
              </span>
            ))}
          </div>
          <p className="text-[11px] text-outline mt-1 font-medium">
            Tag mempermudah pembeli menemukan produk Anda di Marketplace TEFA Connect.
          </p>
        </div>

        {/* Visibility Status Select */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">Status Visibilitas</label>
          <div className="relative">
            <select className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none bg-white text-body-md text-primary appearance-none cursor-pointer">
              <option value="Publik">Publik (Muncul di Marketplace)</option>
              <option value="Draft">Draft (Hanya untuk Admin)</option>
              <option value="Arsip">Arsip</option>
            </select>
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
              arrow_drop_down
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
