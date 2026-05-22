'use client';

interface OrderFiltersProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  statusFilter: string;
  setStatusFilter: (val: string) => void;
  paymentFilter: string;
  setPaymentFilter: (val: string) => void;
  productFilter: string;
  setProductFilter: (val: string) => void;
}

export default function OrderFilters({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  paymentFilter,
  setPaymentFilter,
  productFilter,
  setProductFilter,
}: OrderFiltersProps) {

  const handleDatePicker = () => {
    alert("Pilihan pemilih tanggal (Date Picker) sedang disimulasikan...");
  };

  return (
    <div className="bg-white p-4 rounded-xl border border-outline-variant mb-6 flex flex-wrap items-center gap-4 transition-all hover:shadow-xs">
      {/* Search Input */}
      <div className="flex-1 min-w-[240px] relative">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px] pointer-events-none">
          search
        </span>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Cari nomor pesanan atau pembeli..."
          className="w-full pl-10 pr-4 py-2.5 text-sm bg-surface border border-outline-variant rounded-lg focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-primary font-medium"
        />
      </div>

      {/* Order Status Selector */}
      <div className="relative">
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="bg-surface border border-outline-variant rounded-lg pl-4 pr-10 py-2.5 text-sm text-on-surface-variant outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary cursor-pointer appearance-none font-semibold"
        >
          <option value="ALL">Semua Status Pesanan</option>
          <option value="NEW">Baru</option>
          <option value="PROCESSING">Diproses</option>
          <option value="SHIPPED">Dikirim</option>
          <option value="COMPLETED">Selesai</option>
          <option value="CANCELLED">Dibatalkan</option>
        </select>
        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">
          arrow_drop_down
        </span>
      </div>

      {/* Payment Status Selector */}
      <div className="relative">
        <select
          value={paymentFilter}
          onChange={(e) => setPaymentFilter(e.target.value)}
          className="bg-surface border border-outline-variant rounded-lg pl-4 pr-10 py-2.5 text-sm text-on-surface-variant outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary cursor-pointer appearance-none font-semibold"
        >
          <option value="ALL">Status Pembayaran</option>
          <option value="PAID">Sudah Bayar</option>
          <option value="UNPAID">Belum Bayar</option>
        </select>
        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">
          arrow_drop_down
        </span>
      </div>

      {/* Product Selector */}
      <div className="relative">
        <select
          value={productFilter}
          onChange={(e) => setProductFilter(e.target.value)}
          className="bg-surface border border-outline-variant rounded-lg pl-4 pr-10 py-2.5 text-sm text-on-surface-variant outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary cursor-pointer appearance-none font-semibold"
        >
          <option value="ALL">Semua Produk</option>
          <option value="Meja Belajar Ergonomis">Meja Belajar Ergonomis</option>
          <option value="IoT Smart Hydroponic Kit">IoT Smart Hydroponic Kit</option>
          <option value="Seragam Kerja Custom">Seragam Kerja Custom</option>
        </select>
        <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-outline pointer-events-none text-[20px]">
          arrow_drop_down
        </span>
      </div>

      {/* Date Picker Trigger Button */}
      <button 
        type="button"
        onClick={handleDatePicker}
        className="px-4 py-2.5 border border-outline rounded-lg font-label-md text-label-md text-on-surface-variant flex items-center gap-2 hover:bg-surface-container-low active:scale-95 transition-all cursor-pointer font-semibold"
      >
        <span className="material-symbols-outlined text-[18px]">calendar_today</span>
        Pilih Tanggal
      </button>
    </div>
  );
}
