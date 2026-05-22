'use client';

export default function OrderHeader() {
  const handleExport = () => {
    alert("Mengekspor seluruh data pesanan ke file CSV...");
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-8">
      <div>
        <h2 className="font-headline-lg text-headline-lg text-primary font-bold">
          Pesanan Masuk
        </h2>
        <p className="font-body-md text-body-md text-on-surface-variant font-medium mt-1">
          Kelola pesanan produk dan jasa teaching factory sekolah Anda secara terpusat.
        </p>
      </div>
      
      <button 
        type="button"
        onClick={handleExport}
        className="px-6 py-2.5 bg-primary text-on-primary rounded-lg font-label-md text-label-md flex items-center justify-center gap-2 hover:bg-secondary active:scale-95 transition-all shadow-sm cursor-pointer self-start sm:self-auto"
      >
        <span className="material-symbols-outlined text-[20px]">download</span>
        Export CSV
      </button>
    </div>
  );
}
