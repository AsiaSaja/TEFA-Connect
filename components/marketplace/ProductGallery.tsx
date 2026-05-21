"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
  images: string[];
}

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  // Safe fallback if images list is empty
  const galleryImages = images.length > 0 ? images : [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDpuBmK5NN1a8VyMHNMXGjzXeoFlVt-7q42m_-A3JMUSsoG_jUluSvryPJ6VhCj2UCdgEcuVi-QtFeSxyA4rn1TC2VPJBh77o6pF9IGCRRwkW_zngFVpZ9HCZjMf4rHiRHs3FeZas0RepzpwqF9ls1OzBe4DRs4ker9MlV70w-NyRO7t4JmiGyTdvS5iHiyXRWbRzbt_IGqj-zisaNP_pgAsRKwnv43CKmO1FKeYEghn5USqzjiFOvmdp2GcXgCI5cgJoC6zuzJjbQ"
  ];

  return (
    <div className="flex flex-col gap-4">
      {/* Main Image Frame with zoom hover effect */}
      <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border border-outline-variant bg-surface-container flex items-center justify-center group shadow-sm">
        <Image
          src={galleryImages[activeIdx]}
          alt="Product Main View"
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          unoptimized
          priority
        />
        <div className="absolute top-4 left-4 bg-[#002147] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
          Produk Unggulan
        </div>
      </div>

      {/* Thumbnails Row */}
      <div className="grid grid-cols-4 gap-3">
        {galleryImages.map((img, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={idx}
              onClick={() => setActiveIdx(idx)}
              className={`relative aspect-square rounded-xl overflow-hidden border bg-surface-container transition-all active:scale-95 cursor-pointer ${
                isActive
                  ? "border-[#002147] ring-2 ring-[#002147]/20 scale-102"
                  : "border-outline-variant hover:border-[#002147]/50"
              }`}
            >
              <Image
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                fill
                className="object-cover"
                unoptimized
              />
              {/* Overlay for the 4th item if there are more than 4 images (as per "+2" overlay mockup description) */}
              {idx === 3 && galleryImages.length > 4 && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-bold text-sm">
                  +{galleryImages.length - 4}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
