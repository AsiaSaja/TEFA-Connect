import Link from "next/link";
import { BlogArticle } from "@/lib/blog";

interface PopularArticlesProps {
  articles: BlogArticle[];
}

export default function PopularArticles({ articles }: PopularArticlesProps) {
  return (
    <div className="bg-surface-container-high rounded-xl p-6 md:p-8">
      <h3 className="text-xl font-bold text-primary mb-6 flex items-center gap-2">
        <span className="material-symbols-outlined text-secondary">trending_up</span>
        Artikel Populer
      </h3>

      <div className="space-y-4">
        {articles.slice(0, 5).map((article, index) => (
          <Link key={article.id} href={`/blog/${article.slug}`}>
            <div className="flex gap-3 pb-4 border-b border-outline-variant last:border-b-0 hover:opacity-80 transition-opacity cursor-pointer group">
              <div className="flex-shrink-0">
                <span className="flex items-center justify-center w-8 h-8 bg-secondary/20 text-secondary rounded-full font-bold text-sm">
                  {index + 1}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm text-primary line-clamp-2 group-hover:text-secondary transition-colors">
                  {article.title}
                </h4>
                <p className="text-xs text-on-surface-variant mt-1">
                  {article.views.toLocaleString()} views
                </p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
