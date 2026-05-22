'use client';

import Image from "next/image";
import { Order } from "../../../../app/(admin)/school/orders/page";

interface OrderDetailDrawerProps {
  order: Order | null;
  isOpen: boolean;
  onClose: () => void;
  onUpdateStatus: (orderId: string, newStatus: Order['orderStatus']) => void;
}

export default function OrderDetailDrawer({
  order,
  isOpen,
  onClose,
  onUpdateStatus,
}: OrderDetailDrawerProps) {
  
  if (!order) return null;

  // Format currency helper
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(price).replace("IDR", "Rp");
  };

  const handleUpdate = (status: Order['orderStatus']) => {
    onUpdateStatus(order.id, status);
  };

  const handleInputResi = () => {
    const resi = prompt("Masukkan Nomor Resi Pengiriman:", "JT-1982736423");
    if (resi) {
      alert(`Nomor Resi ${resi} berhasil disimpan!`);
      onUpdateStatus(order.id, 'SHIPPED');
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      />

      {/* Drawer Container */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[450px] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-out flex flex-col border-l border-outline-variant ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-outline-variant flex items-center justify-between bg-surface-container-low">
          <div>
            <h3 className="font-headline-md text-headline-md text-primary font-bold">
              Detail Pesanan
            </h3>
            <p className="font-label-md text-label-md text-secondary font-bold mt-0.5">
              {order.id}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full hover:bg-surface-container-high flex items-center justify-center text-on-surface-variant transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined text-[24px]">close</span>
          </button>
        </div>

        {/* Content Scroll Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8 sidebar-scrollbar">
          
          {/* 1. Buyer Information */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-[20px]">person</span>
              <h4 className="font-label-md text-label-md text-primary uppercase font-bold tracking-wider">
                Data Pembeli
              </h4>
            </div>
            <div className="bg-surface-container-low p-4 rounded-xl space-y-2 border border-outline-variant/20">
              <div className="flex justify-between items-center text-sm">
                <span className="text-caption text-on-surface-variant font-medium">Nama</span>
                <span className="font-label-md text-on-surface font-semibold">{order.buyerName}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-caption text-on-surface-variant font-medium">No. Telepon</span>
                <span className="font-label-md text-on-surface font-semibold">{order.buyerPhone}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-caption text-on-surface-variant font-medium">Email</span>
                <span className="font-label-md text-on-surface font-semibold">{order.buyerEmail}</span>
              </div>
            </div>
          </section>

          {/* 2. Shipping Address */}
          <section className="space-y-3">
            <div className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-[20px]">location_on</span>
              <h4 className="font-label-md text-label-md text-primary uppercase font-bold tracking-wider">
                Alamat Pengiriman
              </h4>
            </div>
            <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20">
              <p className="font-body-md text-label-md text-on-surface font-semibold leading-relaxed">
                {order.buyerAddress}
              </p>
              <p className="text-caption text-on-surface-variant font-medium mt-1">
                {order.buyerRegion}, {order.buyerPostal}
              </p>
              <div className="mt-3 pt-3 border-t border-outline-variant/40 flex justify-between items-center text-sm">
                <span className="text-caption text-on-surface-variant font-medium">Ekspedisi</span>
                <span className="font-label-md text-secondary font-bold">{order.courier}</span>
              </div>
            </div>
          </section>

          {/* 3. Product Details */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-[20px]">shopping_bag</span>
              <h4 className="font-label-md text-label-md text-primary uppercase font-bold tracking-wider">
                Rincian Produk
              </h4>
            </div>
            
            <div className="space-y-4">
              {order.items.map((item, idx) => (
                <div key={idx} className="flex gap-4 items-center">
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden border border-outline-variant/30 bg-surface-container flex-shrink-0">
                    <Image 
                      src={item.image} 
                      alt={item.name} 
                      fill 
                      className="object-cover"
                      sizes="64px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-label-md text-on-surface font-semibold truncate">
                      {item.name}
                    </p>
                    <p className="text-caption text-on-surface-variant font-medium mt-0.5">
                      {item.qty} x {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="font-label-md text-on-surface font-bold text-sm">
                    {formatPrice(item.price * item.qty)}
                  </p>
                </div>
              ))}

              <div className="pt-4 border-t border-outline-variant space-y-2 border-dashed">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-caption text-on-surface-variant font-medium">Subtotal</span>
                  <span className="font-label-md text-on-surface font-semibold">{formatPrice(order.total)}</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-caption text-on-surface-variant font-medium">Ongkos Kirim</span>
                  <span className="font-label-md text-on-surface font-semibold">{formatPrice(45000)}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-outline-variant/20">
                  <span className="font-label-md text-primary font-bold">Total Pembayaran</span>
                  <span className="font-headline-md text-secondary font-extrabold text-lg">
                    {formatPrice(order.total + 45000)}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 4. Timeline Status History */}
          <section className="space-y-4">
            <div className="flex items-center gap-2 text-secondary">
              <span className="material-symbols-outlined text-[20px]">history</span>
              <h4 className="font-label-md text-label-md text-primary uppercase font-bold tracking-wider">
                Riwayat Status
              </h4>
            </div>
            
            <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-[9px] before:top-2 before:bottom-2 before:w-[2px] before:bg-outline-variant/50">
              {order.timeline.map((log, idx) => {
                const isLatest = idx === 0;
                return (
                  <div key={idx} className="relative">
                    <span className={`absolute -left-[21px] top-1 w-3.5 h-3.5 rounded-full border-2 bg-white transition-all ${
                      isLatest 
                        ? "border-secondary ring-4 ring-secondary/15 bg-secondary scale-105" 
                        : "border-outline-variant bg-white"
                    }`} />
                    <p className={`font-label-md text-label-md ${isLatest ? "text-on-surface font-bold" : "text-on-surface-variant font-semibold"}`}>
                      {log.status}
                    </p>
                    <p className="text-[11px] text-outline font-medium mt-0.5">
                      {log.time} • Oleh: {log.actor}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* 5. Update Status Actions Panel */}
        <div className="p-6 bg-surface-container-low border-t border-outline-variant shadow-lg">
          <p className="font-label-md text-label-md text-primary mb-4 font-bold">
            Update Status Pesanan:
          </p>
          
          <div className="grid grid-cols-2 gap-3">
            {/* Terima */}
            <button 
              onClick={() => handleUpdate('PROCESSING')}
              disabled={order.orderStatus === 'PROCESSING' || order.orderStatus === 'SHIPPED' || order.orderStatus === 'COMPLETED'}
              className="px-4 py-2 bg-secondary text-on-secondary rounded-lg font-label-md text-label-md hover:bg-primary transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
            >
              <span className="material-symbols-outlined text-[16px]">check</span>
              Terima
            </button>
            
            {/* Produksi */}
            <button 
              onClick={() => handleUpdate('PROCESSING')}
              disabled={order.orderStatus === 'SHIPPED' || order.orderStatus === 'COMPLETED' || order.orderStatus === 'CANCELLED'}
              className="px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-secondary transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
            >
              <span className="material-symbols-outlined text-[16px]">precision_manufacturing</span>
              Produksi
            </button>
            
            {/* Siap Kirim */}
            <button 
              onClick={() => handleUpdate('SHIPPED')}
              disabled={order.orderStatus === 'SHIPPED' || order.orderStatus === 'COMPLETED' || order.orderStatus === 'CANCELLED'}
              className="px-4 py-2 bg-primary text-on-primary rounded-lg font-label-md text-label-md hover:bg-secondary transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
            >
              <span className="material-symbols-outlined text-[16px]">package_2</span>
              Siap Kirim
            </button>
            
            {/* Input Resi */}
            <button 
              onClick={handleInputResi}
              disabled={order.orderStatus === 'COMPLETED' || order.orderStatus === 'CANCELLED'}
              className="px-4 py-2 border border-outline rounded-lg font-label-md text-label-md text-on-surface-variant bg-white hover:bg-surface transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-95 disabled:opacity-40 disabled:pointer-events-none"
            >
              <span className="material-symbols-outlined text-[16px]">local_shipping</span>
              Input Resi
            </button>
          </div>
          
          <div className="mt-4 flex gap-3">
            {/* Selesai */}
            <button 
              onClick={() => handleUpdate('COMPLETED')}
              disabled={order.orderStatus === 'COMPLETED' || order.orderStatus === 'CANCELLED'}
              className="flex-1 px-4 py-2.5 bg-secondary-container hover:bg-secondary-container/80 text-on-secondary-container rounded-lg font-label-md text-label-md font-bold transition-all active:scale-95 cursor-pointer shadow-xs text-center disabled:opacity-40 disabled:pointer-events-none"
            >
              Tandai Selesai
            </button>
            
            {/* Batalkan */}
            <button 
              onClick={() => handleUpdate('CANCELLED')}
              disabled={order.orderStatus === 'COMPLETED' || order.orderStatus === 'CANCELLED'}
              className="flex-1 px-4 py-2.5 border border-error hover:bg-error/5 text-error rounded-lg font-label-md text-label-md font-bold transition-all active:scale-95 cursor-pointer text-center disabled:opacity-40 disabled:pointer-events-none"
            >
              Batalkan
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
