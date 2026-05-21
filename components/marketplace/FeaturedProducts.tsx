"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { PRODUCTS, type Product } from "@/lib/products";

interface FeaturedProductsProps {
  activeCategory?: string | null;
  onClearCategory?: () => void;
}

export default function FeaturedProducts({ activeCategory, onClearCategory }: FeaturedProductsProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.provider.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = !activeCategory || p.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <section id="featured-products" className="py-24 px-4 md:px-margin-desktop bg-surface-container-lowest scroll-mt-20">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-16">
        <div>
          <h2 className="font-display-lg text-headline-lg mb-stack-sm font-bold text-primary">
            Produk Unggulan TEFA
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Karya terbaik dari sekolah-sekolah mitra pilihan.
          </p>
        </div>
        
        {/* Search & Active filter indicators */}
        <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto">
          {activeCategory && (
            <div className="flex items-center gap-2 bg-secondary-fixed text-secondary px-4 py-2.5 rounded-xl font-label-md text-sm border border-secondary shadow-sm select-none">
              <span>Kategori: <b>{activeCategory}</b></span>
              <button
                onClick={onClearCategory}
                className="material-symbols-outlined text-base font-bold hover:scale-110 active:scale-90 transition-transform"
                title="Hapus filter kategori"
              >
                close
              </button>
            </div>
          )}
          <div className="relative w-full sm:w-64">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-lg">
              search
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari produk unggulan..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-outline-variant bg-white focus:ring-2 focus:ring-secondary focus:border-transparent text-sm outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Grid List */}
      {filteredProducts.length === 0 ? (
        <div className="border border-outline-variant rounded-2xl p-16 text-center bg-white shadow-sm">
          <span className="material-symbols-outlined text-5xl text-outline-variant mb-4">
            search_off
          </span>
          <h4 className="font-headline-md text-headline-md text-primary font-semibold mb-2">
            Produk Tidak Ditemukan
          </h4>
          <p className="font-body-md text-on-surface-variant max-w-sm mx-auto">
            Maaf, tidak ada produk unggulan yang cocok dengan kata kunci &quot;{searchQuery}&quot; {activeCategory && `di kategori ${activeCategory}`}.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              onClearCategory?.();
            }}
            className="mt-6 bg-primary text-on-primary px-6 py-2.5 rounded-lg font-label-md text-sm hover:bg-secondary transition-all active:scale-95 shadow-sm"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all duration-300 flex flex-col group"
            >
              {/* Image Banner */}
              <div className="h-48 overflow-hidden relative bg-surface-container">
                <Image
                  src={p.image}
                  alt={p.title}
                  width={300}
                  height={200}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
                <div className="absolute top-4 left-4 bg-secondary-fixed text-on-secondary-fixed text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  {p.category}
                </div>
              </div>

              {/* Descriptions */}
              <div className="p-stack-lg flex-grow flex flex-col">
                <div className="flex items-center gap-1.5 mb-2">
                  <span className="material-symbols-outlined text-yellow-500 text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                    star
                  </span>
                  <span className="font-label-md text-sm font-semibold text-on-surface-variant">
                    {p.rating}
                  </span>
                </div>
                <p className="font-label-md text-xs text-on-surface-variant mb-2">
                  dari <strong>{p.provider}</strong>
                </p>
                <h5 className="font-headline-sm text-sm font-bold text-primary mb-2 line-clamp-2">
                  {p.title}
                </h5>
                <p className="font-body-md text-xs text-on-surface-variant flex-grow">
                  {p.stockStatus}
                </p>
              </div>

              {/* Price & Action */}
              <div className="p-stack-lg pt-0 border-t border-outline-variant">
                <div className="flex justify-between items-end gap-3 mb-3">
                  <span className="font-headline-md text-headline-md font-bold text-secondary">
                    {p.priceLabel}
                  </span>
                </div>
                <Link
                  href={`/marketplace/${p.slug}`}
                  className="w-full block py-2.5 border-2 border-secondary text-secondary font-label-md text-sm font-semibold rounded-lg hover:bg-secondary hover:text-white transition-all active:scale-95 text-center"
                >
                  Detail
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
