'use client';

import { useState } from "react";

export default function BasicInfoForm() {
  const [productType, setProductType] = useState<string>("Fisik");
  const [selectedFormat, setSelectedFormat] = useState<{ bold: boolean; italic: boolean; list: boolean }>({
    bold: false,
    italic: false,
    list: false,
  });

  const productTypes = [
    { id: "Fisik", label: "Fisik", icon: "inventory" },
    { id: "Digital", label: "Digital", icon: "cloud_download" },
    { id: "Jasa", label: "Jasa", icon: "design_services" },
    { id: "Pre-order", label: "Pre-order", icon: "pending_actions" },
  ];

  return (
    <section className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="bg-surface-container px-6 py-4 border-b border-outline-variant flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">info</span>
        <h3 className="font-headline-md text-headline-md text-primary font-bold">Informasi Dasar</h3>
      </div>

      <div className="p-6 space-y-6">
        {/* Name and Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Nama Produk <span className="text-error">*</span>
            </label>
            <input
              type="text"
              className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary"
              placeholder="Contoh: Meja Belajar Minimalis Jati"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Kategori Produk <span className="text-error">*</span>
            </label>
            <div className="relative">
              <select className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none bg-white text-body-md text-primary appearance-none cursor-pointer">
                <option value="">Pilih Kategori</option>
                <option value="Mekatronika">Mekatronika</option>
                <option value="Furniture & Perkayuan">Furniture & Perkayuan</option>
                <option value="Jasa Desain Kreatif">Jasa Desain Kreatif</option>
                <option value="Fashion & Tata Busana">Fashion & Tata Busana</option>
              </select>
              <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none">
                arrow_drop_down
              </span>
            </div>
          </div>
        </div>

        {/* Product Type Cards */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">
            Tipe Produk <span className="text-error">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {productTypes.map((type) => {
              const isSelected = productType === type.id;
              return (
                <div
                  key={type.id}
                  onClick={() => setProductType(type.id)}
                  className={`flex flex-col md:flex-row items-center justify-center md:justify-start gap-3 p-4 border rounded-xl cursor-pointer transition-all duration-300 transform active:scale-95 select-none ${isSelected
                      ? "border-secondary bg-secondary-fixed text-on-secondary-container shadow-md shadow-secondary/10"
                      : "border-outline-variant hover:border-secondary/40 hover:bg-surface-container-low text-on-surface-variant"
                    }`}
                >
                  <input
                    type="radio"
                    name="product_type"
                    checked={isSelected}
                    onChange={() => { }}
                    className="sr-only"
                  />
                  <span className={`material-symbols-outlined text-[22px] ${isSelected ? "text-secondary" : "text-on-surface-variant"
                    }`}>
                    {type.icon}
                  </span>
                  <span className={`text-label-md ${isSelected ? "font-bold text-on-secondary-container" : "font-semibold text-on-surface-variant"}`}>
                    {type.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Short Description */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">Deskripsi Singkat</label>
          <textarea
            rows={2}
            className="w-full px-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none resize-none text-body-md text-primary"
            placeholder="Jelaskan produk dalam 1-2 kalimat ringkas untuk pencarian cepat..."
          />
        </div>

        {/* Long Description Editor Mockup */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">
            Deskripsi Lengkap <span className="text-error">*</span>
          </label>
          <div className="border border-outline rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-secondary/20 focus-within:border-secondary transition-all">
            {/* Editor Toolbar */}
            <div className="bg-surface-container px-4 py-2 border-b border-outline flex gap-4">
              <button
                type="button"
                onClick={() => setSelectedFormat(prev => ({ ...prev, bold: !prev.bold }))}
                className={`material-symbols-outlined text-[20px] p-1 rounded hover:bg-surface-container-high transition-colors ${selectedFormat.bold ? "bg-secondary-fixed text-secondary font-bold" : "text-outline"
                  }`}
              >
                format_bold
              </button>
              <button
                type="button"
                onClick={() => setSelectedFormat(prev => ({ ...prev, italic: !prev.italic }))}
                className={`material-symbols-outlined text-[20px] p-1 rounded hover:bg-surface-container-high transition-colors ${selectedFormat.italic ? "bg-secondary-fixed text-secondary font-bold" : "text-outline"
                  }`}
              >
                format_italic
              </button>
              <button
                type="button"
                onClick={() => setSelectedFormat(prev => ({ ...prev, list: !prev.list }))}
                className={`material-symbols-outlined text-[20px] p-1 rounded hover:bg-surface-container-high transition-colors ${selectedFormat.list ? "bg-secondary-fixed text-secondary font-bold" : "text-outline"
                  }`}
              >
                format_list_bulleted
              </button>
              <button
                type="button"
                className="material-symbols-outlined text-[20px] p-1 rounded hover:bg-surface-container-high text-outline transition-colors"
              >
                link
              </button>
            </div>

            {/* Textarea */}
            <textarea
              rows={6}
              className={`w-full px-4 py-3 focus:ring-0 border-none transition-all outline-none resize-none text-body-md text-primary ${selectedFormat.bold ? "font-bold" : ""
                } ${selectedFormat.italic ? "italic" : ""}`}
              placeholder="Masukkan spesifikasi teknis lengkap, keunggulan bahan/pengerjaan, dan cara penggunaan/pemesanan produk..."
              required
            />
          </div>
        </div>
      </div>
    </section>
  );
}
