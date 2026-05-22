"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image"
import { useCart } from "@/components/cart/CartContext";
import { VendorProfile } from "@/lib/vendors";
import { Product } from "@/lib/products";

interface VendorProfileContentProps {
  vendor: VendorProfile;
  databaseProducts: Product[];
}

export default function VendorProfileContent({
  vendor,
  databaseProducts
}: VendorProfileContentProps) {
  const { addToCart } = useCart();
  
  // Interactive client states
  const [isFollowing, setIsFollowing] = useState(false);
  const [showCollabModal, setShowCollabModal] = useState(false);
  const [modalSubject, setModalSubject] = useState("Proposal Kerja Sama Industri");
  const [modalMessage, setModalMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string; sub?: string } | null>(null);

  // Helper to trigger custom toasts
  const triggerToast = (type: "success" | "error", text: string, sub?: string) => {
    setToast({ type, text, sub });
    setTimeout(() => setToast(null), 4000);
  };

  // Toggle school following state
  const handleFollowToggle = () => {
    const nextState = !isFollowing;
    setIsFollowing(nextState);
    if (nextState) {
      triggerToast(
        "success",
        `Berhasil Mengikuti ${vendor.name}`,
        "Anda akan mendapatkan update produk dan proyek terbaru dari sekolah ini."
      );
    } else {
      triggerToast("success", `Batal Mengikuti ${vendor.name}`);
    }
  };

  // Handle contact message submit
  const handleMessageSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalMessage.trim()) {
      triggerToast("error", "Pesan tidak boleh kosong", "Silakan masukkan detail rencana kolaborasi Anda.");
      return;
    }

    setIsSending(true);

    // Simulate network delay
    setTimeout(() => {
      setIsSending(false);
      setShowCollabModal(false);
      setModalMessage("");
      triggerToast(
        "success",
        "Pesan Kolaborasi Terkirim!",
        `Tim Hubungan Industri ${vendor.name} akan segera menghubungi Anda.`
      );
    }, 1500);
  };

  // Handle quick-adding a product to the cart
  const handleAddProduct = (p: {
    id: string | number;
    slug: string;
    title: string;
    price: number;
    image: string;
    category: string;
  }) => {
    addToCart({
      id: p.id,
      slug: p.slug,
      title: p.title,
      price: p.price,
      image: p.image,
      provider: vendor.name,
      category: p.category,
      type: "product"
    });
    triggerToast(
      "success",
      `${p.title} ditambahkan!`,
      "Produk berhasil dimasukkan ke keranjang belanja Anda."
    );
  };

  // Pre-calculated mock products array to fill empty spaces and match the high-fidelity Stitch look
  const customMockProducts = [
    {
      id: "mock-smart-home-controller",
      slug: "smart-home-controller",
      title: "Smart Home Controller",
      price: 850000,
      rating: 5.0,
      salesCount: 32,
      category: "Home Automation",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBqwZx1sL_fmCl_qrH6t6rcYRlYaSqlHrMztbIpziJ_MK4qQnZ4VJ9C7Ms2RjcqzEMX9pTT7Nc2aoMh1SZX6tC1MUIlRUnWVzSHHYhT-64PwK85cMa6PMLmcytn3GdtkvUyvCnkGGfZYsNNew6YGBhvYCd8lnBV2bHevL4R3b9n892kGAiUrcFZc6Ewcp65nOLKnePLT2pdx4i_DPJS26ja2TAZsejSMX4doVhrWWdMSG2bsYO9fnAR4ZZQlIb6Hre1JsckYOzveQQ"
    },
    {
      id: "mock-iot-weather-station",
      slug: "iot-weather-station",
      title: "IoT Weather Station",
      price: 2100000,
      rating: 4.9,
      salesCount: 28,
      category: "Environmental Monitoring",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAuI5TuCxtUFNq9CYSyCedUqS002rrwKwWLWrOdo-TMc4GDUtCp4hkfZ-jADonoa9PhUeDDa_vOh2morixi5IN8w8Vr3wXOmOjuWgbm0iBsiY9o9bMHVFC7RXRTIaGZ_sxMVXLFeU29bRzCibo9Bh-JWVaH8ob1qwhRurel939HmXgEhBaeQHsXP7rwNtw5oFxABI9WF__QkV7cnh6H-2-fX1GQucJeBnH9d8To4DG8mOl2gFEO3FUy8T7juR0Awn55FVZIbTFyiL8"
    },
    {
      id: "mock-training-kit-esp32",
      slug: "training-kit-esp32",
      title: "Training Kit ESP32",
      price: 450000,
      rating: 4.7,
      salesCount: 60,
      category: "Education Kits",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBs59wJGQDohUJjeBA3OjD0KWi7RZNIQ7z5I0oXWh6HdLUxBt1yveQRMAICs1c8o_tGEVzmvsc5QuYbeaVW1uEBJXEZwf1POqe6ZFVnufKJYPaaD12LilIV4SvW-b5hZawHMYKwG1xTP84xf_QTPE7nkgNZhTUeswiyCH8fFdbkIOtAedh2_Byvf8YTap98RuAOL_4xT6X_939BApsjB6oNZOIKQCDYERMjnKvfUWbdmCNxivjwRtd6JTcf1XM3ijM5DKZb0Y1p_qA"
    }
  ];

  return (
    <div className="max-w-container-max-width mx-auto px-4 md:px-margin-desktop py-8 w-full grow relative">
      
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 right-6 z-100 bg-white shadow-2xl py-4 px-6 rounded-2xl flex items-start gap-3.5 border-l-4 ${
          toast.type === "success" ? "border-emerald-500 animate-slideIn" : "border-red-500 animate-fadeIn"
        }`}>
          <span className={`material-symbols-outlined font-bold text-2xl ${
            toast.type === "success" ? "text-emerald-500" : "text-red-500"
          }`}>
            {toast.type === "success" ? "check_circle" : "error"}
          </span>
          <div className="flex flex-col text-left">
            <span className="text-xs font-extrabold text-[#002147]">{toast.text}</span>
            {toast.sub && (
              <span className="text-[10px] text-on-surface-variant font-medium mt-0.5 leading-relaxed">{toast.sub}</span>
            )}
          </div>
        </div>
      )}

      {/* Collaboration Dialog Modal Overlay */}
      {showCollabModal && (
        <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-primary/45 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl border border-outline-variant/60 shadow-2xl w-full max-w-lg p-6 relative animate-scaleUp text-left">
            
            <button
              onClick={() => setShowCollabModal(false)}
              className="absolute right-4 top-4 p-1 rounded-full text-outline hover:text-[#002147] hover:bg-surface-container transition-all"
            >
              <span className="material-symbols-outlined text-lg select-none">close</span>
            </button>

            <div className="flex items-center gap-3.5 border-b border-outline-variant/50 pb-4 mb-4">
              <span className="material-symbols-outlined text-3xl text-secondary bg-surface-container p-2.5 rounded-2xl">
                handshake
              </span>
              <div>
                <h3 className="font-headline-md text-base font-extrabold text-[#002147]">Ajukan Kerja Sama</h3>
                <p className="text-[11px] text-on-surface-variant font-medium">Bermitra dengan {vendor.name}</p>
              </div>
            </div>

            <form onSubmit={handleMessageSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-extrabold text-on-surface-variant uppercase tracking-wider">Perihal Kerja Sama</label>
                <input
                  type="text"
                  value={modalSubject}
                  onChange={(e) => setModalSubject(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-xs font-semibold text-[#002147]"
                  placeholder="Subjek Pesan..."
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-extrabold text-on-surface-variant uppercase tracking-wider">Deskripsi Rencana / Pertanyaan</label>
                <textarea
                  value={modalMessage}
                  onChange={(e) => setModalMessage(e.target.value)}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-xs font-medium text-on-surface"
                  placeholder="Tuliskan rencana sinergi mechatronics/IoT, spesifikasi perakitan PCB, atau pertanyaan mechatronics vokasi..."
                  required
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCollabModal(false)}
                  className="px-5 py-2.5 border border-outline-variant text-[#002147] hover:bg-surface-container rounded-xl font-bold text-xs transition-all select-none cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSending}
                  className="px-5 py-2.5 bg-[#002147] hover:bg-[#000a1e] text-white rounded-xl font-bold text-xs transition-all shadow-sm active:scale-95 flex items-center gap-2 select-none cursor-pointer disabled:opacity-50"
                >
                  {isSending ? (
                    <>
                      <span className="material-symbols-outlined text-sm animate-spin">progress_activity</span>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-sm select-none">send</span>
                      Kirim Pesan
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header Profil */}
      <header className="relative mb-8 rounded-2xl overflow-hidden bg-white shadow-sm border border-outline-variant/30 text-left">
        <div
          className="h-64 md:h-80 w-full bg-cover bg-center relative"
          style={{ backgroundImage: `url('${vendor.bannerImage}')` }}
        >
          <div className="absolute inset-0 bg-linear-to-t from-primary/70 via-transparent to-transparent"></div>
        </div>
        
        <div className="px-6 pb-6 pt-0 relative flex flex-col md:flex-row items-end md:items-center gap-6 -mt-16">
          <div className="relative shrink-0">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-white overflow-hidden shadow-lg bg-white flex items-center justify-center p-2">
              <Image
                className="w-full h-full object-contain"
                alt={`${vendor.name} Logo`}
                src={vendor.logoImage}
              />
            </div>
          </div>
          
          <div className="grow text-left w-full md:w-auto mt-4 md:mt-12">
            <h1 className="font-headline-lg text-headline-lg text-[#002147] font-black tracking-tight leading-tight">
              {vendor.name}
            </h1>
            
            <div className="flex flex-wrap items-center gap-4 mt-2">
              <div className="flex items-center text-on-surface-variant font-medium text-xs md:text-sm">
                <span className="material-symbols-outlined mr-1 text-secondary text-base">location_on</span>
                {vendor.location}
              </div>
              <div className="flex items-center text-on-surface-variant font-medium text-xs md:text-sm">
                <span className="material-symbols-outlined mr-1 text-amber-500 text-base" style={{ fontVariationSettings: "'FILL' 1" }}>
                  star
                </span>
                <span className="font-extrabold text-[#002147] mr-1">{vendor.rating}</span>
                ({vendor.reviewsCount} Ulasan)
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-3 py-0.5 rounded-full border border-emerald-100 uppercase tracking-wide">
                {vendor.badge}
              </span>
            </div>
          </div>
          
          <div className="flex flex-wrap gap-3 mt-4 md:mt-12 w-full md:w-auto shrink-0 justify-start md:justify-end">
            <button
              onClick={() => {
                setModalSubject("Pertanyaan Produk Vokasi");
                setShowCollabModal(true);
              }}
              className="border-2 border-secondary text-secondary hover:bg-secondary hover:text-white px-5 py-2.5 rounded-xl font-bold text-xs transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer bg-white"
            >
              <span className="material-symbols-outlined text-sm font-bold select-none">mail</span>
              Hubungi Vendor
            </button>
            <button
              onClick={handleFollowToggle}
              className={`px-5 py-2.5 rounded-xl font-bold text-xs transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer select-none ${
                isFollowing
                  ? "border border-emerald-500 text-emerald-500 hover:bg-emerald-50 bg-white"
                  : "bg-[#002147] hover:bg-[#000a1e] text-white shadow-sm"
              }`}
            >
              <span className="material-symbols-outlined text-sm select-none">
                {isFollowing ? "check" : "add"}
              </span>
              {isFollowing ? "Diikuti" : "Ikuti Sekolah"}
            </button>
          </div>
        </div>

        {/* 3-Column Stats Row */}
        <div className="grid grid-cols-3 border-t border-outline-variant/30 divide-x divide-outline-variant/30 bg-[#f4f3f7]">
          <div className="py-4 text-center">
            <div className="font-headline-md text-headline-md font-extrabold text-[#002147]">
              {vendor.productsCount}
            </div>
            <div className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider mt-0.5">
              Produk
            </div>
          </div>
          <div className="py-4 text-center">
            <div className="font-headline-md text-headline-md font-extrabold text-[#002147]">
              {vendor.transactionsCount}
            </div>
            <div className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider mt-0.5">
              Transaksi
            </div>
          </div>
          <div className="py-4 text-center">
            <div className="font-headline-md text-headline-md font-extrabold text-[#002147]">
              {vendor.yearsActive}
            </div>
            <div className="text-[10px] font-extrabold text-on-surface-variant uppercase tracking-wider mt-0.5">
              Bergabung
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Bento */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start text-left">
        
        {/* LEFT COLUMN: PROFILE DETAILS */}
        <div className="lg:col-span-1 flex flex-col gap-6 w-full">
          
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30 text-left">
            <h2 className="font-headline-md text-[#002147] mb-4 border-b-2 border-secondary pb-1 inline-block font-extrabold text-base tracking-tight">
              Tentang Vendor
            </h2>
            <p className="text-on-surface-variant font-medium text-xs leading-relaxed mt-2">
              {vendor.about}
            </p>
            
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-xl bg-surface-container p-1.5 rounded-xl shrink-0">
                  school
                </span>
                <div>
                  <div className="font-bold text-xs text-[#002147]">Jurusan Unggulan</div>
                  <div className="text-[11px] text-on-surface-variant font-medium mt-0.5 leading-relaxed">{vendor.departments}</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-xl bg-surface-container p-1.5 rounded-xl shrink-0">
                  calendar_today
                </span>
                <div>
                  <div className="font-bold text-xs text-[#002147]">Waktu Bergabung</div>
                  <div className="text-[11px] text-on-surface-variant font-medium mt-0.5 leading-relaxed">{vendor.joinedDate}</div>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <span className="material-symbols-outlined text-secondary text-xl bg-surface-container p-1.5 rounded-xl shrink-0">
                  home
                </span>
                <div>
                  <div className="font-bold text-xs text-[#002147]">Alamat Sekolah</div>
                  <div className="text-[11px] text-on-surface-variant font-medium mt-0.5 leading-relaxed">{vendor.address}</div>
                </div>
              </div>
            </div>
          </section>

          {/* Sinergi/Collaboration CTA Card */}
          <section className="bg-[#002147] rounded-2xl p-6 text-white shadow-sm overflow-hidden relative text-left">
            <div className="relative z-10">
              <h3 className="font-headline-md text-sky-200 mb-2 font-extrabold text-base tracking-tight leading-snug">
                Tertarik Berkolaborasi?
              </h3>
              <p className="text-white/80 text-xs mb-6 leading-relaxed font-medium">
                Wujudkan inovasi industri melalui sinergi pendidikan vokasi yang kredibel dengan program Teaching Factory kami.
              </p>
              <button
                onClick={() => {
                  setModalSubject("Proposal Kemitraan Strategis");
                  setShowCollabModal(true);
                }}
                className="w-full bg-secondary-container hover:bg-secondary/90 text-on-secondary-container font-bold text-xs py-3.5 rounded-xl transition-all active:scale-95 shadow-md flex items-center justify-center gap-2 cursor-pointer select-none"
              >
                <span className="material-symbols-outlined text-base">handshake</span>
                Kerja sama dengan sekolah ini
              </button>
            </div>
            <div className="absolute -right-8 -bottom-8 opacity-10 select-none pointer-events-none">
              <span className="material-symbols-outlined text-[140px] text-white" style={{ fontVariationSettings: "'wght' 700" }}>
                handshake
              </span>
            </div>
          </section>

        </div>

        {/* RIGHT COLUMN: PORTFOLIO, PRODUCTS, AND REVIEWS */}
        <div className="lg:col-span-2 flex flex-col gap-8 w-full">
          
          {/* SECTION: Projects & Karya Vokasi */}
          <section className="w-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline-lg text-[#002147] font-black text-lg md:text-xl tracking-tight">
                Project &amp; Karya Vokasi
              </h2>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  triggerToast("success", "Menampilkan semua proyek...", "Mengalihkan ke daftar portofolio.");
                }}
                className="text-secondary font-bold text-xs flex items-center hover:underline group"
              >
                Lihat Semua
                <span className="material-symbols-outlined text-sm ml-0.5 transition-transform group-hover:translate-x-1 select-none">
                  arrow_forward
                </span>
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {vendor.projects.map((p, idx) => (
                <div
                  key={idx}
                  className="group relative overflow-hidden rounded-2xl bg-white shadow-sm border border-outline-variant/30 transition-all hover:shadow-md text-left flex flex-col h-full"
                >
                  <div className="h-44 overflow-hidden relative shrink-0 bg-surface-container">
                    <Image
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      alt={p.title}
                      src={p.image}
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="p-4 grow flex flex-col justify-between">
                    <div>
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[10px] font-extrabold mb-2 uppercase tracking-wide">
                        {p.category}
                      </span>
                      <h3 className="font-headline-md text-[#002147] font-extrabold text-sm mb-1 leading-snug line-clamp-2">
                        {p.title}
                      </h3>
                      <p className="text-on-surface-variant font-medium text-[11px] leading-relaxed line-clamp-3">
                        {p.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* SECTION: Produk Unggulan */}
          <section className="w-full">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-headline-lg text-[#002147] font-black text-lg md:text-xl tracking-tight">
                Produk Unggulan
              </h2>
              <Link
                href="/marketplace"
                className="text-secondary font-bold text-xs flex items-center hover:underline group"
              >
                Semua Produk
                <span className="material-symbols-outlined text-sm ml-0.5 transition-transform group-hover:translate-x-1 select-none">
                  arrow_forward
                </span>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              {/* Database Products Render (Clickable with full real connections!) */}
              {databaseProducts.map((p) => (
                <div
                  key={p.slug}
                  className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm transition-all hover:shadow-md flex flex-col overflow-hidden text-left h-full group"
                >
                  <div className="aspect-square bg-surface-container overflow-hidden relative shrink-0">
                    <Link href={`/marketplace/${p.slug}`}>
                      <Image
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        alt={p.title}
                        src={p.image}
                      />
                    </Link>
                  </div>
                  <div className="p-4 grow flex flex-col justify-between">
                    <div>
                      <Link
                        href={`/marketplace/${p.slug}`}
                        className="font-headline-md text-sm font-extrabold text-[#002147] hover:text-secondary hover:underline transition-all line-clamp-2 leading-snug"
                      >
                        {p.title}
                      </Link>
                      <div className="flex items-center gap-1 mt-1 mb-3 text-amber-500">
                        <span className="material-symbols-outlined text-sm select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                          star
                        </span>
                        <span className="font-bold text-xs text-[#002147]">{p.rating}</span>
                        <span className="text-[10px] text-on-surface-variant font-medium">(25+ terjual)</span>
                      </div>
                    </div>
                    <div>
                      <div className="text-base text-secondary font-extrabold mb-3">
                        {p.priceLabel}
                      </div>
                      <button
                        onClick={() =>
                          handleAddProduct({
                            id: p.id,
                            slug: p.slug,
                            title: p.title,
                            price: p.priceValue || 0,
                            image: p.image,
                            category: p.category
                          })
                        }
                        className="w-full py-2.5 bg-[#002147] hover:bg-[#000a1e] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer select-none shadow-sm"
                      >
                        <span className="material-symbols-outlined text-sm select-none">add_shopping_cart</span>
                        Beli Sekarang
                      </button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Supplementary Mock Products to complete the high-fidelity catalog from the Stitch mockup */}
              {databaseProducts.length < 3 &&
                customMockProducts.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-2xl border border-outline-variant/30 shadow-sm transition-all hover:shadow-md flex flex-col overflow-hidden text-left h-full group"
                  >
                    <div className="aspect-square bg-surface-container overflow-hidden relative shrink-0">
                      <Image
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        alt={p.title}
                        src={p.image}
                      />
                    </div>
                    <div className="p-4 grow flex flex-col justify-between">
                      <div>
                        <h4 className="font-headline-md text-sm font-extrabold text-[#002147] leading-snug line-clamp-2">
                          {p.title}
                        </h4>
                        <div className="flex items-center gap-1 mt-1 mb-3 text-amber-500">
                          <span className="material-symbols-outlined text-sm select-none" style={{ fontVariationSettings: "'FILL' 1" }}>
                            star
                          </span>
                          <span className="font-bold text-xs text-[#002147]">{p.rating}</span>
                          <span className="text-[10px] text-on-surface-variant font-medium">({p.salesCount} terjual)</span>
                        </div>
                      </div>
                      <div>
                        <div className="text-base text-secondary font-extrabold mb-3">
                          Rp {p.price.toLocaleString("id-ID")}
                        </div>
                        <button
                          onClick={() => handleAddProduct(p)}
                          className="w-full py-2.5 bg-[#002147] hover:bg-[#000a1e] text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer select-none shadow-sm"
                        >
                          <span className="material-symbols-outlined text-sm select-none">add_shopping_cart</span>
                          Beli Sekarang
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

            </div>
          </section>

          {/* SECTION: Industrial Reviews */}
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-outline-variant/30 text-left">
            <h2 className="font-headline-lg text-[#002147] font-black text-lg md:text-xl tracking-tight mb-6">
              Ulasan Mitra Industri
            </h2>
            <div className="space-y-6 divide-y divide-outline-variant/30">
              
              {vendor.reviews.map((r, idx) => (
                <div
                  key={idx}
                  className={`flex gap-4 text-left ${idx > 0 ? "pt-6" : ""}`}
                >
                  <div className="w-11 h-11 rounded-2xl bg-sky-100 shrink-0 flex items-center justify-center font-extrabold text-[#004c6b] text-xs">
                    {r.reviewerName.includes("PT") ? "PT" : r.reviewerName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="font-extrabold text-xs text-[#002147]">
                        {r.reviewerName}
                      </span>
                      <div className="flex text-amber-500">
                        {Array.from({ length: 5 }).map((_, sIdx) => (
                          <span
                            key={sIdx}
                            className="material-symbols-outlined text-xs select-none"
                            style={{ fontVariationSettings: `'FILL' ${sIdx < r.rating ? 1 : 0}` }}
                          >
                            star
                          </span>
                        ))}
                      </div>
                    </div>
                    <p className="text-on-surface-variant font-medium text-[11px] leading-relaxed italic">
                      &quot;{r.comment}&quot;
                    </p>
                  </div>
                </div>
              ))}

            </div>
          </section>

        </div>

      </div>
      
    </div>
  );
}
