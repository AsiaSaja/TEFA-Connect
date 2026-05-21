"use client";

import Image from "next/image";

interface PortfolioItem {
  title: string;
  category: string;
  image: string;
}

const ITEMS: PortfolioItem[] = [
  {
    title: "Video Analytics Warehouse",
    category: "Computer Vision & Logistik",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAKvavcZpRWW9n1IMIyifUPG94dniCqjI2FO19wtYO0iJIONRgG2Zj2ZFFvBkZKeWAqJ2Ea-D3_UopxRyfzqo7egH3iL_R3dPzAM_TgXbu0xagqOAnmop_wpSDWJeJ379iN_lIVfQiA7ckbHbS7sbDR4q3qXyZqWAT-4RHVSJe0rcrwZ7RFb-jcUsz02Oaw1CuM-Q7wEZWnTqOxzodB0h0dMF2_ahEs6-pjkZxHxCQ7MVpeMfEF79II-jRNFRRi7j4YeLjmdn6Zg8A"
  },
  {
    title: "E-Budgeting System",
    category: "Sistem Informasi Keuangan",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAz_PXogUGU6qazgFEAJfYQQQwaHetjVprWBVWzS8pAPzJQ4cbzeTz8D1IJSJbSepFERA0Rl2W-76QWzg6rvBI-HyqpifjeMCyQ1sMUQOuRpitAm9KBwhLoO5VWKUtUq7kEs344DvqyrfxIi8rWt0mrfh5Esm-vCfuQKfyZbSoXeso5lHZRrU3x0WAwz7VrUx9DSr_mRGl3fuZODh0BkOIZPcARHU5NdETNI7Xhx3LVDYEU0VOrc0F2014YNH3Wa3SRs_iqN94s8Qg"
  },
  {
    title: "IoT Monitoring Plant",
    category: "Industrial IoT",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAH1AruQZO4YZjOvn_wZKoZfis7fDzFrB2yzuqqqNhVc8KEV--X3sBfEbabTiMA1pfI7svK_fEqG0Tfd6pLWVJ0RstpJ-gjrHWnUAmJWEWh6kPAKQf-IrnZMhu_H2S7AWEftwSMCTK_Ba6wLQVQTq4dmMX-bOMn7jhJFjb5iJrRAkYo5ABMH_8CdsIS1vHNwUfK8w28dx7nrWc92udrE_xS4xUsnuo8s_WA-K8aM2ZCmDQ6YhrEmgWN9tg2OfZUZb7E2XA5IZb4e8A"
  },
  {
    title: "Sistem Informasi Sekolah",
    category: "Educational Platforms",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAnz056m9WhY3iVgHzxBDTR0dQCcb32QofjvjPGVSB4m1BsSJXS_NNWS2eULKHmJ4o7kwlL5lW6vjMy2DepRLjd8l93ZUNjj1iziAMWdFE4dNDJTjxRTO0-0qu9VwV7iyqFLkaxgBiJM6outu4OQpPG64LWcHQTqHFEWNtrXw5ZqNGjT7VO8i4fbve84nydpoaamHED4v07Xj9dAjyqXgP-ZPI7tIO6LO2m0lmAvbBJoOFqcHu45zhGwTAp39_wgzd2yI8YXYk8_Ys"
  }
];

export default function SolutionsPortfolio() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12">
        
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-display-lg text-headline-lg font-bold text-primary">
            Portofolio Unggulan
          </h2>
          <div className="h-1.5 w-24 bg-secondary rounded-full mx-auto"></div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {ITEMS.map((item) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl shadow-lg aspect-video bg-surface-container border border-outline-variant/60 cursor-pointer"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                unoptimized
              />
              
              {/* Overlay with sliding effect on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/40 to-transparent flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                <h4 className="text-white font-headline-md text-xl md:text-2xl font-bold tracking-tight mb-1">
                  {item.title}
                </h4>
                <p className="text-secondary-fixed-dim font-caption text-sm font-medium opacity-90">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
