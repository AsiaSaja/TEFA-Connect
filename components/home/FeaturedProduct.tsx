import React from "react";
import Image from "next/image";

interface Product {
  image: string;
  category: string;
  categoryClass: string;
  provider: string;
  title: string;
  rating: number; // 1-5
  reviews: number;
  price: string;
}

const ProductCard: React.FC<{ product: Product }> = ({ product }) => (
  <div className="bg-white rounded-2xl overflow-hidden border border-outline-variant hover:shadow-xl transition-all group">
    <div className="h-48 relative bg-gradient-to-br from-primary/20 to-secondary/20 overflow-hidden">
      <Image
        src={product.image}
        alt={product.title}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
        className="object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />
      <span
        className={`absolute top-4 left-4 ${product.categoryClass} text-white text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-bold z-10`}
      >
        {product.category}
      </span>
    </div>
    <div className="p-6">
      <div className="text-caption text-secondary font-bold mb-1">{product.provider}</div>
      <h4 className="font-headline-md text-headline-md text-primary mb-2 line-clamp-1">
        {product.title}
      </h4>
      <div className="flex items-center gap-2 mb-4">
        <div className="flex text-yellow-500">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="material-symbols-outlined text-sm"
              style={{ fontVariationSettings: `'FILL' ${i < product.rating ? 1 : 0}` }}
            >
              star
            </span>
          ))}
        </div>
        <span className="text-caption text-on-surface-variant">({product.reviews})</span>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-primary font-bold text-lg">{product.price}</span>
        <button className="p-2 rounded-lg bg-surface-container-high text-primary hover:bg-secondary hover:text-white transition-all">
          <span className="material-symbols-outlined">visibility</span>
        </button>
      </div>
    </div>
  </div>
);

const products: Product[] = [
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuAnEnGmayQ08UFHS9cdNToWwjwYzX_WZb6vCtxEPDO0fP3orJyYC4F4enraNVj7LGGZGH-uIya-dPr6TcoOhrWhfxLc4lRjRmxucukYNkrDLstHcICMiP1uiDV0ILasMchmpPEmPI7Sdq4gfMKIey2VoOf_4MiDQaVg_NRNzNBSP0StMuSrkEbCG7JMqpYaxuJJvUUFPztYF_9nSnPyHQUyFYMNXscIo9G71mJoh7srz30vSiWshEAy0JR3JYNtgrT-OrVgkxkscH4",
    category: "Solusi Digital",
    categoryClass: "bg-secondary",
    provider: "OSI Tech Solution",
    title: "Paket Website Sekolah",
    rating: 5,
    reviews: 24,
    price: "Rp 2.500.000",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuC7DVky4RHPE6pWWxxjpER4xbjKa0aWjuSQZcFpKgKjK_XwRBkzWMzxqIviaKXs5ygy8igmoynz1dWbfd4XG8QEA9qsr7v8swcfgkwg4WWl5JulOfr-YL-guU2ssqvFoTUriCXQUC3hTPOTHTtVawmP4C_GKfcTWEoOC0swEBO3eCSrF8VyFX9zdBFegyk1c2JyCwMyLoiW0gev-1w9j0JF0LUV6pS8H0eDU2GMHrW-fLOpZygxRYSeWy3ptYhWErLAtorf1btgOaA",
    category: "Training",
    categoryClass: "bg-primary",
    provider: "TEFA IoT Academy",
    title: "Training IoT ESP32",
    rating: 4,
    reviews: 12,
    price: "Rp 1.250.000",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuB_pguwTkV5qm7CPWilPQiaNBbVG3m1dc2RCtk1hYRV_vnv380ZDjzouzFiNjCzd8yDzfOgJHRvKRbcnxJnQ17dwZjX2W39CUmiyDe3IoeowRtlx4QIg0W0XHZB2tnlvcduxpfk4W0GliMjBCZtI8sxcG7a2OFJzy9w42b9Y7eiuDQ7d32sTeNP0T5q37mfakvnumEinWAFDbOVIKoW43ewnWtdTwsT2hz1YccSSnZkScKF5ZjE9YqG21iragkv-S6fAhNOY0ZjRz4",
    category: "Produk TEFA",
    categoryClass: "bg-green-600",
    provider: "SMK Pertanian Unggul",
    title: "Produk Hidroponik SMK",
    rating: 5,
    reviews: 45,
    price: "Rp 25.000",
  },
  {
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA3_s6gogozfjmvppwA3xQFbIEyQfbzh16uKkzL3DF1ACkf8_TlORuI3ZqwbyBZmH8MhuiHQBrYAOoWQFGwDDDYUTUwtDxj7Jc_Cp9GuME5XdKKUoVDmq9EHigW8_TSC3y5Y3xrCx9sUD9UVmZ3E5KG4sXvY86bd0xDFzVwVK3cyGPP-Ar_dgBzz_dA_ggF6d_XfgeyeXHxvpQ1fyjF0cD7LJ_CHFxhkpQOrHcwavCN7sZum-YF38HjXh8YmBNJ04jVhEWwdcQeNb8",
    category: "Konsultasi",
    categoryClass: "bg-outline",
    provider: "OSI Industrial Advisor",
    title: "Konsultasi Pendirian TEFA",
    rating: 5,
    reviews: 8,
    price: "Rp 15.000.000",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-20 bg-surface-container-low">
      <div className="max-w-[1280px] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
          <div>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-2">
              Produk & Layanan Unggulan
            </h2>
            <p className="text-on-surface-variant">
              Pilihan terbaik yang telah terverifikasi oleh tim industri OSI.
            </p>
          </div>
          <button className="text-secondary font-label-md border border-secondary px-6 py-2 rounded-lg hover:bg-secondary hover:text-white transition-all">
            Lihat Semua Produk
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
          {products.map((product, idx) => (
            <ProductCard key={idx} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}