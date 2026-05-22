'use client';

import { useState } from "react";

export default function PricingStockForm() {
  const [isPreOrder, setIsPreOrder] = useState<boolean>(false);

  return (
    <section className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="bg-surface-container px-6 py-4 border-b border-outline-variant flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">payments</span>
        <h3 className="font-headline-md text-headline-md text-primary font-bold">Harga & Stok</h3>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Normal Price */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">
            Harga Normal (Rp) <span className="text-error">*</span>
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-outline font-bold text-body-md">
              Rp
            </span>
            <input
              type="number"
              min={0}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none font-bold text-body-md text-primary"
              placeholder="0"
              required
            />
          </div>
        </div>

        {/* Discount Price */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">
            Harga Diskon (Opsional)
          </label>
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-outline font-semibold text-body-md">
              Rp
            </span>
            <input
              type="number"
              min={0}
              className="w-full pl-12 pr-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary"
              placeholder="0"
            />
          </div>
        </div>

        {/* Stock & Min Order */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Stok <span className="text-error">*</span>
            </label>
            <input
              type="number"
              min={0}
              className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary font-semibold"
              placeholder="0"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Min. Order
            </label>
            <input
              type="number"
              min={1}
              defaultValue={1}
              className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary font-semibold"
            />
          </div>
        </div>

        <hr className="border-outline-variant" />

        {/* Pre-order Toggle */}
        <div className="flex items-center justify-between">
          <span className="text-body-md font-semibold text-primary">Status Pre-order</span>
          <button
            type="button"
            onClick={() => setIsPreOrder(prev => !prev)}
            className={`w-12 h-6 rounded-full relative flex items-center transition-colors duration-300 focus:outline-none ${
              isPreOrder ? "bg-primary" : "bg-outline-variant"
            }`}
          >
            <span
              className={`w-5 h-5 bg-white rounded-full absolute shadow-sm transition-all duration-300 ${
                isPreOrder ? "translate-x-6.5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        {/* Estimate Production Time (conditional visual appearance) */}
        <div 
          className={`space-y-2 transition-all duration-300 overflow-hidden ${
            isPreOrder ? "max-h-24 opacity-100 mt-2" : "max-h-0 opacity-0 pointer-events-none"
          }`}
        >
          <label className="text-label-md font-bold text-primary block">
            Estimasi Waktu Produksi (Hari)
          </label>
          <div className="relative">
            <input
              type="number"
              min={1}
              className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary font-medium"
              placeholder="Contoh: 14"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-outline text-caption font-semibold">
              Hari
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
