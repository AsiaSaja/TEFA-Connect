"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import MarketplaceHero from "@/components/marketplace/MarketplaceHero";
import MarketplaceCategories from "@/components/marketplace/MarketplaceCategories";
import FeaturedProducts from "@/components/marketplace/FeaturedProducts";
import TefaStory from "@/components/marketplace/TefaStory";
import SchoolPartners from "@/components/marketplace/SchoolPartners";
import MarketplaceCTA from "@/components/marketplace/MarketplaceCTA";

export default function MarketplacePage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-background flex items-center justify-center font-body-lg text-primary">
        <div className="flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-4xl animate-spin text-secondary">
            progress_activity
          </span>
          <span>Memuat Marketplace...</span>
        </div>
      </div>
    }>
      <MarketplaceContent />
    </Suspense>
  );
}

function MarketplaceContent() {
  const searchParams = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  // Sync category filter from query parameters
  useEffect(() => {
    const categoryQuery = searchParams.get("category");
    if (categoryQuery) {
      Promise.resolve().then(() => {
        setActiveCategory(categoryQuery);
      });
    }
  }, [searchParams]);

  const handleCategorySelect = (category: string) => {
    setActiveCategory(category);
    // Smooth scroll to products section
    const productsSection = document.getElementById("featured-products");
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleClearCategory = () => {
    setActiveCategory(null);
  };

  return (
    <main className="min-h-screen bg-background font-body-md">
      <MarketplaceHero />
      <MarketplaceCategories onSelectCategory={handleCategorySelect} />
      <FeaturedProducts 
        activeCategory={activeCategory} 
        onClearCategory={handleClearCategory} 
      />
      <TefaStory />
      <SchoolPartners />
      <MarketplaceCTA />
    </main>
  );
}
