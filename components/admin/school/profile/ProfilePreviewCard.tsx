import Image from "next/image";

export default function ProfilePreviewCard() {
  return (
    <div className="bg-white rounded-xl border border-outline-variant shadow-sm overflow-hidden">
      {/* Banner */}
      <div className="relative h-24 bg-primary-container">
        <Image
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOp0-giU4IIPdkbTyEL_9_Sa1DY2_rtfjXCoDF1g6IXkOUvvrCVwkl-Lz5dxiNvs3VzkWKhkHyh-GWS23P_G675xMvyrxkVEgmZABtQTMGmiepnpHqKyH8HrvJxAgRKgG9hmxBa5rauhSUdf3QrlPRSzOVfzJbK44FGYb8XQ9seHJlsiR5Ws65SzBgfovVoD9_KZ7aq_yltq8o5lHWfn6aX1iPcgsbS0ZdaYGoF4rDMY-9VjNJb-aUU6tNyF30qXgDM6OKL7WasUI"
          alt="School Banner"
          fill
          sizes="(max-width: 400px) 100vw, 400px"
          className="object-cover opacity-60"
        />
        {/* Logo */}
        <div className="absolute -bottom-8 left-6 w-16 h-16 bg-white rounded-lg p-1 shadow-md border border-outline-variant">
          <div className="w-full h-full bg-surface-container-high rounded flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-2xl">
              school
            </span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="pt-10 px-6 pb-6">
        <div className="flex items-center gap-2 mb-1">
          <h4 className="font-headline-md text-headline-md text-primary truncate">
            SMK Negeri 1 Surabaya
          </h4>
          <span
            className="material-symbols-outlined text-secondary text-lg"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            verified
          </span>
        </div>
        <div className="flex items-center text-on-surface-variant mb-4">
          <span className="material-symbols-outlined text-sm mr-1">
            location_on
          </span>
          <span className="text-xs">Surabaya, Jawa Timur</span>
        </div>

        {/* Tags */}
        <div className="mb-6">
          <p className="text-[10px] font-bold text-outline uppercase tracking-wider mb-2">
            Jurusan Unggulan
          </p>
          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 bg-secondary-fixed text-on-secondary-fixed-variant rounded-full text-[11px] font-semibold">
              Rekayasa Perangkat Lunak
            </span>
            <span className="px-3 py-1 bg-surface-container-high text-on-surface-variant rounded-full text-[11px] font-semibold">
              Multimedia
            </span>
          </div>
        </div>

        <button className="w-full py-2 bg-transparent border-2 border-secondary text-secondary font-bold rounded-lg hover:bg-secondary hover:text-white transition-all text-label-md">
          Lihat Produk
        </button>
      </div>

      {/* Footer */}
      <div className="bg-surface-container px-6 py-3 border-t border-outline-variant">
        <p className="text-[11px] text-on-surface-variant text-center">
          Pratinjau tampilan di Marketplace Publik
        </p>
      </div>
    </div>
  );
}
