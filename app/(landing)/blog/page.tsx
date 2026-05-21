"use client";

import { useState, useMemo } from "react";
import BlogHero from "@/components/blog/BlogHero";
import BlogSearch from "@/components/blog/BlogSearch";
import FeaturedArticle from "@/components/blog/FeaturedArticle";
import ArticleCard from "@/components/blog/ArticleCard";
import PopularArticles from "@/components/blog/PopularArticles";
import CategoryCloud from "@/components/blog/CategoryCloud";
import NewsletterBox from "@/components/blog/NewsletterBox";

import { BLOG_ARTICLES, BLOG_CATEGORIES } from "@/lib/blog";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  // Get unique categories from articles
  const uniqueCategories = Array.from(
    new Set(BLOG_ARTICLES.map((article) => article.category))
  );

  // Filter articles based on category and search query
  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((article) => {
      const categoryMatch =
        selectedCategory === "Semua" || article.category === selectedCategory;
      const searchMatch =
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.author.toLowerCase().includes(searchQuery.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  // Get featured article (first in filtered list or with featured flag)
  const featuredArticle =
    filteredArticles.find((a) => a.featured) || filteredArticles[0];

  // Get regular articles (exclude featured)
  const regularArticles = filteredArticles.filter(
    (a) => a.id !== featuredArticle?.id
  );

  // Get popular articles (sorted by views)
  const popularArticles = [...BLOG_ARTICLES]
    .sort((a, b) => b.views - a.views)
    .slice(0, 5);

  return (
    <main className="min-h-screen bg-surface">
      <BlogHero />

      <BlogSearch
        categories={uniqueCategories}
        onSearch={setSearchQuery}
        onCategoryChange={setSelectedCategory}
        selectedCategory={selectedCategory}
      />

      {/* Featured Article */}
      {featuredArticle && <FeaturedArticle article={featuredArticle} />}

      {/* Main Content with Sidebar */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Articles Grid */}
          <div className="lg:col-span-2">
            {regularArticles.length > 0 ? (
              <>
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-8">
                  {selectedCategory === "Semua"
                    ? "Semua Artikel"
                    : `Artikel ${selectedCategory}`}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {regularArticles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-16">
                <span className="material-symbols-outlined text-6xl text-on-surface-variant/20 block mb-4">
                  article
                </span>
                <h3 className="text-xl font-semibold text-on-surface-variant mb-2">
                  Tidak ada artikel ditemukan
                </h3>
                <p className="text-on-surface-variant">
                  Coba ubah filter atau kategori untuk menemukan artikel lain.
                </p>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6 sticky top-32">
              <PopularArticles articles={popularArticles} />
              <CategoryCloud
                categories={BLOG_CATEGORIES}
                onCategorySelect={setSelectedCategory}
                selectedCategory={selectedCategory}
              />
              <NewsletterBox />
            </div>
          </div>
        </div>
      </div>

    </main>
  );
}
