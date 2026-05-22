'use client';

import { useState, useRef } from "react";
import Image from "next/image";

export default function ProductMediaForm() {
  const [mainPhoto, setMainPhoto] = useState<string | null>(null);
  const [gallery, setGallery] = useState<string[]>([]);
  const mainPhotoInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);

  const handleMainPhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setMainPhoto(URL.createObjectURL(file));
    }
  };

  const handleGalleryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      if (gallery.length >= 5) {
        alert("Maksimal 5 foto di galeri");
        return;
      }
      const file = e.target.files[0];
      setGallery(prev => [...prev, URL.createObjectURL(file)]);
    }
  };

  const removeMainPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setMainPhoto(null);
    if (mainPhotoInputRef.current) mainPhotoInputRef.current.value = "";
  };

  const removeGalleryPhoto = (index: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setGallery(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <section className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden transition-all hover:shadow-md">
      <div className="bg-surface-container px-6 py-4 border-b border-outline-variant flex items-center gap-2">
        <span className="material-symbols-outlined text-primary">image</span>
        <h3 className="font-headline-md text-headline-md text-primary font-bold">Media Produk</h3>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Photo Card */}
          <div className="md:col-span-1 space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Foto Utama <span className="text-error">*</span>
            </label>
            <input 
              type="file" 
              ref={mainPhotoInputRef}
              onChange={handleMainPhotoChange}
              accept="image/*"
              className="hidden" 
            />
            
            <div 
              onClick={() => mainPhotoInputRef.current?.click()}
              className="aspect-square border-2 border-dashed border-outline-variant rounded-xl flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-container transition-all cursor-pointer group relative overflow-hidden"
            >
              {mainPhoto ? (
                <div className="relative w-full h-full">
                  <Image 
                    src={mainPhoto} 
                    alt="Foto Utama Produk" 
                    fill 
                    className="object-cover" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <span className="material-symbols-outlined text-white text-3xl">edit</span>
                  </div>
                  <button
                    type="button"
                    onClick={removeMainPhoto}
                    className="absolute top-2 right-2 w-7 h-7 bg-error/90 hover:bg-error text-white rounded-full flex items-center justify-center shadow transition-all active:scale-90"
                  >
                    <span className="material-symbols-outlined text-[16px]">close</span>
                  </button>
                </div>
              ) : (
                <>
                  <span className="material-symbols-outlined text-4xl text-outline group-hover:text-primary mb-2 transition-colors duration-300">
                    add_a_photo
                  </span>
                  <p className="text-caption text-outline group-hover:text-primary px-4 text-center font-medium transition-colors duration-300">
                    Klik untuk memilih foto utama
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Product Gallery Cards */}
          <div className="md:col-span-2 space-y-2">
            <label className="text-label-md font-bold text-primary block">
              Galeri Produk (Maks. 5)
            </label>
            <input 
              type="file" 
              ref={galleryInputRef}
              onChange={handleGalleryChange}
              accept="image/*"
              className="hidden" 
            />
            
            <div className="grid grid-cols-3 gap-4 h-[calc(100%-28px)]">
              {/* Uploaded Gallery Items */}
              {gallery.map((img, idx) => (
                <div 
                  key={idx}
                  className="aspect-square border border-outline-variant rounded-lg relative overflow-hidden group hover:shadow transition-all"
                >
                  <Image 
                    src={img} 
                    alt={`Galeri ${idx + 1}`} 
                    fill 
                    className="object-cover" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300">
                    <button
                      type="button"
                      onClick={(e) => removeGalleryPhoto(idx, e)}
                      className="w-8 h-8 bg-error text-white rounded-full flex items-center justify-center shadow hover:scale-105 active:scale-95 transition-all"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                </div>
              ))}

              {/* Render input placeholders based on remaining limit */}
              {gallery.length < 5 && (
                <div 
                  onClick={() => galleryInputRef.current?.click()}
                  className="aspect-square border border-dashed border-outline-variant rounded-lg flex flex-col items-center justify-center bg-surface-container-low hover:bg-surface-container cursor-pointer transition-colors group"
                >
                  <span className="material-symbols-outlined text-outline group-hover:text-primary transition-colors text-[24px]">
                    add
                  </span>
                  <span className="text-[10px] text-outline group-hover:text-primary font-medium mt-1">
                    Tambah ({gallery.length}/5)
                  </span>
                </div>
              )}
              
              {/* Extra placeholders to match Stitch layout grid */}
              {gallery.length < 4 && Array.from({ length: 2 - (gallery.length % 3 === 2 ? 0 : gallery.length) }).map((_, i) => (
                <div 
                  key={`placeholder-${i}`}
                  className="aspect-square border border-dashed border-outline-variant/30 rounded-lg flex items-center justify-center bg-surface-container-low/50 opacity-50"
                >
                  <span className="material-symbols-outlined text-outline-variant/50 text-[20px]">
                    image
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Video Upload or YouTube Link */}
        <div className="space-y-2">
          <label className="text-label-md font-bold text-primary block">
            Video Produk (YouTube URL atau Upload)
          </label>
          <div className="flex gap-4 flex-col sm:flex-row">
            <div className="flex-grow relative">
              <input
                type="text"
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-outline focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-body-md text-primary"
                placeholder="https://youtube.com/watch?v=..."
              />
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">
                link
              </span>
            </div>
            
            <button 
              type="button"
              className="px-6 py-3 bg-secondary-container text-on-secondary-container font-bold rounded-lg hover:brightness-95 active:scale-95 transition-all flex items-center justify-center gap-2 border border-secondary-container shadow-sm"
            >
              <span className="material-symbols-outlined text-[20px]">upload</span>
              Upload Video
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
