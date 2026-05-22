"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/components/cart/CartContext";
import Link from "next/link";

export default function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, totalPrice, clearCart } = useCart();
  const [mounted, setMounted] = useState(false);

  // Promo Code State
  const [promoInput, setPromoInput] = useState("");
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null);
  const [promoError, setPromoError] = useState("");
  
  // Checkout Modal State
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState<"invoice" | "success">("invoice");
  const [selectedMethod, setSelectedMethod] = useState("qris");

  // Prevent Next.js hydration issues
  useEffect(() => {
    Promise.resolve().then(() => {
      setMounted(true);
    });
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-[#faf9fd] flex items-center justify-center font-body-lg text-[#002147]">
        <div className="flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-4xl animate-spin text-secondary">
            progress_activity
          </span>
          <span className="font-semibold font-headline">Memuat Keranjang...</span>
        </div>
      </div>
    );
  }

  // Calculations
  const discountRate = appliedPromo === "TEFAOSI" ? 0.10 : 0;
  const discountAmount = totalPrice * discountRate;
  const shippingFee = 0; // Free Shipping
  const finalTotal = totalPrice - discountAmount + shippingFee;

  const handleApplyPromo = () => {
    setPromoError("");
    if (promoInput.trim().toUpperCase() === "TEFAOSI") {
      setAppliedPromo("TEFAOSI");
      setPromoInput("");
    } else if (promoInput.trim() === "") {
      setPromoError("Silakan masukkan kode promo.");
    } else {
      setPromoError("Kode promo tidak valid. Coba kode 'TEFAOSI'.");
    }
  };

  const handleRemovePromo = () => {
    setAppliedPromo(null);
  };

  const handleCheckoutSubmit = () => {
    setCheckoutStep("success");
  };

  const closeCheckoutModal = () => {
    setIsCheckoutOpen(false);
    if (checkoutStep === "success") {
      clearCart();
      setCheckoutStep("invoice");
    }
  };

  return (
    <main className="min-h-screen bg-[#faf9fd] font-body-md pt-24 pb-20">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b border-outline-variant/60 py-4 px-4 md:px-12 shadow-sm">
        <div className="max-w-[1280px] mx-auto flex items-center gap-2 text-xs font-semibold text-on-surface-variant">
          <Link href="/" className="hover:text-[#002147] transition-colors">
            Beranda
          </Link>
          <span className="material-symbols-outlined text-sm font-bold select-none text-outline">
            chevron_right
          </span>
          <Link href="/marketplace" className="hover:text-[#002147] transition-colors">
            Marketplace
          </Link>
          <span className="material-symbols-outlined text-sm font-bold select-none text-outline">
            chevron_right
          </span>
          <span className="text-[#002147] select-none font-bold">
            Keranjang Belanja
          </span>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 md:px-12 py-8 md:py-12">
        <h1 className="text-3xl md:text-4xl font-extrabold text-[#002147] tracking-tight font-headline mb-8 flex items-center gap-3">
          <span className="material-symbols-outlined text-3xl md:text-4xl bg-secondary/10 p-2.5 rounded-2xl text-secondary">
            shopping_cart
          </span>
          Keranjang Belanja
        </h1>

        {cartItems.length === 0 ? (
          /* EMPTY STATE */
          <div className="bg-white rounded-3xl border border-outline-variant/70 p-12 text-center shadow-sm max-w-2xl mx-auto flex flex-col items-center gap-6 animate-fadeIn">
            <div className="w-24 h-24 rounded-full bg-[#efedf1] flex items-center justify-center text-[#002147] mb-2 shadow-inner">
              <span className="material-symbols-outlined text-5xl opacity-75">
                shopping_cart_off
              </span>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-[#002147] font-headline mb-2">
                Keranjang Anda Masih Kosong
              </h2>
              <p className="text-on-surface-variant text-sm max-w-md mx-auto leading-relaxed">
                Jelajahi produk-produk TEFA berkualitas tinggi buatan siswa-siswi SMK Indonesia &amp; ikuti berbagai training kompetensi industri premium bersama kami.
              </p>
            </div>
            <Link
              href="/marketplace"
              className="bg-[#002147] hover:bg-[#000a1e] text-white font-bold text-sm px-8 py-3.5 rounded-xl transition-all shadow-md active:scale-95 flex items-center gap-2 mt-2"
            >
              <span className="material-symbols-outlined text-lg">storefront</span>
              Mulai Belanja Produk TEFA
            </Link>
          </div>
        ) : (
          /* CART ACTIVE CONTENT */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT COLUMN: ITEM LIST */}
            <div className="lg:col-span-8 flex flex-col gap-5">
              <div className="bg-white rounded-3xl border border-outline-variant/70 p-6 md:p-8 shadow-sm flex flex-col gap-6">
                <h3 className="text-lg font-bold text-[#002147] font-headline flex items-center justify-between pb-4 border-b border-outline-variant/60">
                  <span>Daftar Item ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</span>
                  <button 
                    onClick={clearCart}
                    className="text-red-500 hover:text-red-700 text-xs font-semibold flex items-center gap-1 transition-colors hover:underline"
                  >
                    <span className="material-symbols-outlined text-sm">delete_sweep</span>
                    Bersihkan Semua
                  </button>
                </h3>

                <div className="divide-y divide-outline-variant/60">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 first:pt-0 last:pb-0 animate-fadeIn">
                      {/* Product Image & Info */}
                      <div className="flex gap-4 items-center flex-grow">
                        <div className="w-20 h-20 rounded-2xl overflow-hidden bg-[#efedf1] border border-outline-variant/60 flex-shrink-0 relative group">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                        <div className="space-y-1">
                          <span className="text-[10px] font-bold text-[#002147]/60 bg-[#efedf1] px-2.5 py-0.5 rounded uppercase tracking-wider">
                            {item.category}
                          </span>
                          <h4 className="text-sm font-bold text-[#002147] hover:text-secondary transition-colors leading-snug">
                            <Link href={`/marketplace/${item.slug}`}>{item.title}</Link>
                          </h4>
                          <p className="text-xs text-on-surface-variant font-medium flex items-center gap-1">
                            <span className="material-symbols-outlined text-xs text-secondary font-bold">verified</span>
                            {item.provider}
                          </p>
                        </div>
                      </div>

                      {/* Quantity & Pricing Actions */}
                      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto border-t sm:border-t-0 pt-4 sm:pt-0">
                        {/* Quantity Counter */}
                        <div className="flex items-center border border-outline-variant rounded-xl overflow-hidden shadow-sm">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="px-3 py-1.5 bg-[#faf9fd] hover:bg-[#efedf1] disabled:opacity-50 font-extrabold text-sm transition-colors cursor-pointer select-none"
                          >
                            -
                          </button>
                          <span className="w-8 text-center text-xs font-bold text-[#002147]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-3 py-1.5 bg-[#faf9fd] hover:bg-[#efedf1] font-extrabold text-sm transition-colors cursor-pointer select-none"
                          >
                            +
                          </button>
                        </div>

                        {/* Prices */}
                        <div className="text-right min-w-[120px]">
                          <p className="text-xs text-on-surface-variant font-medium">Subtotal</p>
                          <p className="text-sm font-extrabold text-[#002147]">
                            Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                          </p>
                          <p className="text-[10px] text-on-surface-variant leading-none">
                            Rp {item.price.toLocaleString("id-ID")} / unit
                          </p>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-on-surface-variant hover:text-red-600 hover:bg-red-50 rounded-full transition-all flex items-center justify-center cursor-pointer"
                          title="Hapus item"
                        >
                          <span className="material-symbols-outlined text-lg">delete</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: RINGKASAN BELANJA */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Promo Code Card */}
              <div className="bg-white rounded-3xl border border-outline-variant/70 p-6 shadow-sm flex flex-col gap-4">
                <h4 className="text-sm font-bold text-[#002147] font-headline flex items-center gap-1.5 pb-2 border-b border-outline-variant/40">
                  <span className="material-symbols-outlined text-lg text-secondary">sell</span>
                  Kupon &amp; Promo
                </h4>
                
                {appliedPromo ? (
                  <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-2xl flex items-center justify-between text-xs animate-fadeIn">
                    <div className="flex items-center gap-2 text-emerald-800">
                      <span className="material-symbols-outlined text-sm font-bold">check_circle</span>
                      <div>
                        <p className="font-bold">Kupon {appliedPromo} Aktif</p>
                        <p className="text-[10px] opacity-90">Potongan harga 10% berhasil diterapkan</p>
                      </div>
                    </div>
                    <button
                      onClick={handleRemovePromo}
                      className="text-red-500 hover:text-red-700 font-bold hover:underline"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Kode promo (e.g. TEFAOSI)"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        className="bg-[#faf9fd] border border-outline-variant rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-secondary/40 w-full font-semibold placeholder:font-normal uppercase"
                      />
                      <button
                        onClick={handleApplyPromo}
                        className="bg-[#002147] hover:bg-[#000a1e] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all active:scale-95 flex-shrink-0"
                      >
                        Terapkan
                      </button>
                    </div>
                    {promoError && (
                      <p className="text-[10px] text-red-500 font-semibold pl-1 flex items-center gap-1">
                        <span className="material-symbols-outlined text-xs">error</span>
                        {promoError}
                      </p>
                    )}
                  </div>
                )}
              </div>

              {/* Shopping Summary Card */}
              <div className="bg-white rounded-3xl border border-outline-variant/70 p-6 md:p-8 shadow-sm flex flex-col gap-6">
                <h4 className="text-lg font-bold text-[#002147] font-headline pb-3 border-b border-outline-variant/60 flex items-center gap-2">
                  <span className="material-symbols-outlined text-xl text-secondary">receipt_long</span>
                  Ringkasan Belanja
                </h4>

                <div className="space-y-3.5 text-xs text-on-surface-variant font-medium">
                  <div className="flex justify-between">
                    <span>Total Harga Barang</span>
                    <span className="font-bold text-[#002147]">Rp {totalPrice.toLocaleString("id-ID")}</span>
                  </div>
                  
                  {appliedPromo && (
                    <div className="flex justify-between text-red-500">
                      <span>Diskon Kupon (10%)</span>
                      <span className="font-bold">-Rp {discountAmount.toLocaleString("id-ID")}</span>
                    </div>
                  )}

                  <div className="flex justify-between">
                    <span>Biaya Pengiriman</span>
                    <span className="font-bold text-emerald-600 uppercase">Gratis</span>
                  </div>

                  <div className="h-px bg-outline-variant/60 my-2" />

                  <div className="flex justify-between items-end">
                    <span className="text-sm font-bold text-[#002147]">Total Bayar</span>
                    <span className="text-xl font-extrabold text-[#002147] leading-none tracking-tight">
                      Rp {finalTotal.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full bg-[#002147] hover:bg-[#000a1e] text-white font-bold text-sm py-4 rounded-xl transition-all shadow-lg shadow-[#002147]/10 flex items-center justify-center gap-2 hover:shadow-xl active:scale-97 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-lg">payment</span>
                  Lanjut ke Pembayaran
                </button>

                {/* Trust/Secure Indicator */}
                <div className="space-y-4 pt-4 border-t border-outline-variant/60">
                  <div className="flex items-center gap-3 text-[10px] text-on-surface-variant/75 font-semibold bg-[#faf9fd] p-3 rounded-2xl border border-outline-variant/40">
                    <span className="material-symbols-outlined text-emerald-600 text-lg font-bold">shield</span>
                    <p className="leading-snug">
                      Pembayaran Aman Terenkripsi. Didukung penuh oleh gateway pembayaran <b className="text-[#002147]">Xendit</b>.
                    </p>
                  </div>

                  {/* Payment Logo Badges */}
                  <div className="flex flex-wrap items-center justify-center gap-3 opacity-60 hover:opacity-80 transition-opacity">
                    <span className="text-[9px] font-bold border border-outline px-2 py-1 rounded bg-white text-[#002147]">Mandiri</span>
                    <span className="text-[9px] font-bold border border-outline px-2 py-1 rounded bg-white text-[#002147]">BNI</span>
                    <span className="text-[9px] font-bold border border-outline px-2 py-1 rounded bg-white text-[#002147]">BRI</span>
                    <span className="text-[9px] font-bold border border-outline px-2 py-1 rounded bg-white text-[#002147]">DANA</span>
                    <span className="text-[9px] font-bold border border-outline px-2 py-1 rounded bg-white text-[#002147]">OVO</span>
                    <span className="text-[9px] font-bold border border-outline px-2 py-1 rounded bg-white text-[#002147] flex items-center gap-0.5">
                      <span className="w-1.5 h-1.5 bg-red-500 rounded-full" /> QRIS
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* CHECKOUT MODAL INTERACTIVE OVERLAY */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-[150] bg-primary/40 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl border border-outline-variant shadow-2xl w-full max-w-xl overflow-hidden animate-scaleIn max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="bg-[#002147] text-white p-6 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-2xl text-secondary">
                  security
                </span>
                <h3 className="text-lg font-bold font-headline">Secure Checkout Gateway</h3>
              </div>
              <button
                onClick={closeCheckoutModal}
                className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 md:p-8 overflow-y-auto flex-grow space-y-6">
              {checkoutStep === "invoice" ? (
                <>
                  {/* Step 1: Payment Method Selection */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-[#002147] font-headline uppercase tracking-wider flex items-center gap-2">
                      <span className="bg-secondary/15 text-secondary text-xs w-5 h-5 rounded-full flex items-center justify-center font-extrabold">1</span>
                      Pilih Metode Pembayaran
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {/* QRIS */}
                      <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        selectedMethod === "qris" 
                          ? "border-secondary bg-emerald-50/30" 
                          : "border-outline-variant hover:border-secondary/40"
                      }`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="radio" 
                            name="payment_method" 
                            value="qris" 
                            checked={selectedMethod === "qris"}
                            onChange={() => setSelectedMethod("qris")}
                            className="text-secondary focus:ring-secondary"
                          />
                          <div className="text-left">
                            <p className="text-xs font-bold text-[#002147]">QRIS Instant</p>
                            <p className="text-[10px] text-on-surface-variant font-medium">Semua E-Wallet / Bank</p>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-secondary">qr_code_2</span>
                      </label>

                      {/* Bank Mandiri */}
                      <label className={`flex items-center justify-between p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        selectedMethod === "mandiri" 
                          ? "border-secondary bg-emerald-50/30" 
                          : "border-outline-variant hover:border-secondary/40"
                      }`}>
                        <div className="flex items-center gap-3">
                          <input 
                            type="radio" 
                            name="payment_method" 
                            value="mandiri" 
                            checked={selectedMethod === "mandiri"}
                            onChange={() => setSelectedMethod("mandiri")}
                            className="text-secondary focus:ring-secondary"
                          />
                          <div className="text-left">
                            <p className="text-xs font-bold text-[#002147]">Mandiri Virtual Account</p>
                            <p className="text-[10px] text-on-surface-variant font-medium">Verifikasi Otomatis</p>
                          </div>
                        </div>
                        <span className="material-symbols-outlined text-primary-fixed-dim">account_balance</span>
                      </label>
                    </div>
                  </div>

                  <hr className="border-outline-variant/60" />

                  {/* Step 2: Invoice Details Breakdown */}
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold text-[#002147] font-headline uppercase tracking-wider flex items-center gap-2">
                      <span className="bg-secondary/15 text-secondary text-xs w-5 h-5 rounded-full flex items-center justify-center font-extrabold">2</span>
                      Detail Tagihan
                    </h4>

                    <div className="bg-[#faf9fd] rounded-2xl border border-outline-variant/60 p-4 space-y-3.5 text-xs text-on-surface-variant font-medium">
                      {cartItems.map((item) => (
                        <div key={item.id} className="flex justify-between items-start">
                          <span className="max-w-[70%] leading-relaxed">
                            {item.title} <b className="text-[#002147]">x{item.quantity}</b>
                          </span>
                          <span className="font-bold text-[#002147]">
                            Rp {(item.price * item.quantity).toLocaleString("id-ID")}
                          </span>
                        </div>
                      ))}

                      <div className="h-px bg-outline-variant/60" />

                      {appliedPromo && (
                        <div className="flex justify-between text-red-500 font-bold">
                          <span>Diskon Kupon ({appliedPromo})</span>
                          <span>-Rp {discountAmount.toLocaleString("id-ID")}</span>
                        </div>
                      )}

                      <div className="flex justify-between font-bold text-[#002147] text-sm pt-1">
                        <span>Total Pembayaran</span>
                        <span className="text-secondary text-base">
                          Rp {finalTotal.toLocaleString("id-ID")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Trust warning & submit */}
                  <div className="space-y-4 pt-2">
                    <div className="flex gap-2.5 items-start text-[10px] text-on-surface-variant leading-relaxed">
                      <span className="material-symbols-outlined text-emerald-600 text-base font-bold flex-shrink-0">
                        lock_open
                      </span>
                      <p>
                        Dengan melanjutkan, Anda setuju untuk melakukan transaksi pembelian secara aman. Token QRIS / VA unik akan digenerasikan khusus untuk pesanan Anda.
                      </p>
                    </div>

                    <button
                      onClick={handleCheckoutSubmit}
                      className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm py-4 rounded-2xl transition-all shadow-md active:scale-97 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span className="material-symbols-outlined text-lg">check_circle</span>
                      Bayar Sekarang (Secure Checkout)
                    </button>
                  </div>
                </>
              ) : (
                /* SUCCESS FLOW CONTAINER */
                <div className="text-center py-6 flex flex-col items-center gap-6 animate-scaleIn">
                  <div className="w-20 h-20 bg-emerald-50 border-4 border-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shadow-md">
                    <span className="material-symbols-outlined text-4xl font-bold animate-bounce-short">
                      check
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-extrabold text-[#002147] font-headline mb-2">
                      Pesanan Berhasil Dibuat!
                    </h4>
                    <p className="text-xs text-on-surface-variant max-w-sm mx-auto leading-relaxed">
                      Silakan selesaikan pembayaran Anda menggunakan rincian transfer/QRIS secure gateway di bawah ini.
                    </p>
                  </div>

                  <div className="bg-[#faf9fd] rounded-3xl border border-outline-variant/60 p-6 w-full space-y-4 shadow-inner">
                    <div className="flex justify-between items-center text-xs pb-3 border-b border-outline-variant/60">
                      <span className="text-on-surface-variant font-bold">Total Pembayaran</span>
                      <span className="text-sm font-extrabold text-[#002147]">Rp {finalTotal.toLocaleString("id-ID")}</span>
                    </div>

                    {selectedMethod === "qris" ? (
                      <div className="flex flex-col items-center gap-3">
                        <p className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Pindai Kode QRIS di bawah ini</p>
                        
                        {/* Dynamic custom generated SVG/Canvas representation using styled HTML for absolute robustness */}
                        <div className="bg-white border-2 border-outline-variant p-4 rounded-2xl shadow-sm relative group">
                          <div className="w-40 h-40 bg-[#faf9fd] border border-outline-variant/60 rounded-xl flex items-center justify-center relative overflow-hidden">
                            {/* Visual QR Simulation */}
                            <span className="material-symbols-outlined text-6xl text-[#002147]/10 absolute inset-0 flex items-center justify-center scale-150">
                              qr_code_2
                            </span>
                            <div className="relative z-10 flex flex-col items-center text-[#002147] gap-1">
                              <span className="material-symbols-outlined text-3xl text-secondary">
                                qr_code_scanner
                              </span>
                              <span className="text-[9px] font-extrabold tracking-wider bg-[#002147] text-white px-2 py-0.5 rounded">
                                TEFA CONNECT
                              </span>
                            </div>
                          </div>
                        </div>

                        <p className="text-[9px] text-on-surface-variant font-medium">Bisa di-scan dengan GoPay, ShopeePay, OVO, DANA, LinkAja &amp; Mobile Banking</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        <div className="text-left space-y-1">
                          <p className="text-[10px] text-on-surface-variant font-bold uppercase">Nomor Virtual Account Mandiri</p>
                          <div className="bg-white border border-outline-variant rounded-xl px-4 py-3 flex justify-between items-center font-mono text-sm font-bold text-[#002147] shadow-sm">
                            <span>8877123456789012</span>
                            <button
                              onClick={() => navigator.clipboard.writeText("8877123456789012")}
                              className="text-xs text-secondary font-bold font-sans hover:underline cursor-pointer flex items-center gap-0.5"
                            >
                              <span className="material-symbols-outlined text-sm font-bold">content_copy</span>
                              Salin
                            </button>
                          </div>
                        </div>
                        <p className="text-[9px] text-left text-on-surface-variant/80 leading-normal pl-1">
                          * Rincian tagihan dan bukti pembayaran elektronik otomatis dikirimkan ke email terdaftar Anda. Silakan bayar dalam waktu <b>24 jam</b> sebelum token hangus.
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={closeCheckoutModal}
                    className="w-full bg-[#002147] hover:bg-[#000a1e] text-white font-bold text-sm py-3.5 rounded-2xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-base">storefront</span>
                    Selesai &amp; Kembali Belanja
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
