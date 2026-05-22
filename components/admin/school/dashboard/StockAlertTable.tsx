import Image from "next/image";

const lowStockProducts = [
  {
    name: "Meja Lab Vokasi",
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBGM39nmBKTM_hF5TVNkFjV28LOJqQeJ_HSg_RyraJX24ME14B9JAWvi30X_hBYrxOQolJWhs12iDYyjV_hWftEcPy9a3d-s3tbxK0_wYMhtrn0yMBTVdRK5Ve1nL2T6nh6k3kfCP7cc23rjECZrWAL1VP6UwrA-XvvlXkqqQdiIWlAbyBjlFM6kPct87S768MKESWV224hjKxT9UgSAl1sN0Y9lMRolcdAetsU26MszBp0kpUuIeifukKMQGCHjxv2wRaJt_7cKwU",
    stock: "2 Unit",
    price: "Rp 1.200.000",
    status: "LOW STOCK",
  },
];

export default function StockAlertTable() {
  return (
    <section className="bg-white rounded-xl border border-outline-variant/50 shadow-sm overflow-hidden mb-margin-desktop">
      <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-error">warning</span>
          <h4 className="font-headline-md text-headline-md text-primary">
            Stok Perlu Perhatian
          </h4>
        </div>
        <button className="text-on-surface-variant font-bold text-caption hover:underline">
          Lihat Semua Produk
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Nama Produk
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Stok Tersisa
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Harga
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20">
            {lowStockProducts.map((product) => (
              <tr
                key={product.name}
                className="hover:bg-error/5 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-md bg-surface-container-low overflow-hidden relative">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <span className="font-semibold text-body-md text-primary">
                      {product.name}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 text-body-md font-bold text-error">
                  {product.stock}
                </td>
                <td className="px-6 py-4 text-body-md">{product.price}</td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-error-container text-on-error-container text-[10px] rounded-full font-bold">
                    {product.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="flex items-center gap-2 text-primary font-bold text-caption hover:text-secondary transition-colors">
                    <span className="material-symbols-outlined text-[18px]">
                      edit
                    </span>
                    Update Stok
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
