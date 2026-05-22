export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter mb-stack-lg">
      {/* Total Produk TEFA */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/50 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-primary/5 rounded-lg">
            <span className="material-symbols-outlined text-primary">
              inventory_2
            </span>
          </div>
          <span className="text-caption font-bold text-secondary flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">
              trending_up
            </span>
            +2
          </span>
        </div>
        <p className="text-caption text-on-surface-variant uppercase font-semibold tracking-wider">
          Total Produk TEFA
        </p>
        <h3 className="font-display-lg text-[32px] text-primary mt-1">24</h3>
      </div>

      {/* Produk Aktif */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/50 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-secondary/10 rounded-lg text-secondary">
            <span className="material-symbols-outlined">check_circle</span>
          </div>
          <p className="text-caption text-on-surface-variant font-medium">
            83% Aktif
          </p>
        </div>
        <p className="text-caption text-on-surface-variant uppercase font-semibold tracking-wider">
          Produk Aktif
        </p>
        <h3 className="font-display-lg text-[32px] text-primary mt-1">20</h3>
      </div>

      {/* Pesanan Masuk — URGENT */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/50 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-16 h-16 bg-error/5 -mr-8 -mt-8 rounded-full" />
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-error/10 rounded-lg text-error">
            <span className="material-symbols-outlined">shopping_cart</span>
          </div>
          <span className="bg-error text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
            URGENT
          </span>
        </div>
        <p className="text-caption text-on-surface-variant uppercase font-semibold tracking-wider">
          Pesanan Masuk
        </p>
        <h3 className="font-display-lg text-[32px] text-primary mt-1">12</h3>
      </div>

      {/* Pesanan Diproses */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/50 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-secondary-container/20 rounded-lg text-on-secondary-container">
            <span className="material-symbols-outlined">sync</span>
          </div>
        </div>
        <p className="text-caption text-on-surface-variant uppercase font-semibold tracking-wider">
          Pesanan Diproses
        </p>
        <h3 className="font-display-lg text-[32px] text-primary mt-1">5</h3>
      </div>

      {/* Omzet Bulan Ini — Large Card */}
      <div className="bg-primary text-white p-6 rounded-xl shadow-lg lg:col-span-2">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-caption text-primary-fixed-dim uppercase font-semibold tracking-wider">
              Omzet Bulan Ini
            </p>
            <h3 className="font-display-lg text-[32px] text-white mt-1">
              Rp 15.500.000
            </h3>
          </div>
          <div className="bg-white/10 p-3 rounded-xl backdrop-blur-md">
            <span className="material-symbols-outlined text-white">
              payments
            </span>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-white/10 flex justify-between items-center">
          <div>
            <p className="text-caption text-primary-fixed-dim">
              Total Keseluruhan
            </p>
            <p className="font-bold text-headline-md">Rp 145.000.000</p>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-secondary text-white text-caption font-bold">
              Target: 85%
            </span>
          </div>
        </div>
      </div>

      {/* Rating Sekolah */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/50 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-orange-100 rounded-lg text-orange-600">
            <span className="material-symbols-outlined">star</span>
          </div>
          <div className="flex -space-x-2">
            <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white" />
            <div className="w-6 h-6 rounded-full bg-gray-300 border-2 border-white" />
          </div>
        </div>
        <p className="text-caption text-on-surface-variant uppercase font-semibold tracking-wider">
          Rating Sekolah
        </p>
        <h3 className="font-display-lg text-[32px] text-primary mt-1">
          4.8<span className="text-body-md text-on-surface-variant">/5.0</span>
        </h3>
      </div>

      {/* Inquiry Training */}
      <div className="bg-white p-6 rounded-xl border border-outline-variant/50 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between mb-4">
          <div className="p-2 bg-tertiary-fixed-dim/20 rounded-lg text-on-tertiary-container">
            <span className="material-symbols-outlined">forum</span>
          </div>
        </div>
        <p className="text-caption text-on-surface-variant uppercase font-semibold tracking-wider">
          Inquiry Training
        </p>
        <h3 className="font-display-lg text-[32px] text-primary mt-1">8</h3>
      </div>
    </div>
  );
}
