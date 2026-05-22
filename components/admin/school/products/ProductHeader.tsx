import Link from "next/link";

export default function ProductHeader() {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-gutter">
      <div>
        <h2 className="font-headline-lg text-headline-lg text-primary font-bold">
          Produk TEFA
        </h2>
        <p className="font-body-lg text-body-lg text-on-surface-variant font-medium">
          Kelola produk dan jasa TEFA sekolah Anda.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2.5 border border-outline text-primary font-label-md text-label-md rounded-lg hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined text-[20px]">
            download
          </span>
          Export Data
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 border border-outline text-primary font-label-md text-label-md rounded-lg hover:bg-surface-container-high transition-colors">
          <span className="material-symbols-outlined text-[20px]">upload</span>
          Import Produk
        </button>
        <Link
          href="/school/products/add"
          className="flex items-center gap-2 px-6 py-2.5 bg-primary text-on-primary font-label-md text-label-md rounded-lg hover:bg-secondary transition-all shadow-md active:scale-95"
        >
          <span className="material-symbols-outlined text-[20px]">add</span>
          Tambah Produk
        </Link>
      </div>
    </div>
  );
}
