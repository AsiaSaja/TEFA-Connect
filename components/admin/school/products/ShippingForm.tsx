'use client';

import { useState } from "react";

export default function ShippingForm() {
  const [isDigital, setIsDigital] = useState<boolean>(false);

  return (
    <section className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="bg-surface-container px-6 py-4 border-b border-outline-variant flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">local_shipping</span>
        <h3 className="font-headline-md text-headline-md text-primary font-bold">Pengiriman</h3>
      </div>
      
      <div className="p-6 space-y-6">
        {/* Weight Field - Hidden or disabled if digital */}
        <div className={`space-y-2 transition-all duration-300 ${isDigital ? "opacity-40 pointer-events-none" : "opacity-100"}`}>
          <label className="text-label-md font-bold text-primary block">
            Berat (gram) <span className="text-error">*</span>
          </label>
          <div className="relative">
            <input
              type="number"
              min={0}
              disabled={isDigital}
              className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary font-medium"
              placeholder="0"
              required={!isDigital}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-outline text-caption font-semibold">
              gram
            </span>
          </div>
        </div>

        {/* Volumetric Dimensions */}
        <div className={`space-y-2 transition-all duration-300 ${isDigital ? "opacity-40 pointer-events-none" : "opacity-100"}`}>
          <label className="text-label-md font-bold text-primary block">
            Dimensi Paket (Opsional)
          </label>
          <div className="grid grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="text-caption font-bold text-outline block">P (cm)</label>
              <input
                type="number"
                min={0}
                disabled={isDigital}
                className="w-full px-3 py-2 rounded-lg border border-outline-variant focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-body-md text-primary font-medium"
                placeholder="0"
              />
            </div>
            <div className="space-y-1">
              <label className="text-caption font-bold text-outline block">L (cm)</label>
              <input
                type="number"
                min={0}
                disabled={isDigital}
                className="w-full px-3 py-2 rounded-lg border border-outline-variant focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-body-md text-primary font-medium"
                placeholder="0"
              />
            </div>
            <div className="space-y-1">
              <label className="text-caption font-bold text-outline block">T (cm)</label>
              <input
                type="number"
                min={0}
                disabled={isDigital}
                className="w-full px-3 py-2 rounded-lg border border-outline-variant focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-body-md text-primary font-medium"
                placeholder="0"
              />
            </div>
          </div>
        </div>

        {/* Shipping Options */}
        <div className="space-y-4 pt-2">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-outline text-secondary focus:ring-secondary cursor-pointer transition-all"
              />
            </div>
            <span className="text-body-md text-on-surface font-medium group-hover:text-primary transition-colors">
              Ambil di Sekolah (Bebas Ongkir)
            </span>
          </label>

          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input
                type="checkbox"
                checked={isDigital}
                onChange={() => setIsDigital(prev => !prev)}
                className="w-5 h-5 rounded border-outline text-secondary focus:ring-secondary cursor-pointer transition-all"
              />
            </div>
            <span className="text-body-md text-on-surface font-medium group-hover:text-primary transition-colors">
              Produk Digital (Tanpa Ongkir/Pengiriman Elektronik)
            </span>
          </label>
        </div>
      </div>
    </section>
  );
}
