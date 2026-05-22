"use client";

import { useState, useCallback } from "react";
import { useCart } from "@/components/cart/CartContext";
import { useRouter } from "next/navigation";
import { DEFAULTS, CONTACT_INFO } from "@/lib/config";
import { validateQuantity } from "@/lib/validation";

interface ProductDetailsInfoProps {
  product: {
    id: number;
    title: string;
    category: string;
    provider: string;
    rating: number;
    priceLabel: string;
    priceValue: number | null;
    stockStatus: string;
    stockCount?: number;
    slug: string;
    image: string;
  };
}

export default function ProductDetailsInfo({ product }: ProductDetailsInfoProps) {
  const stockLimit = product.stockCount || DEFAULTS.STOCK_LIMIT;
  const [quantity, setQuantity] = useState<number>(DEFAULTS.QUANTITY);
  const { addToCart } = useCart();
  const router = useRouter();
  const [isAdded, setIsAdded] = useState(false);

  const handleQuantityChange = useCallback((newQuantity: number) => {
    const { quantity: validatedQty } = validateQuantity(newQuantity, stockLimit);
    setQuantity(validatedQty);
  }, [stockLimit]);

  const increment = () => handleQuantityChange(quantity + 1);
  const decrement = () => handleQuantityChange(quantity - 1);

  // Shared cart addition logic
  const addProductToCart = useCallback((): boolean => {
    if (!product.priceValue) {
      console.error("Product price is undefined");
      return false;
    }

    const success = addToCart({
      id: product.slug,
      slug: product.slug,
      title: product.title,
      price: product.priceValue,
      image: product.image || DEFAULTS.PRODUCT_IMAGE,
      provider: product.provider,
      category: product.category,
      type: "product",
      quantity: quantity
    });

    return success;
  }, [product, quantity, addToCart]);

  const handleAddToCart = useCallback(() => {
    if (addProductToCart()) {
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 3000);
    }
  }, [addProductToCart]);

  const handleBuyNow = useCallback(() => {
    if (addProductToCart()) {
      router.push("/cart");
    }
  }, [addProductToCart, router]);

  const waText = `Halo TEFA Connect, saya tertarik dengan produk *${product.title}* dari *${product.provider}* sebanyak ${quantity} unit. Apakah masih tersedia?`;
  const waLink = `https://wa.me/${CONTACT_INFO.WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`;

  return (
    <div className="flex flex-col gap-6 bg-white p-6 md:p-8 rounded-2xl border border-outline-variant shadow-sm relative">
      {/* Toast Notification */}
      {isAdded && (
        <div className="fixed bottom-6 right-6 z-100 bg-white border-l-4 border-emerald-500 shadow-xl py-3.5 px-5 rounded-r-xl flex items-center gap-3 animate-slideIn">
          <span className="material-symbols-outlined text-emerald-500 font-bold">check_circle</span>
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-[#002147]">Berhasil Ditambahkan!</span>
            <span className="text-[10px] text-on-surface-variant font-medium">
              {product.title} ({quantity}x) dimasukkan ke keranjang belanja.
            </span>
          </div>
        </div>
      )}

      {/* Category & Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="bg-[#efedf1] text-[#002147] text-xs font-bold px-3 py-1.5 rounded-lg uppercase tracking-wide">
          {product.category}
        </span>
        <div className="flex items-center gap-1.5 bg-green-50 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full">
          <span className="material-symbols-outlined text-sm font-bold">verified</span>
          Fisik Produk
        </div>
      </div>

      {/* Title & Provider */}
      <div>
        <h1 className="font-display-lg text-headline-lg font-bold text-[#002147] leading-tight mb-2">
          {product.title}
        </h1>
        <p className="text-secondary font-semibold text-sm hover:underline cursor-pointer">
          {product.provider}
        </p>
      </div>

      {/* Ratings & Stock Status */}
      <div className="flex items-center gap-6 py-3 border-y border-outline-variant/60">
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-yellow-500" style={{ fontVariationSettings: "'FILL' 1" }}>
            star
          </span>
          <span className="font-bold text-sm text-on-surface">
            {product.rating}
          </span>
          <span className="text-xs text-on-surface-variant">
            (48 Ulasan)
          </span>
        </div>
        <div className="w-px h-4 bg-outline-variant" />
        <div className="flex items-center gap-2">
          <span className={`w-2.5 h-2.5 rounded-full ${stockLimit > 0 ? "bg-emerald-500 animate-pulse" : "bg-red-500"}`} />
          <span className="text-xs font-semibold text-on-surface-variant">
            {product.stockStatus} ({stockLimit} unit)
          </span>
        </div>
      </div>

      {/* Price Section */}
      <div className="py-2">
        <p className="text-xs text-on-surface-variant mb-1">Harga Terbaik</p>
        <h2 className="text-3xl font-extrabold text-[#002147] tracking-tight">
          {product.priceLabel}
        </h2>
      </div>

      {/* Quantity Selector */}
      <div>
        <label className="block text-xs font-bold text-on-surface-variant uppercase tracking-wider mb-2">
          Jumlah Pembelian
        </label>
        <div className="flex items-center gap-3">
          <div className="flex items-center border border-outline-variant rounded-xl overflow-hidden shadow-sm">
            <button
              onClick={decrement}
              disabled={quantity <= 1}
              className="px-4 py-2 bg-surface-container hover:bg-outline-variant/40 disabled:opacity-50 text-lg font-bold transition-colors cursor-pointer select-none"
            >
              -
            </button>
            <span className="w-12 text-center text-sm font-bold text-on-surface">
              {quantity}
            </span>
            <button
              onClick={increment}
              disabled={quantity >= stockLimit}
              className="px-4 py-2 bg-surface-container hover:bg-outline-variant/40 disabled:opacity-50 text-lg font-bold transition-colors cursor-pointer select-none"
            >
              +
            </button>
          </div>
          <span className="text-xs text-on-surface-variant">
            Subtotal: <b className="text-on-surface">Rp {product.priceValue ? (product.priceValue * quantity).toLocaleString("id-ID") : "-"}</b>
          </span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3 mt-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleAddToCart}
            className="py-3.5 border-2 border-[#002147] text-[#002147] hover:bg-[#002147]/5 font-bold text-sm rounded-xl transition-all active:scale-97 cursor-pointer"
          >
            Tambah Keranjang
          </button>
          <button
            onClick={handleBuyNow}
            className="py-3.5 bg-[#002147] text-white hover:bg-[#000a1e] font-bold text-sm rounded-xl transition-all active:scale-97 cursor-pointer shadow-md shadow-[#002147]/10"
          >
            Beli Sekarang
          </button>
        </div>

        {/* WhatsApp Inquiry Button */}
        <a
          href={waLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm rounded-xl transition-all active:scale-97 shadow-md shadow-emerald-500/10"
        >
          <span className="material-symbols-outlined text-xl">chat</span>
          Tanya via WhatsApp
        </a>
      </div>
    </div>
  );
}
