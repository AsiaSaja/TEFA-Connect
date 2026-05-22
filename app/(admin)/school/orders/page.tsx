'use client';

import { useState } from "react";
import OrderHeader from "@/components/admin/school/orders/OrderHeader";
import OrderStats from "@/components/admin/school/orders/OrderStats";
import OrderFilters from "@/components/admin/school/orders/OrderFilters";
import OrderTable from "@/components/admin/school/orders/OrderTable";
import OrderDetailDrawer from "@/components/admin/school/orders/OrderDetailDrawer";

export interface OrderItem {
  name: string;
  qty: number;
  price: number;
  image: string;
}

export interface OrderTimeline {
  status: string;
  time: string;
  actor: string;
}

export interface Order {
  id: string;
  date: string;
  buyerName: string;
  buyerPhone: string;
  buyerEmail: string;
  buyerRegion: string;
  buyerAddress: string;
  buyerPostal: string;
  courier: string;
  productName: string;
  qty: number;
  total: number;
  paymentStatus: 'PAID' | 'UNPAID';
  orderStatus: 'NEW' | 'PROCESSING' | 'AWAITING' | 'SHIPPED' | 'COMPLETED' | 'CANCELLED';
  items: OrderItem[];
  timeline: OrderTimeline[];
}

const initialOrders: Order[] = [
  {
    id: "#ORD-2024-0891",
    date: "24 Oct, 09:12",
    buyerName: "Budi Darmawan",
    buyerPhone: "+62 812 3456 7890",
    buyerEmail: "budi.d@gmail.com",
    buyerRegion: "Jakarta Selatan, DKI Jakarta",
    buyerAddress: "Jl. Kemang Raya No. 12, Mampang Prapatan",
    buyerPostal: "12730",
    courier: "J&T Express (Reguler)",
    productName: "Meja Belajar Ergonomis",
    qty: 2,
    total: 3500000,
    paymentStatus: 'PAID',
    orderStatus: 'NEW',
    items: [
      {
        name: "Meja Belajar Ergonomis",
        qty: 2,
        price: 1750000,
        image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?q=80&w=150"
      }
    ],
    timeline: [
      { status: "Pesanan Baru Diterima", time: "24 Oct, 09:12", actor: "Customer" },
      { status: "Pembayaran Terverifikasi", time: "24 Oct, 09:15", actor: "Sistem Otomatis" }
    ]
  },
  {
    id: "#ORD-2024-0892",
    date: "24 Oct, 10:45",
    buyerName: "Ani Wijaya",
    buyerPhone: "+62 821 9876 5432",
    buyerEmail: "ani.wijaya@outlook.com",
    buyerRegion: "Bandung, Jawa Barat",
    buyerAddress: "Dago Elos Block C3 No. 4, Coblong",
    buyerPostal: "40135",
    courier: "SiCepat Reguler",
    productName: "IoT Smart Hydroponic Kit",
    qty: 1,
    total: 1250000,
    paymentStatus: 'PAID',
    orderStatus: 'PROCESSING',
    items: [
      {
        name: "IoT Smart Hydroponic Kit",
        qty: 1,
        price: 1250000,
        image: "https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?q=80&w=150"
      }
    ],
    timeline: [
      { status: "Dalam Proses Produksi & Sinkronisasi IoT", time: "24 Oct, 11:00", actor: "Siswa TEFA" },
      { status: "Pesanan Disetujui", time: "24 Oct, 10:50", actor: "Supervisor TEFA" },
      { status: "Pembayaran Terverifikasi", time: "24 Oct, 10:46", actor: "Sistem Otomatis" },
      { status: "Pesanan Baru Diterima", time: "24 Oct, 10:45", actor: "Customer" }
    ]
  },
  {
    id: "#ORD-2024-0893",
    date: "24 Oct, 11:20",
    buyerName: "Koperasi Sejahtera",
    buyerPhone: "+62 811 5556 777",
    buyerEmail: "koperasi.sejahtera@gmail.com",
    buyerRegion: "Surabaya, Jawa Timur",
    buyerAddress: "Jl. Dharmahusada Indah No. 45",
    buyerPostal: "60115",
    courier: "Ambil di Sekolah",
    productName: "Seragam Kerja Custom",
    qty: 50,
    total: 12500000,
    paymentStatus: 'UNPAID',
    orderStatus: 'AWAITING',
    items: [
      {
        name: "Seragam Kerja Custom",
        qty: 50,
        price: 250000,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=150"
      }
    ],
    timeline: [
      { status: "Menunggu Verifikasi Pembayaran", time: "24 Oct, 11:20", actor: "Sistem Otomatis" },
      { status: "Pesanan Baru Diterima", time: "24 Oct, 11:20", actor: "Customer" }
    ]
  }
];

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>(initialOrders);
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [paymentFilter, setPaymentFilter] = useState<string>("ALL");
  const [productFilter, setProductFilter] = useState<string>("ALL");
  
  // Detail Drawer States
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState<boolean>(false);

  // Status mapping to user-friendly timeline label
  const getStatusTimelineLabel = (status: Order['orderStatus']) => {
    switch (status) {
      case 'NEW': return "Pesanan Ditandai Baru";
      case 'PROCESSING': return "Produksi & Persiapan Diaktifkan";
      case 'SHIPPED': return "Pesanan Diserahkan ke Kurir / Siap Ambil";
      case 'COMPLETED': return "Pesanan Dinyatakan Selesai";
      case 'CANCELLED': return "Pesanan Dibatalkan";
      default: return "Status Diperbarui";
    }
  };

  // Update Status Action Handler
  const handleUpdateStatus = (orderId: string, newStatus: Order['orderStatus']) => {
    // Get formatted date time for logs
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short'
    }) + `, ${now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}`;

    setOrders(prevOrders => 
      prevOrders.map(order => {
        if (order.id === orderId) {
          const updatedTimeline = [
            {
              status: getStatusTimelineLabel(newStatus),
              time: formattedDate,
              actor: "Super Administrator"
            },
            ...order.timeline
          ];

          // Auto verify payment if status COMPLETED or SHIPPED
          const updatedPaymentStatus = (newStatus === 'COMPLETED' || newStatus === 'SHIPPED') 
            ? 'PAID' as const 
            : order.paymentStatus;

          return {
            ...order,
            orderStatus: newStatus,
            paymentStatus: updatedPaymentStatus,
            timeline: updatedTimeline
          };
        }
        return order;
      })
    );
  };

  // Filtered Orders Selection
  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.buyerName.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesStatus = statusFilter === "ALL" || order.orderStatus === statusFilter;
    const matchesPayment = paymentFilter === "ALL" || order.paymentStatus === paymentFilter;
    const matchesProduct = productFilter === "ALL" || order.productName === productFilter;
    
    return matchesSearch && matchesStatus && matchesPayment && matchesProduct;
  });

  const selectedOrder = orders.find(o => o.id === selectedOrderId) || null;

  const handleOpenDrawer = (order: Order) => {
    setSelectedOrderId(order.id);
    setIsDrawerOpen(true);
  };

  return (
    <div className="flex-1 px-8 py-8 max-w-7xl mx-auto w-full flex flex-col h-full animate-fade-in">
      {/* Header section */}
      <OrderHeader />

      {/* Dynamic Statistics cards */}
      <OrderStats orders={orders} />

      {/* Advanced filters selectors */}
      <OrderFilters 
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        paymentFilter={paymentFilter}
        setPaymentFilter={setPaymentFilter}
        productFilter={productFilter}
        setProductFilter={setProductFilter}
      />

      {/* Detail Table */}
      <OrderTable 
        orders={filteredOrders} 
        onSelectOrder={handleOpenDrawer}
        totalCount={orders.length}
      />

      {/* Side Slide-out Details Panel Drawer */}
      <OrderDetailDrawer 
        order={selectedOrder}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onUpdateStatus={handleUpdateStatus}
      />

      {/* Footer Hak Cipta */}
      <footer className="mt-12 w-full flex justify-between items-center py-6 border-t border-outline-variant/30 text-caption font-medium">
        <p className="text-on-surface-variant/80">
          © 2024 TEFA Connect. Vocational Excellence through Industry Integration.
        </p>
        <div className="flex gap-8">
          <a href="#" className="text-on-surface-variant/80 hover:text-secondary transition-colors">Privacy Policy</a>
          <a href="#" className="text-on-surface-variant/80 hover:text-secondary transition-colors">Terms of Service</a>
          <a href="#" className="text-on-surface-variant/80 hover:text-secondary transition-colors">Support</a>
        </div>
      </footer>
    </div>
  );
}
