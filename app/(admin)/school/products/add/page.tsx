'use client';

import Link from "next/link";
import ProgressStepper from "@/components/admin/school/products/ProgressStepper";
import BasicInfoForm from "@/components/admin/school/products/BasicInfoForm";
import ProductMediaForm from "@/components/admin/school/products/ProductMediaForm";
import TefaInfoForm from "@/components/admin/school/products/TefaInfoForm";
import PricingStockForm from "@/components/admin/school/products/PricingStockForm";
import ShippingForm from "@/components/admin/school/products/ShippingForm";
import SEOMarketplaceForm from "@/components/admin/school/products/SEOMarketplaceForm";
import FormActions from "@/components/admin/school/products/FormActions";

export default function TambahProdukPage() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Sukses! Produk baru berhasil dibuat dan diajukan untuk publikasi.");
  };

  return (
    <div className="max-w-[1280px] mx-auto px-margin-desktop py-stack-lg animate-fade-in">
      {/* Header and Back Link */}
      <div className="flex items-center gap-4 mb-8">
        <Link 
          href="/school/products" 
          className="p-2 hover:bg-surface-container-high rounded-full transition-colors flex items-center justify-center border border-outline-variant/30 bg-white shadow-sm"
        >
          <span className="material-symbols-outlined text-primary text-[24px]">arrow_back</span>
        </Link>
        <div>
          <h2 className="font-headline-lg text-headline-lg text-primary font-bold">
            Tambah Produk Baru
          </h2>
          <p className="text-body-md text-on-surface-variant font-medium">
            Lengkapi data produk teaching factory sekolah Anda untuk mulai berjualan.
          </p>
        </div>
      </div>

      {/* Progress Indicator */}
      <ProgressStepper />

      {/* Main Form container */}
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-12 gap-gutter items-start">
          {/* Left Column: Core Product Details */}
          <div className="col-span-12 lg:col-span-8 space-y-gutter">
            <BasicInfoForm />
            <ProductMediaForm />
            <TefaInfoForm />
          </div>

          {/* Right Column: Inventory, Pricing, Logistical metadata */}
          <div className="col-span-12 lg:col-span-4 space-y-gutter lg:sticky lg:top-24">
            <PricingStockForm />
            <ShippingForm />
            <SEOMarketplaceForm />
          </div>
        </div>

        {/* Action controls footer */}
        <FormActions />
      </form>
    </div>
  );
}
