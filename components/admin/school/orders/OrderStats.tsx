'use client';

import { Order } from "../../../../app/(admin)/school/orders/page";

interface OrderStatsProps {
  orders: Order[];
}

export default function OrderStats({ orders }: OrderStatsProps) {
  const getCountByStatus = (status: Order['orderStatus']) => {
    return orders.filter(order => order.orderStatus === status).length;
  };

  const newCount = getCountByStatus('NEW');
  const awaitingCount = getCountByStatus('AWAITING');
  const processingCount = getCountByStatus('PROCESSING');
  const shippedCount = getCountByStatus('SHIPPED');
  const completedCount = getCountByStatus('COMPLETED');
  const cancelledCount = getCountByStatus('CANCELLED');

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
      {/* Pesanan Baru */}
      <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-xs hover:shadow-md transition-all duration-300">
        <p className="font-label-md text-label-md text-on-surface-variant mb-1">Pesanan Baru</p>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-bold text-primary">{newCount}</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-secondary/10 text-secondary">
            +12%
          </span>
        </div>
      </div>

      {/* Menunggu */}
      <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-xs hover:shadow-md transition-all duration-300">
        <p className="font-label-md text-label-md text-on-surface-variant mb-1">Menunggu</p>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-bold text-primary">{awaitingCount}</span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-tertiary-fixed/40 text-on-tertiary-fixed-variant">
            8m avg
          </span>
        </div>
      </div>

      {/* Diproses */}
      <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-xs hover:shadow-md transition-all duration-300">
        <p className="font-label-md text-label-md text-on-surface-variant mb-1">Diproses</p>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-bold text-primary">{processingCount}</span>
          <div className="w-12 h-1.5 bg-surface-container rounded-full overflow-hidden mb-1.5">
            <div 
              className="bg-secondary-container h-full transition-all duration-500 ease-out" 
              style={{ width: processingCount > 0 ? '70%' : '0%' }}
            />
          </div>
        </div>
      </div>

      {/* Dikirim */}
      <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-xs hover:shadow-md transition-all duration-300">
        <p className="font-label-md text-label-md text-on-surface-variant mb-1">Dikirim</p>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-bold text-primary">{shippedCount}</span>
          <span className="material-symbols-outlined text-secondary text-[22px] leading-none mb-1">
            local_shipping
          </span>
        </div>
      </div>

      {/* Selesai */}
      <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-xs hover:shadow-md transition-all duration-300">
        <p className="font-label-md text-label-md text-on-surface-variant mb-1">Selesai</p>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-bold text-primary">{completedCount}</span>
          <span className="material-symbols-outlined text-green-600 text-[22px] leading-none mb-1">
            check_circle
          </span>
        </div>
      </div>

      {/* Dibatalkan */}
      <div className="bg-white p-5 rounded-xl border border-outline-variant shadow-xs hover:shadow-md transition-all duration-300">
        <p className="font-label-md text-label-md text-on-surface-variant mb-1">Dibatalkan</p>
        <div className="flex items-end justify-between">
          <span className="text-2xl font-bold text-error">{cancelledCount}</span>
          <span className="material-symbols-outlined text-error text-[22px] leading-none mb-1">
            cancel
          </span>
        </div>
      </div>
    </div>
  );
}
