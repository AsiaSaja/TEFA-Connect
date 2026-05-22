'use client';

import { Order } from "../../../../app/(admin)/school/orders/page";

interface OrderTableProps {
  orders: Order[];
  onSelectOrder: (order: Order) => void;
  totalCount: number;
}

export default function OrderTable({ orders, onSelectOrder, totalCount }: OrderTableProps) {
  
  // Format price helper
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price).replace("IDR", "Rp");
  };

  // Get status payment badge class
  const getPaymentBadge = (status: Order['paymentStatus']) => {
    switch (status) {
      case 'PAID':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'UNPAID':
        return 'bg-surface-container-highest text-on-surface-variant border border-outline-variant/30';
      default:
        return 'bg-surface-container text-on-surface-variant';
    }
  };

  // Get status order badge class
  const getOrderBadge = (status: Order['orderStatus']) => {
    switch (status) {
      case 'NEW':
        return 'bg-blue-100 text-blue-700 border border-blue-200';
      case 'PROCESSING':
        return 'bg-yellow-100 text-yellow-700 border border-yellow-200';
      case 'AWAITING':
        return 'bg-surface-container text-on-surface-variant border border-outline-variant/20';
      case 'SHIPPED':
        return 'bg-purple-100 text-purple-700 border border-purple-200';
      case 'COMPLETED':
        return 'bg-green-100 text-green-700 border border-green-200';
      case 'CANCELLED':
        return 'bg-red-100 text-red-700 border border-red-200';
      default:
        return 'bg-surface-container text-on-surface-variant';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-outline-variant overflow-hidden shadow-xs transition-all duration-300">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[1000px]">
          <thead>
            <tr className="bg-surface-container-low border-b border-outline-variant">
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider">
                Nomor Pesanan
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider">
                Tanggal
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider">
                Pembeli
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider">
                Produk
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider text-center">
                Jumlah
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider">
                Total
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider">
                Status Bayar
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider">
                Status Pesanan
              </th>
              <th className="px-6 py-4 font-label-md text-label-md text-on-surface uppercase tracking-wider">
                Aksi
              </th>
            </tr>
          </thead>
          
          <tbody className="divide-y divide-outline-variant/40">
            {orders.length === 0 ? (
              <tr>
                <td colSpan={9} className="px-6 py-12 text-center text-on-surface-variant font-medium">
                  <span className="material-symbols-outlined text-4xl block mb-2 text-outline">
                    search_off
                  </span>
                  Tidak ada pesanan yang sesuai dengan kriteria filter.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr 
                  key={order.id} 
                  className="hover:bg-surface-container-low/30 transition-colors group cursor-pointer"
                  onClick={() => onSelectOrder(order)}
                >
                  <td className="px-6 py-4 font-label-md text-label-md text-secondary font-bold">
                    {order.id}
                  </td>
                  <td className="px-6 py-4 font-body-md text-caption text-on-surface-variant">
                    {order.date}
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-label-md text-label-md text-on-surface font-semibold">
                      {order.buyerName}
                    </p>
                    <p className="text-xs text-on-surface-variant font-medium mt-0.5">
                      {order.buyerRegion}
                    </p>
                  </td>
                  <td className="px-6 py-4 font-body-md text-label-md text-on-surface font-medium max-w-[200px] truncate">
                    {order.productName}
                  </td>
                  <td className="px-6 py-4 text-center font-body-md text-label-md text-on-surface font-semibold">
                    {order.qty}
                  </td>
                  <td className="px-6 py-4 font-label-md text-label-md text-on-surface font-bold">
                    {formatPrice(order.total)}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider ${getPaymentBadge(order.paymentStatus)}`}>
                      {order.paymentStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider ${getOrderBadge(order.orderStatus)}`}>
                      {order.orderStatus}
                    </span>
                  </td>
                  <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={() => onSelectOrder(order)}
                        className="p-2 text-secondary-container bg-primary-container rounded-lg hover:bg-primary hover:text-white transition-all duration-200 shadow-sm active:scale-90 flex items-center justify-center cursor-pointer"
                        title="Lihat Rincian"
                      >
                        <span className="material-symbols-outlined text-[18px]">visibility</span>
                      </button>
                      <button 
                        onClick={() => onSelectOrder(order)}
                        className="p-2 border border-outline-variant rounded-lg hover:bg-surface-container-low hover:border-outline transition-all duration-200 active:scale-90 flex items-center justify-center cursor-pointer text-on-surface-variant"
                        title="Perbarui Status"
                      >
                        <span className="material-symbols-outlined text-[18px]">edit_square</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Footer */}
      <div className="px-6 py-4 bg-surface-container-low flex items-center justify-between border-t border-outline-variant flex-col sm:flex-row gap-4">
        <p className="font-caption text-caption text-on-surface-variant font-medium">
          Menampilkan <span className="font-bold text-primary">{orders.length}</span> dari <span className="font-bold text-primary">{totalCount}</span> pesanan
        </p>
        
        <div className="flex items-center gap-2">
          <button 
            type="button" 
            className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low transition-colors duration-150 cursor-pointer disabled:opacity-40"
            disabled
          >
            <span className="material-symbols-outlined text-[18px]">chevron_left</span>
          </button>
          
          <button 
            type="button" 
            className="w-8 h-8 flex items-center justify-center rounded bg-primary text-on-primary text-sm font-bold shadow-xs cursor-pointer"
          >
            1
          </button>
          
          <button 
            type="button" 
            className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low transition-colors duration-150 text-sm font-semibold cursor-pointer"
          >
            2
          </button>
          
          <button 
            type="button" 
            className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low transition-colors duration-150 text-sm font-semibold cursor-pointer"
          >
            3
          </button>
          
          <span className="px-1 text-on-surface-variant text-caption font-bold">...</span>
          
          <button 
            type="button" 
            className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant bg-white text-on-surface-variant hover:bg-surface-container-low transition-colors duration-150 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </button>
        </div>
      </div>
    </div>
  );
}
