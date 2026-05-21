"use client";

import Image from "next/image";

export default function MarketplaceHero() {
  const handleScrollToProducts = () => {
    const element = document.getElementById("featured-products");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative overflow-hidden hero-gradient text-on-primary py-24 px-4 md:px-margin-desktop md:flex items-center min-h-[600px] gap-gutter rounded-b-3xl shadow-xl">
      {/* Background visual highlight */}
      <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
        <div className="w-full h-full border-l-8 border-secondary-container transform -skew-x-12 translate-x-1/2"></div>
      </div>

      <div className="md:w-1/2 z-10 space-y-6">
        <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg leading-tight font-extrabold text-white">
          Produk Teaching Factory SMK
        </h1>
        <p className="font-body-lg text-body-md md:text-body-lg text-primary-fixed max-w-lg leading-relaxed opacity-90">
          Dukung karya siswa SMK melalui produk dan jasa TEFA yang siap masuk pasar industri nasional.
        </p>
        <div className="flex flex-wrap gap-4 pt-4">
          <button
            onClick={handleScrollToProducts}
            className="px-8 py-4 bg-[#22C55E] text-white rounded-xl font-headline-md text-body-lg md:text-headline-md font-bold hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-[#22C55E]/20"
          >
            Belanja Produk TEFA
          </button>
          <button
            onClick={() => {
              const element = document.getElementById("marketplace-cta");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }}
            className="px-8 py-4 bg-transparent border-2 border-primary-fixed text-primary-fixed rounded-xl font-headline-md text-body-lg md:text-headline-md font-semibold hover:bg-primary-fixed hover:text-primary active:scale-95 transition-all"
          >
            Daftarkan Produk Sekolah
          </button>
        </div>
      </div>

      <div className="md:w-1/2 mt-16 md:mt-0 relative flex justify-center items-center">
        {/* Main image rotating slightly */}
        <div className="aspect-video w-full rounded-3xl overflow-hidden shadow-2xl rotate-2 border-4 border-white/10 relative bg-surface-container">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDvFgO6pX85ahnPxR-sFEvWs-2tOxRxS54IDrqz3pxAM_4vvExjQAUyOe-de2cMLY1EGoq6x9PgzWgivwIceWl-io40-KbW7g9936Ay7XZKCo9QWhDR2t4D9sIloyEydZIu0fzKInPyznhTG8j2H2ztia3RgZ-Lw9zE4WggutrkuCq6rXf3itTEafjww9tX-48UhSdKuRlsdWjWTBHNxZdtsB5K91sBln9B-fNXChjbd6hCbnDYjnDNZ2EQRIP8-kbunb0paPkufY"
            alt="Vocational Students"
            width={600}
            height={400}
            className="w-full h-full object-cover"
            unoptimized
          />
        </div>

        {/* Small inset image rotating the other way */}
        <div className="absolute -bottom-8 -left-8 aspect-square w-44 rounded-2xl overflow-hidden border-4 border-white/20 shadow-2xl -rotate-6 hidden lg:block bg-surface-container">
          <Image
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVzzxHECSCB6l1XTrXvQyk58WZ7r4uZm6IJ4YOb0JKAg-6aEch3YmFU84EWZGtbqjnRtjAhpYHJL4TswQ03-tObOurYU38kRa5DH7oR3_K8-HXR1XnXz4eYwoY3EcKr6EBpo6XwM-WOlv1N0MV5mERNXFn-dpjyOJXgEXJQHzyvVO9_WIxFIlsBbbZpolPyqqf00SpjVaD9W2r_qYJobCe5HtK8Se4QiwZc-moURqNKH-9Kie9jy5aaYt911qr_dkrNPwPK9zcSdI"
            alt="Product Detail"
            width={200}
            height={200}
            className="w-full h-full object-cover"
            unoptimized
          />
        </div>
      </div>
    </section>
  );
}
