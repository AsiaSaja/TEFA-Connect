'use client';

export default function ProductFilters() {
  return (
    <div className="bg-white p-6 rounded-xl border border-outline-variant shadow-sm space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Search */}
        <div className="md:col-span-4 relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            search
          </span>
          <input
            type="text"
            placeholder="Cari nama produk, SKU, atau kategori..."
            className="w-full pl-10 pr-4 py-2.5 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary-container focus:border-secondary outline-none font-body-md text-body-md transition-all"
          />
        </div>

        {/* Category */}
        <div className="md:col-span-3">
          <select className="w-full px-4 py-2.5 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary-container outline-none font-body-md text-body-md cursor-pointer">
            <option value="">Semua Kategori</option>
            <option value="elektronika">Elektronika</option>
            <option value="otomotif">Otomotif</option>
            <option value="fashion">Tata Busana</option>
            <option value="it">Teknologi Informasi</option>
          </select>
        </div>

        {/* Approval Status */}
        <div className="md:col-span-3">
          <select className="w-full px-4 py-2.5 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary-container outline-none font-body-md text-body-md cursor-pointer">
            <option value="">Status Approval</option>
            <option value="aktif">Aktif</option>
            <option value="menunggu">Menunggu Approval</option>
            <option value="ditolak">Ditolak</option>
            <option value="draft">Draft</option>
            <option value="nonaktif">Nonaktif</option>
          </select>
        </div>

        {/* Stock Status */}
        <div className="md:col-span-2">
          <select className="w-full px-4 py-2.5 bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary-container outline-none font-body-md text-body-md cursor-pointer">
            <option value="">Status Stok</option>
            <option value="tersedia">Tersedia</option>
            <option value="hampir">Hampir Habis</option>
            <option value="habis">Habis</option>
          </select>
        </div>
      </div>
    </div>
  );
}
