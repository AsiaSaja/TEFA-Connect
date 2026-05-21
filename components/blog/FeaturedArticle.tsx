import Link from "next/link";
import Image from "next/image";
import { BlogArticle } from "@/lib/blog";

interface FeaturedArticleProps {
  article: BlogArticle;
}

export default function FeaturedArticle({ article }: FeaturedArticleProps) {
  return (
    <Link href={`/blog/${article.slug}`}>
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-8 md:py-12 cursor-pointer group">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center bg-surface-container-high rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-300">
          {/* Image */}
          <div className="relative h-64 md:h-96 bg-gradient-to-br from-secondary/30 to-tertiary/30 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-60" />
            <Image
              src={article.image}
              alt={article.title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                img.style.display = "none";
              }}
            />
          </div>

          {/* Content */}
          <div className="p-6 md:p-8 flex flex-col justify-between h-64 md:h-96">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-secondary/20 text-secondary rounded-full text-xs font-bold uppercase">
                  {article.category}
                </span>
                <span className="text-on-surface-variant text-xs font-medium">
                  {article.date} • {article.readTime} menit baca
                </span>
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-primary mb-3 line-clamp-3 group-hover:text-secondary transition-colors">
                {article.title}
              </h2>

              <p className="text-on-surface-variant text-sm md:text-base line-clamp-2 mb-4">
                {article.excerpt}
              </p>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-xs text-on-surface-variant">
                <span className="font-semibold">{article.author}</span> • {article.views.toLocaleString()} views
              </div>
              <span className="material-symbols-outlined text-secondary group-hover:translate-x-2 transition-transform">
                arrow_forward
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
