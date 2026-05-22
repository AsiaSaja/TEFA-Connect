'use client';

import { useState } from "react";

interface ApprovalItem {
  id: string;
  name: string;
  vendor: string;
  type: "Produk" | "Training";
  date: string;
}

interface ActivityItem {
  id: string;
  date: string;
  activity: string;
  user: string;
  category: string;
  status: "Success" | "Pending" | "Failed";
}

export default function SuperAdminDashboard() {
  // --- Dashboard Data States for Interactive Micro-Interactions ---
  const [approvals, setApprovals] = useState<ApprovalItem[]>([
    { id: "app-1", name: "Router CNC Industrial", vendor: "PT. Mesin Jaya", type: "Produk", date: "12 Oct 2023" },
    { id: "app-2", name: "Kursus UI/UX Advanced", vendor: "Design Academy", type: "Training", date: "11 Oct 2023" },
    { id: "app-3", name: "Kit Drone Pertanian", vendor: "AgroTech ID", type: "Produk", date: "10 Oct 2023" },
  ]);

  const [activities, setActivities] = useState<ActivityItem[]>([
    { id: "act-1", date: "13 Oct 2023, 14:20", activity: "Pembelian Unit PLC Siemens", user: "SMK Negeri 4 Bandung", category: "Transaksi", status: "Success" },
    { id: "act-2", date: "13 Oct 2023, 13:45", activity: "Pendaftaran Training AI for Edu", user: "Budi Santoso (Guru)", category: "Training", status: "Pending" },
    { id: "act-3", date: "13 Oct 2023, 11:10", activity: "Verifikasi Akun Industri Baru", user: "PT. Logistik Terpadu", category: "Approval", status: "Success" },
    { id: "act-4", date: "13 Oct 2023, 09:30", activity: "Gagal Pembayaran Hosting", user: "Universitas Merdeka", category: "Pembayaran", status: "Failed" },
  ]);

  const [chartPeriod, setChartPeriod] = useState<"12months" | "thisyear">("12months");
  const [stats, setStats] = useState({
    schools: 154,
    industries: 85,
    products: 1248,
    trainings: 45,
    transactions: 2842,
    revenue: "Rp 4.52M",
    commission: "Rp 452.8jt",
    pendingInquiries: 12
  });

  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // --- Handlers for Interactive Tables ---
  const handleApprove = (id: string, name: string) => {
    setApprovals(prev => prev.filter(item => item.id !== id));
    setStats(prev => ({
      ...prev,
      pendingInquiries: Math.max(0, prev.pendingInquiries - 1),
      products: prev.products + 1
    }));
    
    // Add to recent activity with pure ID generation
    const nameSlug = name.replace(/\s+/g, '-').toLowerCase();
    const newActivity: ActivityItem = {
      id: `act-${activities.length + 1}-${nameSlug}`,
      date: new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' }) + ", " + new Date().toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' }),
      activity: `Persetujuan: ${name}`,
      user: "Super Admin",
      category: "Approval",
      status: "Success"
    };
    setActivities(prev => [newActivity, ...prev]);
    showToast(`"${name}" berhasil disetujui dan diterbitkan!`);
  };

  const handleReject = (id: string, name: string) => {
    setApprovals(prev => prev.filter(item => item.id !== id));
    setStats(prev => ({
      ...prev,
      pendingInquiries: Math.max(0, prev.pendingInquiries - 1)
    }));

    // Add to recent activity with pure ID generation
    const nameSlug = name.replace(/\s+/g, '-').toLowerCase();
    const newActivity: ActivityItem = {
      id: `act-${activities.length + 1}-${nameSlug}`,
      date: new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' }) + ", " + new Date().toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' }),
      activity: `Penolakan: ${name}`,
      user: "Super Admin",
      category: "Approval",
      status: "Failed"
    };
    setActivities(prev => [newActivity, ...prev]);
    showToast(`"${name}" ditolak.`, "error");
  };

  // Dynamic Chart heights simulation based on selected filter
  const chartHeights12Months = ["40%", "55%", "45%", "70%", "85%", "60%", "95%", "75%", "80%", "65%", "90%", "50%"];
  const chartHeightsThisYear = ["65%", "40%", "80%", "55%", "60%", "90%", "70%", "85%", "45%", "75%", "50%", "95%"];
  const activeChartHeights = chartPeriod === "12months" ? chartHeights12Months : chartHeightsThisYear;

  return (
    <div className="space-y-stack-lg animate-fadeIn">
      {/* Toast Alert */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-lg animate-scaleIn transition-all duration-300 ${
          toast.type === "success" 
            ? "bg-[#e8f5e9] border-[#a5d6a7] text-[#2e7d32]" 
            : toast.type === "error" 
              ? "bg-[#ffebee] border-[#ffcdd2] text-[#c62828]" 
              : "bg-surface-container-high border-outline text-primary"
        }`}>
          <span className="material-symbols-outlined text-[20px]">
            {toast.type === "success" ? "check_circle" : toast.type === "error" ? "error" : "info"}
          </span>
          <div className="text-sm font-semibold">{toast.message}</div>
        </div>
      )}

      {/* Header Info Block */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-headline text-headline-lg text-primary font-black tracking-tight">Super Admin Dashboard</h2>
          <p className="text-sm text-on-surface-variant">Pantau kinerja platform, kelola kemitraan sekolah-industri, dan verifikasi produk.</p>
        </div>
        
        {/* Real-time date stamp */}
        <div className="bg-surface-container border border-outline-variant px-4 py-2 rounded-xl flex items-center gap-2.5 text-xs text-on-surface-variant font-medium self-start md:self-auto">
          <span className="material-symbols-outlined text-[18px]">calendar_month</span>
          <span>{new Date().toLocaleDateString("id-ID", { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>
      </div>

      {/* Statistics Bento Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter">
        {/* Card 1: Sekolah Terdaftar */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-primary-fixed text-on-primary-fixed rounded-lg group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
            </div>
            <span className="text-secondary font-bold text-caption flex items-center gap-0.5">
              <span className="material-symbols-outlined text-sm font-semibold">trending_up</span> +12%
            </span>
          </div>
          <h3 className="text-on-surface-variant font-label-md text-label-md mb-1 text-xs uppercase tracking-wider">Sekolah Terdaftar</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">{stats.schools}</p>
        </div>

        {/* Card 2: Mitra Industri */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-secondary-fixed text-on-secondary-fixed rounded-lg group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>factory</span>
            </div>
            <span className="text-secondary font-bold text-caption flex items-center gap-0.5">
              <span className="material-symbols-outlined text-sm font-semibold">trending_up</span> +5%
            </span>
          </div>
          <h3 className="text-on-surface-variant font-label-md text-label-md mb-1 text-xs uppercase tracking-wider">Mitra Industri</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">{stats.industries}</p>
        </div>

        {/* Card 3: Produk Aktif */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-tertiary-fixed text-on-tertiary-fixed rounded-lg group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
            </div>
            <span className="text-secondary font-bold text-caption flex items-center gap-0.5">
              <span className="material-symbols-outlined text-sm font-semibold">trending_up</span> +24
            </span>
          </div>
          <h3 className="text-on-surface-variant font-label-md text-label-md mb-1 text-xs uppercase tracking-wider">Produk Aktif</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">{stats.products.toLocaleString("id-ID")}</p>
        </div>

        {/* Card 4: Training Berjalan */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-primary-container text-on-primary-container rounded-lg group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
            </div>
            <span className="text-on-surface-variant font-bold text-caption text-xs bg-surface-container-high px-2 py-0.5 rounded-full">Aktif</span>
          </div>
          <h3 className="text-on-surface-variant font-label-md text-label-md mb-1 text-xs uppercase tracking-wider">Training Berjalan</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">{stats.trainings}</p>
        </div>

        {/* Card 5: Total Transaksi */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-surface-container-highest text-primary rounded-lg group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>shopping_cart</span>
            </div>
            <span className="text-secondary font-bold text-caption flex items-center gap-0.5">
              <span className="material-symbols-outlined text-sm font-semibold">trending_up</span> +112
            </span>
          </div>
          <h3 className="text-on-surface-variant font-label-md text-label-md mb-1 text-xs uppercase tracking-wider">Total Transaksi</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">{stats.transactions.toLocaleString("id-ID")}</p>
        </div>

        {/* Card 6: Total Omzet */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-secondary-container text-on-secondary-container rounded-lg group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>payments</span>
            </div>
            <span className="text-secondary font-bold text-caption flex items-center gap-0.5">
              <span className="material-symbols-outlined text-sm font-semibold">trending_up</span> +8%
            </span>
          </div>
          <h3 className="text-on-surface-variant font-label-md text-label-md mb-1 text-xs uppercase tracking-wider">Total Omzet</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">{stats.revenue}</p>
        </div>

        {/* Card 7: Komisi Platform */}
        <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-tertiary-container text-on-tertiary-fixed-variant rounded-lg group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
            </div>
            <span className="text-secondary font-bold text-caption text-xs bg-[#fff3e0] text-[#e65100] px-2 py-0.5 rounded-full">Platform Fee</span>
          </div>
          <h3 className="text-on-surface-variant font-label-md text-label-md mb-1 text-xs uppercase tracking-wider">Komisi Platform</h3>
          <p className="font-headline text-3xl font-extrabold text-primary">{stats.commission}</p>
        </div>

        {/* Card 8: Pending Inquiry (Action Required) */}
        <div className="bg-error-container/10 p-6 rounded-xl border border-error/20 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-error-container text-on-error-container rounded-lg group-hover:scale-105 transition-transform duration-200">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>pending_actions</span>
            </div>
            <span className="text-error font-bold text-caption text-xs bg-red-100 px-2.5 py-0.5 rounded-full animate-pulse">Action Required</span>
          </div>
          <h3 className="text-on-surface-variant font-label-md text-label-md mb-1 text-xs uppercase tracking-wider">Pending Inquiry</h3>
          <p className="font-headline text-3xl font-extrabold text-error">{stats.pendingInquiries}</p>
        </div>
      </section>

      {/* Charts & Insights Bento Grid */}
      <section className="grid grid-cols-12 gap-gutter">
        {/* Main Chart Card */}
        <div className="col-span-12 lg:col-span-8 bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-xs">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 mb-6">
            <h2 className="font-headline text-headline-md text-primary font-bold">Monthly Transaction &amp; Revenue</h2>
            
            <select 
              value={chartPeriod}
              onChange={(e) => {
                setChartPeriod(e.target.value as "12months" | "thisyear");
                showToast(`Grafik diperbarui untuk data: ${e.target.value === "12months" ? "12 Bulan Terakhir" : "Tahun Ini"}`);
              }}
              className="bg-surface-container-low border-none rounded-lg text-label-md px-4 py-2 focus:ring-2 focus:ring-secondary/20 focus:outline-none text-sm font-semibold max-w-xs cursor-pointer hover:bg-surface-container transition-colors"
            >
              <option value="12months">12 Bulan Terakhir</option>
              <option value="thisyear">Tahun Ini</option>
            </select>
          </div>
          
          {/* Beautiful CSS Grid Bar Chart simulation with interactive elements */}
          <div className="h-64 flex items-end gap-2 pb-2 pt-4 relative group/chart">
            {activeChartHeights.map((height, idx) => {
              const dataPoints12M = [420, 580, 490, 750, 920, 640, 1050, 810, 860, 710, 990, 550];
              const dataPointsTY = [690, 420, 880, 590, 640, 990, 750, 920, 490, 810, 550, 1050];
              const val = chartPeriod === "12months" ? dataPoints12M[idx] : dataPointsTY[idx];

              return (
                <div 
                  key={idx} 
                  style={{ height: height }}
                  className={`flex-1 rounded-t-lg transition-all duration-500 relative group/bar cursor-pointer ${
                    idx === 6 
                      ? "bg-secondary hover:bg-secondary/80 border-x border-t border-secondary-container" 
                      : "bg-primary/10 hover:bg-primary/20"
                  }`}
                >
                  {/* Styled Popover Tooltip for bar elements */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-primary text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover/bar:opacity-100 pointer-events-none transition-all duration-200 font-semibold z-10 whitespace-nowrap shadow-md">
                    Rp {val} Jt
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between text-caption text-on-surface-variant font-bold text-xs mt-4">
            <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>Mei</span><span>Jun</span><span>Jul</span><span>Agu</span><span>Sep</span><span>Okt</span><span>Nov</span><span>Des</span>
          </div>
        </div>

        {/* Insights Panel Card */}
        <div className="col-span-12 lg:col-span-4 bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-xs flex flex-col justify-between">
          <div className="space-y-6">
            <h2 className="font-headline text-headline-md text-primary font-bold">Platform Insights</h2>
            
            <div className="space-y-4">
              <div className="p-4 bg-surface-container-low rounded-xl hover:bg-surface-container transition-colors group cursor-pointer border border-outline-variant/10">
                <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider mb-1">Produk Terlaris</p>
                <p className="font-label-md text-label-md text-primary text-sm font-bold flex items-center justify-between">
                  <span>Microcontroller Kit IoT Pro</span>
                  <span className="material-symbols-outlined text-sm text-secondary group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
                </p>
              </div>

              <div className="p-4 bg-surface-container-low rounded-xl hover:bg-surface-container transition-colors group cursor-pointer border border-outline-variant/10">
                <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider mb-1">Training Paling Diminati</p>
                <p className="font-label-md text-label-md text-primary text-sm font-bold flex items-center justify-between">
                  <span>Sertifikasi Cloud Engineer</span>
                  <span className="material-symbols-outlined text-sm text-secondary group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
                </p>
              </div>

              <div className="p-4 bg-surface-container-low rounded-xl hover:bg-surface-container transition-colors group cursor-pointer border border-outline-variant/10">
                <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider mb-1">Sekolah Transaksi Tertinggi</p>
                <p className="font-label-md text-label-md text-primary text-sm font-bold flex items-center justify-between">
                  <span>SMKN 1 Jakarta Center</span>
                  <span className="material-symbols-outlined text-sm text-secondary group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
                </p>
              </div>

              <div className="p-4 bg-surface-container-low rounded-xl hover:bg-surface-container transition-colors group cursor-pointer border border-outline-variant/10">
                <p className="text-[10px] font-bold uppercase text-on-surface-variant tracking-wider mb-1">Industri Program Terbanyak</p>
                <p className="font-label-md text-label-md text-primary text-sm font-bold flex items-center justify-between">
                  <span>PT. Inovasi Teknologi Bangsa</span>
                  <span className="material-symbols-outlined text-sm text-secondary group-hover:translate-x-1 transition-transform duration-200">arrow_forward</span>
                </p>
              </div>
            </div>
          </div>

          <button 
            onClick={() => showToast("Membuka laporan analisis data platform lengkap...", "info")}
            className="mt-6 w-full py-3 bg-surface-container text-primary font-label-md text-label-md rounded-xl hover:bg-primary hover:text-white transition-all duration-200 cursor-pointer text-sm font-semibold active:scale-[0.98]"
          >
            Lihat Laporan Lengkap
          </button>
        </div>
      </section>

      {/* Second Row Grid: Pending Approvals & Top Vendors */}
      <section className="grid grid-cols-12 gap-gutter">
        {/* Pending Approvals Table Card */}
        <div className="col-span-12 xl:col-span-7 bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-xs">
          <div className="p-stack-lg border-b border-outline-variant flex justify-between items-center bg-surface-container-low/10">
            <h2 className="font-headline text-headline-md text-primary font-bold">Pending Approvals</h2>
            
            {approvals.length > 0 ? (
              <span className="bg-error-container text-on-error-container text-[10px] font-bold px-3 py-1 rounded-full animate-pulse-subtle">
                {approvals.length} Action Items
              </span>
            ) : (
              <span className="bg-[#e8f5e9] text-[#2e7d32] text-[10px] font-bold px-3 py-1 rounded-full">
                Selesai Semua
              </span>
            )}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Produk / Layanan</th>
                  <th className="px-6 py-4">Vendor</th>
                  <th className="px-6 py-4">Jenis</th>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {approvals.length > 0 ? (
                  approvals.map((item) => (
                    <tr key={item.id} className="hover:bg-surface-container-low transition-colors duration-150">
                      <td className="px-6 py-4 font-body-md text-sm font-semibold text-primary">{item.name}</td>
                      <td className="px-6 py-4 text-on-surface-variant text-sm">{item.vendor}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 rounded text-caption font-bold text-[10px] ${
                          item.type === "Produk"
                            ? "bg-primary-fixed text-on-primary-fixed"
                            : "bg-secondary-fixed text-on-secondary-fixed"
                        }`}>
                          {item.type}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-caption text-xs">{item.date}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-2 justify-center">
                          {/* Visibility Detail View */}
                          <button 
                            onClick={() => showToast(`Meninjau detail lengkap untuk "${item.name}"...`, "info")}
                            className="w-8 h-8 rounded bg-surface-container-highest text-primary flex items-center justify-center hover:bg-primary hover:text-on-primary transition-all duration-200 cursor-pointer shadow-xs active:scale-90"
                            title="Tinjau Detail"
                          >
                            <span className="material-symbols-outlined text-[16px]">visibility</span>
                          </button>
                          
                          {/* Approve Action */}
                          <button 
                            onClick={() => handleApprove(item.id, item.name)}
                            className="w-8 h-8 rounded bg-[#e8f5e9] text-[#2e7d32] flex items-center justify-center hover:bg-[#2e7d32] hover:text-white transition-all duration-200 cursor-pointer shadow-xs active:scale-90"
                            title="Setujui"
                          >
                            <span className="material-symbols-outlined text-[16px] font-bold">check</span>
                          </button>
                          
                          {/* Reject Action */}
                          <button 
                            onClick={() => handleReject(item.id, item.name)}
                            className="w-8 h-8 rounded bg-[#ffebee] text-[#c62828] flex items-center justify-center hover:bg-[#c62828] hover:text-white transition-all duration-200 cursor-pointer shadow-xs active:scale-90"
                            title="Tolak"
                          >
                            <span className="material-symbols-outlined text-[16px]">close</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-on-surface-variant font-medium text-sm">
                      <div className="flex flex-col items-center gap-2">
                        <span className="material-symbols-outlined text-4xl text-[#a5d6a7]">task_alt</span>
                        <span>Tidak ada permohonan persetujuan baru. Semua aman!</span>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Top Active Vendors Progress Card */}
        <div className="col-span-12 xl:col-span-5 bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-xs flex flex-col justify-between">
          <div className="p-stack-lg border-b border-outline-variant bg-surface-container-low/10">
            <h2 className="font-headline text-headline-md text-primary font-bold">Top Active Vendors</h2>
          </div>
          
          <div className="p-stack-lg space-y-6 flex-1 flex flex-col justify-center">
            {/* Vendor 1 */}
            <div className="flex items-center gap-4 group/vendor cursor-pointer">
              <span className="font-headline text-headline-md text-outline-variant italic group-hover/vendor:text-secondary transition-colors duration-200">01</span>
              <div className="flex-1">
                <p className="font-label-md text-label-md text-primary text-sm font-semibold">PT. Global Edukasi Digital</p>
                <div className="w-full bg-surface-container-low h-2.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-secondary h-2.5 rounded-full w-[92%] group-hover/vendor:brightness-95 transition-all duration-300"></div>
                </div>
              </div>
              <p className="text-caption font-bold text-on-surface-variant text-sm whitespace-nowrap">Rp 1.2M</p>
            </div>

            {/* Vendor 2 */}
            <div className="flex items-center gap-4 group/vendor cursor-pointer">
              <span className="font-headline text-headline-md text-outline-variant italic group-hover/vendor:text-secondary transition-colors duration-200">02</span>
              <div className="flex-1">
                <p className="font-label-md text-label-md text-primary text-sm font-semibold">Mitra Industri Otomotif</p>
                <div className="w-full bg-surface-container-low h-2.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-secondary h-2.5 rounded-full w-[85%] group-hover/vendor:brightness-95 transition-all duration-300"></div>
                </div>
              </div>
              <p className="text-caption font-bold text-on-surface-variant text-sm whitespace-nowrap">Rp 890jt</p>
            </div>

            {/* Vendor 3 */}
            <div className="flex items-center gap-4 group/vendor cursor-pointer">
              <span className="font-headline text-headline-md text-outline-variant italic group-hover/vendor:text-secondary transition-colors duration-200">03</span>
              <div className="flex-1">
                <p className="font-label-md text-label-md text-primary text-sm font-semibold">Solusi Kreatif Nusantara</p>
                <div className="w-full bg-surface-container-low h-2.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-secondary h-2.5 rounded-full w-[72%] group-hover/vendor:brightness-95 transition-all duration-300"></div>
                </div>
              </div>
              <p className="text-caption font-bold text-on-surface-variant text-sm whitespace-nowrap">Rp 650jt</p>
            </div>

            {/* Vendor 4 */}
            <div className="flex items-center gap-4 group/vendor cursor-pointer">
              <span className="font-headline text-headline-md text-outline-variant italic group-hover/vendor:text-secondary transition-colors duration-200">04</span>
              <div className="flex-1">
                <p className="font-label-md text-label-md text-primary text-sm font-semibold">SMK Pusat Keunggulan Indo</p>
                <div className="w-full bg-surface-container-low h-2.5 rounded-full mt-2 overflow-hidden">
                  <div className="bg-secondary h-2.5 rounded-full w-[65%] group-hover/vendor:brightness-95 transition-all duration-300"></div>
                </div>
              </div>
              <p className="text-caption font-bold text-on-surface-variant text-sm whitespace-nowrap">Rp 540jt</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Activity Table Card */}
      <section className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-xs">
        <div className="p-stack-lg border-b border-outline-variant flex justify-between items-center bg-surface-container-low/10">
          <h2 className="font-headline text-headline-md text-primary font-bold">Recent Activity</h2>
          
          <button 
            onClick={() => showToast("Mengekspor dan mengunduh berkas laporan aktivitas (CSV)...", "info")}
            className="text-secondary font-label-md text-label-md hover:underline cursor-pointer font-bold text-sm"
          >
            Download CSV
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-surface-container-low text-on-surface-variant font-label-md text-label-md text-xs uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">Tanggal</th>
                <th className="px-6 py-4">Aktivitas</th>
                <th className="px-6 py-4">Vendor / User</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {activities.map((item) => (
                <tr key={item.id} className="hover:bg-surface-container-low transition-colors duration-150">
                  <td className="px-6 py-4 text-caption text-xs font-medium">{item.date}</td>
                  <td className="px-6 py-4 font-body-md text-sm font-semibold text-primary">{item.activity}</td>
                  <td className="px-6 py-4 text-on-surface-variant text-sm">{item.user}</td>
                  <td className="px-6 py-4 text-caption text-xs">{item.category}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                      item.status === "Success" 
                        ? "bg-[#e8f5e9] text-[#2e7d32] border-[#a5d6a7]" 
                        : item.status === "Pending" 
                          ? "bg-[#fff8e1] text-[#f57f17] border-[#ffe082]" 
                          : "bg-[#ffebee] text-[#c62828] border-[#ffcdd2]"
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        item.status === "Success" 
                          ? "bg-[#2e7d32]" 
                          : item.status === "Pending" 
                            ? "bg-[#f57f17]" 
                            : "bg-[#c62828]"
                      }`}></span> 
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-surface-container-low border-t border-outline-variant text-center">
          <button 
            onClick={() => showToast("Menampilkan seluruh rekaman aktivitas log platform...", "info")}
            className="font-label-md text-label-md text-primary hover:text-secondary transition-colors cursor-pointer font-bold text-sm"
          >
            Lihat Semua Aktivitas
          </button>
        </div>
      </section>

      {/* Floating Action Button (FAB) - Expandable */}
      <div className="fixed bottom-8 right-8 z-50">
        <button 
          onClick={() => showToast("Membuka form pembuatan proyek program TEFA Connect baru...", "info")}
          className="group relative flex items-center justify-center w-14 h-14 bg-primary text-on-primary rounded-full shadow-lg hover:w-48 transition-all duration-300 overflow-hidden cursor-pointer active:scale-95 border border-white/10"
        >
          <span className="material-symbols-outlined transition-transform duration-300 group-hover:rotate-90">add</span>
          <span className="absolute left-14 opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-label-md text-label-md text-sm font-bold">
            New Project
          </span>
        </button>
      </div>
    </div>
  );
}
