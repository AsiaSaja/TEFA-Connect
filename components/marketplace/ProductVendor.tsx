"use client";

import Link from "next/link";
import { getVendorSlug } from "@/lib/vendors";

interface ProductVendorProps {
  providerName: string;
}

interface SchoolVendorInfo {
  location: string;
  rating: string;
  productsCount: number;
  transactionsCount: string;
  badge: string;
}

const SCHOOLS_DATA: Record<string, SchoolVendorInfo> = {
  "SMK Negeri 1 Surabaya": {
    location: "Surabaya, Jawa Timur",
    rating: "4.9",
    productsCount: 42,
    transactionsCount: "500+",
    badge: "SMK Pusat Keunggulan"
  },
  "SMK Negeri 2 Surakarta": {
    location: "Surakarta, Jawa Tengah",
    rating: "4.9",
    productsCount: 28,
    transactionsCount: "350+",
    badge: "SMK Rujukan Nasional"
  },
  "SMK Negeri 5 Malang": {
    location: "Malang, Jawa Timur",
    rating: "4.8",
    productsCount: 31,
    transactionsCount: "280+",
    badge: "SMK Pusat Keunggulan"
  },
  "SMK Negeri 4 Bandung": {
    location: "Bandung, Jawa Barat",
    rating: "4.7",
    productsCount: 19,
    transactionsCount: "150+",
    badge: "SMK Binaan Industri"
  },
  "SMK Negeri 1 Jakarta": {
    location: "Jakarta Selatan, DKI Jakarta",
    rating: "4.8",
    productsCount: 36,
    transactionsCount: "420+",
    badge: "SMK Pusat Keunggulan"
  },
  "SMK N 1 Jakarta": {
    location: "Jakarta Pusat, DKI Jakarta",
    rating: "4.8",
    productsCount: 25,
    transactionsCount: "300+",
    badge: "SMK Pusat Keunggulan"
  },
  "SMK N 4 Yogyakarta": {
    location: "Yogyakarta, DIY",
    rating: "4.9",
    productsCount: 18,
    transactionsCount: "220+",
    badge: "SMK Seni & Industri"
  },
  "SMK N 2 Malang": {
    location: "Malang, Jawa Timur",
    rating: "4.7",
    productsCount: 15,
    transactionsCount: "180+",
    badge: "SMK Rujukan Daerah"
  },
  "SMK Telkom Sandhy": {
    location: "Purwokerto, Jawa Tengah",
    rating: "4.9",
    productsCount: 22,
    transactionsCount: "290+",
    badge: "SMK Unggulan IT"
  },
  "SMK N 1 Solo": {
    location: "Surakarta, Jawa Tengah",
    rating: "4.6",
    productsCount: 12,
    transactionsCount: "140+",
    badge: "SMK Binaan Industri"
  },
  "SMK N 5 Bandung": {
    location: "Bandung, Jawa Barat",
    rating: "4.8",
    productsCount: 20,
    transactionsCount: "250+",
    badge: "SMK Pusat Keunggulan"
  },
  "SMK N 8 Semarang": {
    location: "Semarang, Jawa Tengah",
    rating: "4.9",
    productsCount: 17,
    transactionsCount: "190+",
    badge: "SMK Unggulan IT"
  },
  "SMK N 2 Jepara": {
    location: "Jepara, Jawa Tengah",
    rating: "4.7",
    productsCount: 26,
    transactionsCount: "310+",
    badge: "SMK Kriya Kayu Unggulan"
  }
};

const DEFAULT_SCHOOL_DATA: SchoolVendorInfo = {
  location: "Indonesia",
  rating: "4.8",
  productsCount: 10,
  transactionsCount: "100+",
  badge: "SMK Mitra TEFA"
};

export default function ProductVendor({ providerName }: ProductVendorProps) {
  const school = SCHOOLS_DATA[providerName] || DEFAULT_SCHOOL_DATA;
  const vendorSlug = getVendorSlug(providerName);

  return (
    <div className="bg-white rounded-2xl border border-outline-variant p-6 md:p-8 shadow-sm">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        
        {/* Left Side: School Info & Avatar/Icon */}
        <div className="flex items-center gap-4">
          <Link
            href={`/marketplace/vendor/${vendorSlug}`}
            className="w-16 h-16 rounded-2xl bg-surface-container flex items-center justify-center text-[#002147] border border-outline-variant/60 shadow-sm shrink-0 hover:bg-[#efedf1] hover:border-secondary transition-all"
          >
            <span className="material-symbols-outlined text-3xl font-semibold">school</span>
          </Link>
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Link
                href={`/marketplace/vendor/${vendorSlug}`}
                className="font-headline-md text-body-lg font-extrabold text-[#002147] hover:text-secondary hover:underline transition-all"
              >
                {providerName}
              </Link>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-emerald-100 uppercase">
                {school.badge}
              </span>
            </div>
            <p className="text-xs text-on-surface-variant flex items-center gap-1">
              <span className="material-symbols-outlined text-sm text-[#002147]">location_on</span>
              {school.location}
            </p>
          </div>
        </div>

        {/* Right Side: Stats Badges */}
        <div className="grid grid-cols-3 gap-6 md:gap-8 border-t md:border-t-0 md:border-l border-outline-variant/60 pt-4 md:pt-0 md:pl-8">
          
          {/* Stat 1: Rating */}
          <div className="text-center md:text-left">
            <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-1">
              Rating Toko
            </p>
            <div className="flex items-center justify-center md:justify-start gap-1">
              <span className="material-symbols-outlined text-yellow-500 text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>
                star
              </span>
              <span className="font-extrabold text-sm text-[#002147]">
                {school.rating}
              </span>
            </div>
          </div>

          {/* Stat 2: Products count */}
          <div className="text-center md:text-left">
            <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-1">
              Total Produk
            </p>
            <div className="flex items-center justify-center md:justify-start gap-1">
              <span className="material-symbols-outlined text-[#002147] text-lg">
                category
              </span>
              <span className="font-extrabold text-sm text-[#002147]">
                {school.productsCount}
              </span>
            </div>
          </div>

          {/* Stat 3: Successful Transactions */}
          <div className="text-center md:text-left">
            <p className="text-[10px] text-on-surface-variant uppercase font-bold tracking-wider mb-1">
              Transaksi
            </p>
            <div className="flex items-center justify-center md:justify-start gap-1">
              <span className="material-symbols-outlined text-[#002147] text-lg">
                handshake
              </span>
              <span className="font-extrabold text-sm text-[#002147]">
                {school.transactionsCount}
              </span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
