'use client';

import { useState } from "react";

// --- TypeScript Interfaces ---
interface CollaborationProgram {
  title: string;
  desc: string;
  participants: string;
  icon: string;
  colorClass: string;
  textColorClass: string;
}

interface PortfolioItem {
  title: string;
  desc: string;
  image: string;
}

interface CooperationInquiry {
  school: string;
  title: string;
}

interface IndustryItem {
  id: string;
  name: string;
  logoText: string;
  logoColorClass: string; // Tailwind color classes for avatar fallback
  bidang: "Technology" | "Automotive" | "Manufacturing";
  picName: string;
  picRole: string;
  email: string;
  phone: string;
  location: string;
  address: string;
  programsCount: number;
  servicesCount: number;
  verification: "Verified" | "Pending" | "Rejected";
  status: "Aktif" | "Nonaktif";
  logoImage: string;
  businessDescription: string;
  programs: CollaborationProgram[];
  portfolio: PortfolioItem[];
  inquiries: CooperationInquiry[];
}

export default function IndustryManagement() {
  // --- Mock Database of Industries ---
  const [industries, setIndustries] = useState<IndustryItem[]>([
    {
      id: "ind-1",
      name: "Global Tech Solusi",
      logoText: "GT",
      logoColorClass: "bg-primary-container text-on-primary-container",
      bidang: "Technology",
      picName: "Andi Wijaya",
      picRole: "Head of Strategic Partnership",
      email: "andi.wijaya@globaltech.co.id",
      phone: "081234567890",
      location: "Bandung, Jawa Barat",
      address: "Kawasan Tekno Bandung, Gedung IT-4, Bandung",
      programsCount: 8,
      servicesCount: 12,
      verification: "Verified",
      status: "Aktif",
      logoImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6mP4AJYXJiJzpLUsJ_qFPP683HWsVehltmZ-u1ZwbIQzlM0r4-wdvU7iam6TaWbirS9fmho2-vVtVg0tB18zKMVm4A4MSuIgmr6AvO8qNF5i8IWilVO1v6FVlc8y9J-Rr1FI_Ew_V87ouzFCl967Pcp2B0osVILusZ9rjqM0tMYC_LMF3h9IngtuFLYuFg0hUiR-2a1TYgZTrM-D4DDCFhbiYcW8qUYIixGqPft8jQI_UPqsnj2ZF-SzBiCIVz5zXKwIpd5fCZWw",
      businessDescription: "Penyedia solusi IT terintegrasi yang berfokus pada pengembangan perangkat lunak, sistem otomasi industri, dan konsultasi transformasi digital untuk sektor pendidikan vokasi.",
      programs: [
        {
          title: "Program Training",
          desc: "Training Cloud Computing & DevOps",
          participants: "12 Peserta Aktif",
          icon: "model_training",
          colorClass: "bg-primary-container text-on-primary-container",
          textColorClass: "text-secondary"
        },
        {
          title: "Industri Mengajar",
          desc: "Guest Lecture: AI in Industry",
          participants: "4 Sesi Selesai",
          icon: "school",
          colorClass: "bg-tertiary-container text-on-tertiary-container",
          textColorClass: "text-secondary"
        },
        {
          title: "Project-based Learning",
          desc: "Smart Factory Dashboard Dev",
          participants: "Ongoing Project",
          icon: "rocket_launch",
          colorClass: "bg-secondary-fixed text-on-secondary-fixed-variant",
          textColorClass: "text-secondary"
        }
      ],
      portfolio: [
        {
          title: "Sistem Monitoring IoT",
          desc: "Implementasi dashboard IoT di SMK 1 Jakarta.",
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCU2nndm4Oc24On0iSTxVFHNusg_12F7R8y_H-c55wp0ydg0eMdDdeXC_7u7EVB4jDr2Az5vZRPodMfHMpWXQTzdZKqb0jtDzUehbEIdayRalKjx6fF9XNJo3SUFkx2IZhZ9tBFlUtaySKy4ShkMw172LfL2JXf_K-iSag1f2RxDxxubu_VYNv5QoEKBRhHudH6_0aEwHLtaogDHkq41D9I-qxw2IIuIaWRUhiJzwnK2x3V8KHAOOquy0YDpToBLBCMQ9jhBsF3ERU"
        },
        {
          title: "Dashboard Data Alumni",
          desc: "Platform tracking karir untuk lulusan vokasi.",
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxhM0R-4QRT6HqxychO1xIVt8--usUxDRSOd4-Z47i3LKvvCLf77JDT6F3fy7Cj_REyn79PtmmuG242xOIjaY4nYBY2WKYSR0s2qH165o0AkP8ZfX41MpFKmORMtZCFLyexseZdJvUeHHonCvhx1k7MrGCyL4WeM3otBnKk64vPDFMCJxe3hpgn__kuYO4ZqBWQLoh1HWLIA2Nq9aWd1QA9xW65j_gSwMOsESgW7r1A38iqtMm4fpGIoSV464q47FaUGPwqUmyS0U"
        }
      ],
      inquiries: [
        { school: "SMK Negeri 4 Bandung", title: "Permintaan Magang Industri" },
        { school: "Politeknik Manufaktur", title: "Inquiry Produksi Komponen" },
        { school: "SMK Telkom Malang", title: "Kolaborasi Training Cloud" }
      ]
    },
    {
      id: "ind-2",
      name: "Maju Auto Parts",
      logoText: "MA",
      logoColorClass: "bg-tertiary-container text-on-tertiary-container",
      bidang: "Automotive",
      picName: "Siti Rahma",
      picRole: "HR & Partnership Manager",
      email: "siti.rahma@majuautoparts.com",
      phone: "082198765432",
      location: "Cikarang, Bekasi",
      address: "Kawasan Industri GIIC Blok C-15, Cikarang, Jawa Barat",
      programsCount: 3,
      servicesCount: 5,
      verification: "Pending",
      status: "Aktif",
      logoImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6mP4AJYXJiJzpLUsJ_qFPP683HWsVehltmZ-u1ZwbIQzlM0r4-wdvU7iam6TaWbirS9fmho2-vVtVg0tB18zKMVm4A4MSuIgmr6AvO8qNF5i8IWilVO1v6FVlc8y9J-Rr1FI_Ew_V87ouzFCl967Pcp2B0osVILusZ9rjqM0tMYC_LMF3h9IngtuFLYuFg0hUiR-2a1TYgZTrM-D4DDCFhbiYcW8qUYIixGqPft8jQI_UPqsnj2ZF-SzBiCIVz5zXKwIpd5fCZWw",
      businessDescription: "Pabrik manufaktur suku cadang otomotif presisi tinggi berskala nasional, yang berkomitmen menyediakan modul praktek engine trainer serta magang industri bermutu bagi SMK kejuruan.",
      programs: [
        {
          title: "Magang Industri",
          desc: "Magang Divisi Precision Assembling",
          participants: "8 Siswa Magang",
          icon: "work",
          colorClass: "bg-primary-container text-on-primary-container",
          textColorClass: "text-secondary"
        },
        {
          title: "Donasi Alat Praktek",
          desc: "Hibah Mesin Bubut CNC Kejuruan",
          participants: "Selesai Penyerahan",
          icon: "handshake",
          colorClass: "bg-tertiary-container text-on-tertiary-container",
          textColorClass: "text-secondary"
        }
      ],
      portfolio: [
        {
          title: "Engine Training Kit",
          desc: "Perakitan trainer engine untuk laboratorium praktek otomotif SMK.",
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCU2nndm4Oc24On0iSTxVFHNusg_12F7R8y_H-c55wp0ydg0eMdDdeXC_7u7EVB4jDr2Az5vZRPodMfHMpWXQTzdZKqb0jtDzUehbEIdayRalKjx6fF9XNJo3SUFkx2IZhZ9tBFlUtaySKy4ShkMw172LfL2JXf_K-iSag1f2RxDxxubu_VYNv5QoEKBRhHudH6_0aEwHLtaogDHkq41D9I-qxw2IIuIaWRUhiJzwnK2x3V8KHAOOquy0YDpToBLBCMQ9jhBsF3ERU"
        }
      ],
      inquiries: [
        { school: "SMK Negeri 1 Jakarta", title: "Permintaan Guru Tamu Teknik Otomotif" }
      ]
    },
    {
      id: "ind-3",
      name: "Indo Precision",
      logoText: "IP",
      logoColorClass: "bg-secondary-fixed text-on-secondary-fixed-variant",
      bidang: "Manufacturing",
      picName: "Erik Perkasa",
      picRole: "Operational Director",
      email: "erik.perkasa@indoprecision.co.id",
      phone: "081987654321",
      location: "Rungkut, Surabaya",
      address: "Kawasan Industri SIER Blok F-12, Surabaya, Jawa Timur",
      programsCount: 15,
      servicesCount: 20,
      verification: "Rejected",
      status: "Nonaktif",
      logoImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuB6mP4AJYXJiJzpLUsJ_qFPP683HWsVehltmZ-u1ZwbIQzlM0r4-wdvU7iam6TaWbirS9fmho2-vVtVg0tB18zKMVm4A4MSuIgmr6AvO8qNF5i8IWilVO1v6FVlc8y9J-Rr1FI_Ew_V87ouzFCl967Pcp2B0osVILusZ9rjqM0tMYC_LMF3h9IngtuFLYuFg0hUiR-2a1TYgZTrM-D4DDCFhbiYcW8qUYIixGqPft8jQI_UPqsnj2ZF-SzBiCIVz5zXKwIpd5fCZWw",
      businessDescription: "Perusahaan manufaktur mold & dies logam skala besar yang menyediakan program pelatihan pemesinan CNC terstandar industri global untuk mempersiapkan tenaga ahli vokasi.",
      programs: [
        {
          title: "Sertifikasi Keahlian",
          desc: "Sertifikasi Operator CNC Internasional",
          participants: "Batch 5 Selesai",
          icon: "verified",
          colorClass: "bg-primary-container text-on-primary-container",
          textColorClass: "text-secondary"
        }
      ],
      portfolio: [
        {
          title: "Mesin Mold Custom",
          desc: "Pembuatan cetakan injeksi plastik presisi tinggi untuk industri manufaktur.",
          image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCU2nndm4Oc24On0iSTxVFHNusg_12F7R8y_H-c55wp0ydg0eMdDdeXC_7u7EVB4jDr2Az5vZRPodMfHMpWXQTzdZKqb0jtDzUehbEIdayRalKjx6fF9XNJo3SUFkx2IZhZ9tBFlUtaySKy4ShkMw172LfL2JXf_K-iSag1f2RxDxxubu_VYNv5QoEKBRhHudH6_0aEwHLtaogDHkq41D9I-qxw2IIuIaWRUhiJzwnK2x3V8KHAOOquy0YDpToBLBCMQ9jhBsF3ERU"
        }
      ],
      inquiries: []
    }
  ]);

  // --- Search & Filter States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [bidangFilter, setBidangFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [layananFilter, setLayananFilter] = useState("");

  // --- Active Industry Selection State (focused view) ---
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>("ind-1");

  // --- Toast Feedback State ---
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // --- Computed Stats ---
  const totalMitra = industries.length;
  const aktifMitra = industries.filter(i => i.status === "Aktif").length;
  const programTraining = industries.reduce((acc, curr) => {
    // Count programs of type 'Program Training'
    return acc + curr.programs.filter(p => p.title.toLowerCase().includes("training") || p.desc.toLowerCase().includes("training")).length;
  }, 0) + 40; // Add simulated remaining
  
  const industriMengajar = industries.reduce((acc, curr) => {
    // Count programs of type 'Industri Mengajar'
    return acc + curr.programs.filter(p => p.title.toLowerCase().includes("mengajar") || p.desc.toLowerCase().includes("lecture")).length;
  }, 0) + 13; // Add simulated remaining

  const inquiryKerjasama = industries.reduce((acc, curr) => acc + curr.inquiries.length, 0) + 8; // Add simulated remaining

  // --- Filtering Logic ---
  const filteredIndustries = industries.filter(ind => {
    const matchesSearch = 
      ind.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      ind.picName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ind.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesBidang = bidangFilter === "" || bidangFilter === "Semua Bidang" || ind.bidang === bidangFilter;
    const matchesStatus = statusFilter === "" || statusFilter === "Semua Status" || ind.status === statusFilter;
    
    // Services/Layanan simulation filter
    let matchesLayanan = true;
    if (layananFilter !== "" && layananFilter !== "Semua Layanan") {
      if (layananFilter === "Training") {
        matchesLayanan = ind.programs.some(p => p.title.toLowerCase().includes("training") || p.desc.toLowerCase().includes("training"));
      } else if (layananFilter === "Production") {
        matchesLayanan = ind.bidang === "Manufacturing" || ind.bidang === "Automotive";
      } else if (layananFilter === "Consulting") {
        matchesLayanan = ind.bidang === "Technology";
      }
    }

    return matchesSearch && matchesBidang && matchesStatus && matchesLayanan;
  });

  const selectedIndustry = industries.find(ind => ind.id === selectedIndustryId) || industries[0] || null;

  // --- Admin Workflow Action Handlers ---
  const approveIndustry = (id: string, name: string) => {
    setIndustries(prev => prev.map(ind => 
      ind.id === id ? { ...ind, verification: "Verified" } : ind
    ));
    showToast(`Kemitraan industri "${name}" berhasil DISETUJUI (Verified)!`, "success");
  };

  const rejectIndustry = (id: string, name: string) => {
    setIndustries(prev => prev.map(ind => 
      ind.id === id ? { ...ind, verification: "Rejected" } : ind
    ));
    showToast(`Kemitraan industri "${name}" telah DITOLAK (Rejected).`, "error");
  };

  const toggleStatusIndustry = (id: string, name: string, currentStatus: "Aktif" | "Nonaktif") => {
    const nextStatus = currentStatus === "Aktif" ? "Nonaktif" : "Aktif";
    setIndustries(prev => prev.map(ind => 
      ind.id === id ? { ...ind, status: nextStatus } : ind
    ));
    
    if (nextStatus === "Nonaktif") {
      showToast(`Status operasional "${name}" dinonaktifkan sementara.`, "error");
    } else {
      showToast(`Mitra "${name}" diaktifkan kembali dalam ekosistem platform!`, "success");
    }
  };

  const contactPIC = (pic: string, company: string) => {
    showToast(`Menghubungkan ke saluran Whatsapp ${pic} (${company})...`, "info");
  };

  const handleApplyFilter = () => {
    showToast("Filter pencarian berhasil diterapkan!", "success");
  };

  return (
    <div className="space-y-stack-lg animate-fadeIn relative">
      {/* Dynamic Action Toast Alerts */}
      {toast && (
        <div className={`fixed top-4 right-4 z-[110] flex items-center gap-3 px-5 py-3.5 rounded-xl border shadow-lg animate-scaleIn transition-all duration-300 ${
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

      {/* Header Section */}
      <section className="mb-stack-lg">
        <h2 className="font-headline text-headline-lg text-primary mb-2">Manajemen Industri</h2>
        <p className="text-on-surface-variant font-body-md">Kelola mitra industri, program kolaborasi, training, dan layanan industri.</p>
      </section>

      {/* Statistics Row (Bento Cards Layout) */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-gutter mb-margin-desktop">
        {/* Total Mitra Card */}
        <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-secondary text-[24px]">business</span>
            <span className="text-xs font-bold text-secondary bg-secondary-fixed px-2 py-1 rounded-full">+12%</span>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md mb-1">Total Mitra Industri</p>
          <h3 className="font-headline text-headline-lg text-primary">{totalMitra * 25 + 10}</h3> {/* Scaled dynamically */}
        </div>

        {/* Mitra Aktif Card */}
        <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-tertiary-fixed-dim text-[24px]">check_circle</span>
            <span className="text-[10px] text-green-600 font-bold bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">Active</span>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md mb-1">Mitra Aktif</p>
          <h3 className="font-headline text-headline-lg text-primary">{aktifMitra * 25 + 3}</h3>
        </div>

        {/* Program Training Card */}
        <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-primary-container text-[24px]">model_training</span>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md mb-1">Program Training</p>
          <h3 className="font-headline text-headline-lg text-primary">{programTraining}</h3>
        </div>

        {/* Industri Mengajar Card */}
        <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-[24px]">school</span>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md mb-1">Industri Mengajar</p>
          <h3 className="font-headline text-headline-lg text-primary">{industriMengajar}</h3>
        </div>

        {/* Inquiry Kerja Sama Card */}
        <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
          <div className="flex items-center justify-between mb-2">
            <span className="material-symbols-outlined text-error text-[24px]">contact_support</span>
            <span className="text-xs font-bold text-error bg-error-container px-2 py-1 rounded-full animate-pulse">New</span>
          </div>
          <p className="text-on-surface-variant font-label-md text-label-md mb-1">Inquiry Kerja Sama</p>
          <h3 className="font-headline text-headline-lg text-primary">{inquiryKerjasama}</h3>
        </div>
      </div>

      {/* Filter Section */}
      <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm mb-stack-lg flex flex-wrap gap-gutter items-center">
        {/* Search Field */}
        <div className="flex-1 min-w-[240px]">
          <label className="block text-label-md font-label-md mb-2 text-on-surface-variant font-semibold">Cari Industri</label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline text-[20px]">search</span>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-outline-variant rounded-lg focus:border-secondary focus:ring-1 focus:ring-secondary/20 bg-surface text-body-md font-medium outline-none transition-all" 
              placeholder="Nama perusahaan, kota, PIC..." 
            />
          </div>
        </div>

        {/* Bidang Dropdown */}
        <div className="w-48">
          <label className="block text-label-md font-label-md mb-2 text-on-surface-variant font-semibold">Bidang Industri</label>
          <select 
            value={bidangFilter}
            onChange={(e) => setBidangFilter(e.target.value)}
            className="w-full py-2 px-3 border border-outline-variant rounded-lg focus:border-secondary bg-surface text-body-md font-semibold text-primary cursor-pointer outline-none"
          >
            <option value="Semua Bidang">Semua Bidang</option>
            <option value="Technology">Technology</option>
            <option value="Manufacturing">Manufacturing</option>
            <option value="Automotive">Automotive</option>
          </select>
        </div>

        {/* Status Dropdown */}
        <div className="w-48">
          <label className="block text-label-md font-label-md mb-2 text-on-surface-variant font-semibold">Status</label>
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full py-2 px-3 border border-outline-variant rounded-lg focus:border-secondary bg-surface text-body-md font-semibold text-primary cursor-pointer outline-none"
          >
            <option value="Semua Status">Semua Status</option>
            <option value="Aktif">Aktif</option>
            <option value="Nonaktif">Nonaktif</option>
          </select>
        </div>

        {/* Layanan Dropdown */}
        <div className="w-48">
          <label className="block text-label-md font-label-md mb-2 text-on-surface-variant font-semibold">Jenis Layanan</label>
          <select 
            value={layananFilter}
            onChange={(e) => setLayananFilter(e.target.value)}
            className="w-full py-2 px-3 border border-outline-variant rounded-lg focus:border-secondary bg-surface text-body-md font-semibold text-primary cursor-pointer outline-none"
          >
            <option value="Semua Layanan">Semua Layanan</option>
            <option value="Training">Training</option>
            <option value="Consulting">Consulting</option>
            <option value="Production">Production</option>
          </select>
        </div>

        {/* Apply Trigger */}
        <div className="self-end">
          <button 
            onClick={handleApplyFilter}
            className="bg-primary text-on-primary px-6 py-2 rounded-lg font-bold hover:bg-secondary transition-all active:scale-[0.98] flex items-center gap-2 cursor-pointer shadow-xs"
          >
            <span className="material-symbols-outlined text-[18px]">filter_list</span>
            Terapkan
          </button>
        </div>
      </div>

      {/* Industry Table Container */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant shadow-sm overflow-hidden mb-margin-desktop animate-fadeIn">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container text-on-surface-variant font-label-md border-b border-outline-variant font-bold text-xs uppercase tracking-wider">
                <th className="px-6 py-4">Nama Industri</th>
                <th className="px-6 py-4">Bidang</th>
                <th className="px-6 py-4">PIC</th>
                <th className="px-6 py-4 text-center">Program</th>
                <th className="px-6 py-4 text-center">Layanan</th>
                <th className="px-6 py-4">Verifikasi</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filteredIndustries.length > 0 ? (
                filteredIndustries.map((ind) => {
                  const isSelected = ind.id === selectedIndustryId;
                  return (
                    <tr 
                      key={ind.id}
                      onClick={() => setSelectedIndustryId(ind.id)}
                      className={`transition-colors duration-150 group cursor-pointer ${
                        isSelected 
                          ? "bg-primary-fixed/20 hover:bg-primary-fixed/30" 
                          : "hover:bg-surface-container-low"
                      }`}
                    >
                      {/* Logo & Name */}
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm shadow-xs ${ind.logoColorClass}`}>
                            {ind.logoText}
                          </div>
                          <span className="font-bold text-primary text-sm">{ind.name}</span>
                        </div>
                      </td>

                      {/* Field */}
                      <td className="px-6 py-4 text-on-surface-variant text-sm font-semibold">{ind.bidang}</td>

                      {/* PIC */}
                      <td className="px-6 py-4 text-on-surface-variant text-sm">{ind.picName}</td>

                      {/* Programs count */}
                      <td className="px-6 py-4 text-center text-sm font-bold text-primary">{ind.programsCount}</td>

                      {/* Services count */}
                      <td className="px-6 py-4 text-center text-sm font-bold text-primary">{ind.servicesCount}</td>

                      {/* Verification Status */}
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${
                          ind.verification === "Verified"
                            ? "bg-secondary-fixed text-on-secondary-fixed-variant border-[#004c6b]/10"
                            : ind.verification === "Pending"
                              ? "bg-surface-container-high text-on-surface-variant border-outline-variant"
                              : "bg-error-container text-on-error-container border-[#ba1a1a]/10"
                        }`}>
                          <span className="material-symbols-outlined text-[14px]" style={{ fontVariationSettings: ind.verification === "Verified" ? "'FILL' 1" : "'FILL' 0" }}>
                            {ind.verification === "Verified" ? "verified" : ind.verification === "Pending" ? "pending" : "cancel"}
                          </span> 
                          {ind.verification}
                        </span>
                      </td>

                      {/* Operating Status */}
                      <td className="px-6 py-4">
                        <span className={`font-bold text-xs flex items-center gap-1.5 ${
                          ind.status === "Aktif" ? "text-green-600" : "text-outline"
                        }`}>
                          <span className={`w-2 h-2 rounded-full ${ind.status === "Aktif" ? "bg-green-600" : "bg-outline"}`}></span> 
                          {ind.status}
                        </span>
                      </td>

                      {/* Action Button */}
                      <td className="px-6 py-4" onClick={(e) => e.stopPropagation()}>
                        <button 
                          onClick={() => setSelectedIndustryId(ind.id)}
                          className="p-2 hover:bg-secondary-fixed rounded-full transition-colors text-secondary cursor-pointer active:scale-90"
                          title="Lihat Detail Profil"
                        >
                          <span className="material-symbols-outlined">visibility</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-on-surface-variant font-medium text-sm">
                    <div className="flex flex-col items-center gap-2">
                      <span className="material-symbols-outlined text-4xl text-outline-variant">business_center</span>
                      <span>Tidak ditemukan mitra industri yang cocok dengan kriteria filter.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Table Pagination */}
        <div className="px-6 py-4 bg-surface-container flex justify-between items-center border-t border-outline-variant text-xs">
          <p className="text-caption text-on-surface-variant font-bold">
            Menampilkan 1-{filteredIndustries.length} dari {filteredIndustries.length} industri terfilter (Total: {industries.length})
          </p>
          <div className="flex gap-2">
            <button 
              onClick={() => showToast("Halaman pertama sudah termuat", "info")}
              className="p-1 rounded border border-outline-variant hover:bg-surface-container-highest transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] block">chevron_left</span>
            </button>
            <button className="w-8 h-8 rounded bg-primary text-on-primary font-bold text-xs">1</button>
            <button 
              onClick={() => showToast("Halaman selanjutnya bersifat demonstratif.", "info")}
              className="p-1 rounded border border-outline-variant hover:bg-surface-container-highest transition-colors cursor-pointer"
            >
              <span className="material-symbols-outlined text-[16px] block">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Industry Detail Section (Focused View) */}
      {selectedIndustry && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter animate-fadeIn">
          {/* Company Profile & PIC Card */}
          <div className="lg:col-span-1 space-y-gutter">
            {/* Header info */}
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm flex flex-col justify-between">
              <div className="flex flex-col items-center text-center mb-6">
                <img 
                  alt="Company Logo" 
                  className="w-24 h-24 rounded-2xl object-cover border-4 border-surface-container mb-4 shadow-sm" 
                  src={selectedIndustry.logoImage} 
                />
                <h4 className="font-headline text-headline-md text-primary font-black leading-tight mb-1">{selectedIndustry.name}</h4>
                <span className="text-label-md text-secondary font-bold tracking-wide">{selectedIndustry.bidang} Partner</span>
              </div>
              
              <div className="space-y-4 text-sm font-semibold">
                <div>
                  <p className="text-[10px] font-bold text-on-surface-variant mb-1 uppercase tracking-wider">Deskripsi Bisnis</p>
                  <p className="text-body-md text-on-surface font-medium leading-relaxed">{selectedIndustry.businessDescription}</p>
                </div>
                
                <div className="pt-4 border-t border-outline-variant">
                  <p className="text-[10px] font-bold text-on-surface-variant mb-2.5 uppercase tracking-wider">PIC Details</p>
                  <div className="flex items-center gap-3 bg-surface-container-low/40 p-3 rounded-lg border border-outline-variant/30">
                    <div className="w-10 h-10 rounded-full bg-secondary-fixed text-on-secondary-fixed-variant flex items-center justify-center font-bold">
                      <span className="material-symbols-outlined">person</span>
                    </div>
                    <div>
                      <p className="font-bold text-primary text-sm">{selectedIndustry.picName}</p>
                      <p className="text-caption text-on-surface-variant text-xs mt-0.5">{selectedIndustry.picRole}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-on-surface-variant block">Email</span>
                    <span className="text-primary truncate block font-bold">{selectedIndustry.email}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-on-surface-variant block">No. Telpon</span>
                    <span className="text-primary block font-bold">{selectedIndustry.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Admin Workflows Actions Panel */}
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm">
              <p className="text-label-md font-bold text-on-surface-variant mb-4 uppercase tracking-wider text-xs">Admin Actions</p>
              
              <div className="grid grid-cols-1 gap-3">
                {/* Approve Button */}
                <button 
                  onClick={() => approveIndustry(selectedIndustry.id, selectedIndustry.name)}
                  disabled={selectedIndustry.verification === "Verified"}
                  className={`w-full py-2.5 text-white rounded-lg font-bold transition-all flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.98] ${
                    selectedIndustry.verification === "Verified" 
                      ? "bg-green-600/50 cursor-not-allowed opacity-60" 
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">check_circle</span> 
                  Approve Mitra
                </button>

                {/* Reject Button */}
                <button 
                  onClick={() => rejectIndustry(selectedIndustry.id, selectedIndustry.name)}
                  disabled={selectedIndustry.verification === "Rejected"}
                  className={`w-full py-2.5 border rounded-lg font-bold transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] ${
                    selectedIndustry.verification === "Rejected"
                      ? "border-error/40 text-error/50 cursor-not-allowed opacity-60"
                      : "border-error text-error hover:bg-error-container/20"
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]">cancel</span> 
                  Reject Mitra
                </button>

                {/* Edit & Block row actions */}
                <div className="grid grid-cols-2 gap-2.5">
                  <button 
                    onClick={() => showToast(`Sunting profil ${selectedIndustry.name} sedang dikembangkan`, "info")}
                    className="py-2.5 border border-outline-variant text-on-surface rounded-lg font-bold hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                  >
                    <span className="material-symbols-outlined text-[18px]">edit</span> 
                    Edit
                  </button>
                  
                  <button 
                    onClick={() => toggleStatusIndustry(selectedIndustry.id, selectedIndustry.name, selectedIndustry.status)}
                    className="py-2.5 border border-outline-variant text-on-surface rounded-lg font-bold hover:bg-surface-container-high transition-colors flex items-center justify-center gap-1.5 cursor-pointer text-xs"
                  >
                    <span className="material-symbols-outlined text-[18px]">
                      {selectedIndustry.status === "Aktif" ? "block" : "check_circle"}
                    </span> 
                    {selectedIndustry.status === "Aktif" ? "Nonaktif" : "Aktifkan"}
                  </button>
                </div>

                {/* Send whatsapp/mail action */}
                <button 
                  onClick={() => contactPIC(selectedIndustry.picName, selectedIndustry.name)}
                  className="w-full py-3 bg-secondary text-on-secondary rounded-lg font-bold hover:bg-primary transition-all active:scale-[0.98] flex items-center justify-center gap-2 mt-2 cursor-pointer shadow-sm text-sm"
                >
                  <span className="material-symbols-outlined">mail</span> 
                  Hubungi PIC
                </button>
              </div>
            </div>
          </div>

          {/* List of Programs, Portfolios & Inquiries */}
          <div className="lg:col-span-2 space-y-gutter">
            {/* Programs Section */}
            <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-headline text-headline-md text-primary font-bold">Program Kolaborasi</h4>
                <button 
                  onClick={() => showToast(`Membuka galeri seluruh program kolaborasi ${selectedIndustry.name}...`, "info")}
                  className="text-secondary font-bold text-label-md hover:underline flex items-center gap-1 cursor-pointer"
                >
                  Lihat Semua <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                </button>
              </div>

              {selectedIndustry.programs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-stack-lg">
                  {selectedIndustry.programs.map((prog, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-outline-variant bg-surface hover:shadow-md transition-all duration-200 hover:-translate-y-0.5">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 shadow-xs ${prog.colorClass}`}>
                        <span className="material-symbols-outlined text-[20px] font-semibold">{prog.icon}</span>
                      </div>
                      <h5 className="font-bold text-primary mb-1 text-sm">{prog.title}</h5>
                      <p className="text-caption text-on-surface-variant font-medium text-xs leading-normal">{prog.desc}</p>
                      <p className="mt-3 text-xs font-bold text-secondary flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
                        {prog.participants}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 border border-dashed border-outline-variant rounded-xl text-on-surface-variant text-sm font-semibold">
                  Belum ada program kolaborasi aktif yang ditambahkan oleh mitra ini.
                </div>
              )}
            </div>

            {/* Portfolio & Inquiry Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
              {/* Portfolio terbaru list */}
              <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm">
                <h4 className="font-headline text-headline-md text-primary mb-4 font-bold">Portfolio Terbaru</h4>
                
                {selectedIndustry.portfolio.length > 0 ? (
                  <div className="space-y-4">
                    {selectedIndustry.portfolio.map((port, idx) => (
                      <div key={idx} className="flex gap-4 items-start bg-surface-container-low/20 p-2.5 rounded-lg border border-outline-variant/30 hover:bg-surface transition-colors">
                        <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 border border-outline-variant">
                          <img 
                            alt={port.title} 
                            className="w-full h-full object-cover" 
                            src={port.image} 
                          />
                        </div>
                        <div>
                          <p className="font-bold text-primary text-sm mb-1 leading-snug">{port.title}</p>
                          <p className="text-caption text-on-surface-variant text-xs leading-relaxed font-semibold">{port.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 border border-dashed border-outline-variant rounded-xl text-on-surface-variant text-xs font-semibold">
                    <span className="material-symbols-outlined text-3xl block text-outline-variant mb-1">photo_library</span>
                    Belum ada portofolio produk/layanan terunggah.
                  </div>
                )}
              </div>

              {/* Inquiries list */}
              <div className="bg-surface-container-lowest p-stack-lg rounded-xl border border-outline-variant shadow-sm">
                <h4 className="font-headline text-headline-md text-primary mb-4 font-bold">Inquiry Kerja Sama</h4>
                
                {selectedIndustry.inquiries.length > 0 ? (
                  <div className="space-y-3">
                    {selectedIndustry.inquiries.map((inq, idx) => (
                      <div 
                        key={idx}
                        onClick={() => showToast(`Membuka lembar detail inquiry kerja sama: ${inq.title}`, "info")}
                        className="p-3 rounded-lg border border-outline-variant bg-surface-container-low hover:bg-surface transition-all flex justify-between items-center cursor-pointer hover:shadow-xs active:scale-[0.99]"
                      >
                        <div>
                          <p className="text-xs font-bold text-on-surface-variant mb-1">{inq.school}</p>
                          <p className="text-sm font-bold text-primary leading-tight">{inq.title}</p>
                        </div>
                        <span className="material-symbols-outlined text-secondary text-[20px] font-semibold">open_in_new</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 border border-dashed border-outline-variant rounded-xl text-on-surface-variant text-xs font-semibold">
                    <span className="material-symbols-outlined text-3xl block text-outline-variant mb-1">inbox</span>
                    Belum ada surat penawaran/inquiry kemitraan masuk.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
