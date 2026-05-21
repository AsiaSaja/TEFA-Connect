export default function BlogHero() {
  return (
    <div className="relative bg-gradient-to-r from-primary/20 to-secondary/20 overflow-hidden pt-20 md:pt-32 pb-16 md:pb-24">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl" />
      </div>
      
      <div className="relative max-w-5xl mx-auto px-4 md:px-8 text-center">
        <span className="inline-block px-4 py-1.5 bg-secondary/10 rounded-full text-secondary font-semibold text-xs md:text-sm mb-4">
          PUSAT PENGETAHUAN
        </span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary mb-4 leading-tight">
          Artikel & <span className="text-secondary">Insight</span>
        </h1>
        <p className="text-base md:text-lg text-on-surface-variant max-w-2xl mx-auto mb-8">
          Jelajahi panduan, tips, dan best practices dalam pendidikan vokasi, teknologi, dan pengembangan industri
        </p>
      </div>
    </div>
  );
}
