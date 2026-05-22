const orders = [
  {
    id: "#ORD-2910",
    product: "Custom IoT Kit",
    buyer: "PT Maju Jaya",
    total: "Rp 2.500.000",
    paymentStatus: "PAID",
    orderStatus: "Processing",
    statusIcon: null,
    statusColor: "text-secondary",
    pulse: true,
  },
  {
    id: "#ORD-2911",
    product: "Meja Lab Vokasi",
    buyer: "CV Kreatif Muda",
    total: "Rp 1.200.000",
    paymentStatus: "PAID",
    orderStatus: "Shipped",
    statusIcon: "local_shipping",
    statusColor: "text-on-surface-variant",
    pulse: false,
  },
];

export default function RecentOrdersTable() {
  return (
    <section className="bg-white rounded-xl border border-outline-variant/50 shadow-sm overflow-hidden mb-stack-lg">
      <div className="p-6 border-b border-outline-variant/30 flex justify-between items-center">
        <h4 className="font-headline-md text-headline-md text-primary">
          Pesanan Terbaru
        </h4>
        <button className="text-secondary font-bold text-caption hover:underline">
          Lihat Semua Pesanan
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surface-container-low">
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Produk
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Pembeli
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Status Pembayaran
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Status Pesanan
              </th>
              <th className="px-6 py-4 text-caption font-bold text-on-surface-variant uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-outline-variant/20">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-surface-container-low/50 transition-colors"
              >
                <td className="px-6 py-4 font-mono text-body-md text-primary">
                  {order.id}
                </td>
                <td className="px-6 py-4 text-body-md font-semibold">
                  {order.product}
                </td>
                <td className="px-6 py-4 text-body-md">{order.buyer}</td>
                <td className="px-6 py-4 text-body-md font-bold">
                  {order.total}
                </td>
                <td className="px-6 py-4">
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-[10px] rounded-full font-bold">
                    {order.paymentStatus}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span
                    className={`flex items-center gap-1.5 ${order.statusColor} text-[11px] font-bold`}
                  >
                    {order.pulse ? (
                      <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                    ) : (
                      <span className="material-symbols-outlined text-[14px]">
                        {order.statusIcon}
                      </span>
                    )}
                    {order.orderStatus}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button className="px-4 py-1.5 border border-secondary text-secondary rounded-lg font-bold text-caption hover:bg-secondary hover:text-white transition-all">
                    Detail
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
