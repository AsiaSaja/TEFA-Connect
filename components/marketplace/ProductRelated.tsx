"use client";

import Link from "next/link";
import Image from "next/image";
import { PRODUCTS } from "@/lib/products";

interface ProductRelatedProps {
  currentProductSlug: string;
  category: string;
}

export default function ProductRelated({ currentProductSlug, category }: ProductRelatedProps) {
  // Find up to 4 related products in the same category, excluding the current one
  let related = PRODUCTS.filter(
    (p) => p.slug !== currentProductSlug && p.category === category
  );

  // If there are fewer than 4 related items, pad with other products from the global list
  if (related.length < 4) {
    const additional = PRODUCTS.filter(
      (p) => p.slug !== currentProductSlug && p.category !== category
    );
    related = [...related, ...additional].slice(0, 4);
  } else {
    related = related.slice(0, 4);
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display-lg text-headline-md font-bold text-[#002147] mb-2">
          Produk Terkait Lainnya
        </h2>
        <p className="text-sm text-on-surface-variant font-medium">
          Rekomendasi produk unggulan berkualitas terbaik dari sekolah mitra vokasi.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {related.map((p) => (
          <div
            key={p.id}
            className="bg-white rounded-xl overflow-hidden border border-outline-variant hover:shadow-lg transition-all duration-300 flex flex-col group"
          >
            {/* Image Banner */}
            <div className="h-44 overflow-hidden relative bg-surface-container">
              <Image
                src={p.image}
                alt={p.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              <div className="absolute top-4 left-4 bg-[#efedf1] text-[#002147] text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                {p.category}
              </div>
            </div>

            {/* Description */}
            <div className="p-5 flex-grow flex flex-col">
              <div className="flex items-center gap-1.5 mb-2">
                <span className="material-symbols-outlined text-yellow-500 text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="font-bold text-xs text-on-surface-variant">
                  {p.rating}
                </span>
              </div>
              
              <h3 className="font-headline-md text-sm font-bold text-[#002147] mb-1 line-clamp-1 group-hover:text-secondary transition-colors" title={p.title}>
                {p.title}
              </h3>
              <p className="text-xs text-secondary font-medium mb-4">
                {p.provider}
              </p>
              
              <div className="flex justify-between items-center mt-auto pt-3 border-t border-outline-variant/60">
                <span className="font-bold text-sm text-[#002147]">
                  {p.priceLabel}
                </span>
                <span className="text-[10px] text-green-600 font-bold px-2 py-0.5 bg-green-50 rounded">
                  {p.stockStatus}
                </span>
              </div>
            </div>

            {/* Action button linking to detail */}
            <div className="p-5 pt-0">
              <Link
                href={`/marketplace/${p.slug}`}
                className="w-full block py-2 border border-secondary text-secondary font-bold text-xs rounded-lg hover:bg-secondary hover:text-white transition-all active:scale-95 text-center cursor-pointer"
              >
                Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
