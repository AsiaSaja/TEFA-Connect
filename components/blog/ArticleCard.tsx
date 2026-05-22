import Link from "next/link";
import Image from "next/image";
import { BlogArticle } from "@/lib/blog";
import { DEFAULTS } from "@/lib/config";

interface ArticleCardProps {
  article: BlogArticle;
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <Link 
      href={`/blog/${article.slug}`}
      aria-label={`Baca artikel: ${article.title}`}
    >
      <div className="bg-surface-container-high rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group h-full">
        {/* Image */}
        <div className="relative h-48 bg-linear-to-br from-secondary/30 to-tertiary/30 overflow-hidden">
          <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-transparent opacity-60" />
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            onError={(e) => {
              const img = e.target as HTMLImageElement;
              console.warn(`Failed to load image for article: ${article.title}`);
              img.src = DEFAULTS.ARTICLE_IMAGE;
            }}
          />
        </div>

        {/* Content */}
        <div className="p-4 md:p-5 flex flex-col h-[calc(100%-12rem)]">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-0.5 bg-secondary/20 text-secondary rounded-full text-xs font-bold uppercase">
                {article.category}
              </span>
            </div>

            <h3 className="text-base md:text-lg font-bold text-primary mb-2 line-clamp-2 group-hover:text-secondary transition-colors">
              {article.title}
            </h3>

            <p className="text-on-surface-variant text-xs md:text-sm line-clamp-2 mb-3">
              {article.excerpt}
            </p>
          </div>

          <div className="border-t border-outline-variant pt-3">
            <div className="text-xs text-on-surface-variant">
              <div className="font-medium">{article.author}</div>
              <div className="text-on-surface-variant/60">{article.date}</div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
