'use client';

import { useState } from "react";

interface PopularProduct {
  name: string;
  department: string;
  image: string;
}

interface SchoolDocument {
  name: string;
  uploadDate: string;
}

interface SchoolItem {
  id: string;
  name: string;
  location: string;
  pic: string;
  picRole: string;
  email: string;
  phone: string;
  address: string;
  description: string;
  productsCount: number;
  transactionsVal: number; // numeric value for transactions
  verification: "Verified" | "Waiting" | "Rejected";
  status: "Aktif" | "Nonaktif";
  rating: number;
  responseRate: number;
  departments: string[];
  logo: string;
  popularProducts: PopularProduct[];
  documents: SchoolDocument[];
}

export default function SchoolManagement() {
  // --- Mock Database of Vocational Schools (SMK) ---
  const [schools, setSchools] = useState<SchoolItem[]>([
    {
      id: "sch-1",
      name: "SMK Negeri 1 Surabaya",
      location: "Surabaya, Jatim",
      pic: "Drs. Budi Santoso, M.Pd",
      picRole: "Kepala Sekolah / Manajer TEFA",
      email: "info@smkn1sby.sch.id",
      phone: "081234567890",
      address: "Jl. SMEA No.4, Wonokromo, Surabaya, Jawa Timur",
      description: "Sekolah Menengah Kejuruan Pusat Keunggulan dengan fokus pada Teknologi Informasi, Rekayasa Manufaktur, dan Desain Industri.",
      productsCount: 24,
      transactionsVal: 450000000,
      verification: "Verified",
      status: "Aktif",
      rating: 4.8,
      responseRate: 95,
      departments: ["Rekayasa Perangkat Lunak (RPL)", "Teknik Permesinan", "Desain Komunikasi Visual (DKV)"],
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbbQ2Eh1hbtOKROPeePYnSTQONJUuxUDjm8doNpvJPGO1XdZjdVGG7oFKI8kh0_akgiSdlkLjXORI8fl_YYcxz5gMg-I0HQA_IUnAamhe3Ua17DMd_aZk0zSjRZdQ5xPhrRR_1QC7PYIEYAy-OI2T7GyXdcvJrJSc1EHlRwtS4z_AVGhWuWbq1ctslB5E_PoXUsNLkr5YFkqIyr9xXUdedwuP-bWZC0AnbYuyNjfh-tnXKCl_qFE4ETWaV7mnMKBaEUo5niebSV3c",
      popularProducts: [
        { name: "Jasa Pembuatan Website", department: "Oleh Jurusan RPL", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBadKllD0h92YyWXNLdnHCCTtbOF3srIIfs15ripnkDhiRzjh9G0J7_5Y4ylMwMf4jt__tSEeGMMiKabalMdS_9jJqYSaF1HbhAIEqCGQuY3GiZUlXeh2Wuu9H9d3HgWNPksAnWjn9n_-P-UN0RC2ecaneaDZR5mAZJC0r3F4QbE6YB_w6lAuk0iVTojbG7wvmExnOlLTvVTeA3qqZiASYe6Zg_Ixsrh1ip7wlzO4M6URyQHJfvJzU5ws6erXqBT7nEo0PLNjzMB2E" },
        { name: "Produksi Sparepart Motor", department: "Oleh Teknik Mesin", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXGRk4LceRcUDP5HXjgVSSiyAPcLFKRF4b-buN8lYFeNo9HkwMhxEwer--z8fnPgUXcBMOqNgoPe3zYVuH4qSvxPakBjiGheyxLSf04tXoPOKGM6lKuHJpIEklDxHusdRjmZ-awaH8tMAON-gpVPjW88qZG06Rj768RByDHzuggww2s-Xg41S0N_k--S4e6Lk7AfklJVN1P2z6BqxuFymCP8QR6JiQv-3Z69aUxEgcUeYQBVxqlNo0K1duV6Y2xdJNgfgFY3KiycY" },
        { name: "Layanan Desain Logo", department: "Oleh Jurusan DKV", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCb6rFEatFJue3vsG1gJ81C9l_To3vI_k27h5cnPiiOYqkdQmKfAXf2MAwCMIjxSflf0GxvtpuK4bt4w8IhaUhF-d-Nuj-spR7lcUxwgOlXoylJE5gk5rBT-4oiNonQZFNFDed4P-dNIHVykHagm6RjN7AZ2dem6iCNeLDlGnC2pHBvl6752NOx8OjYXEnkDWk46HNjFTHCba4LsnL3lIgfe9kdmDH0OApYO6GsK06EjgJ8RB6J5wE203w_4NS9heGQPb3hvsyeg7M" }
      ],
      documents: [
        { name: "MOU_Kemitraan_2024.pdf", uploadDate: "12 Jan 2024" },
        { name: "Sertifikat_Akreditasi_A.pdf", uploadDate: "05 Feb 2024" }
      ]
    },
    {
      id: "sch-2",
      name: "SMK Telkom Malang",
      location: "Malang, Jatim",
      pic: "Ani Wijaya, S.Kom",
      picRole: "Kepala Hubungan Industri",
      email: "ani.wijaya@smktelkom-mlg.sch.id",
      phone: "082198765432",
      address: "Jl. Danau Ranau No.1, Sawojajar, Malang, Jawa Timur",
      description: "Lembaga pendidikan vokasi terkemuka bidang teknologi digital, pemrograman, rekayasa IoT, serta jaringan komunikasi serat optik.",
      productsCount: 18,
      transactionsVal: 320000000,
      verification: "Waiting",
      status: "Aktif",
      rating: 4.6,
      responseRate: 92,
      departments: ["Rekayasa Perangkat Lunak (RPL)", "Teknik Komputer & Jaringan (TKJ)"],
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbbQ2Eh1hbtOKROPeePYnSTQONJUuxUDjm8doNpvJPGO1XdZjdVGG7oFKI8kh0_akgiSdlkLjXORI8fl_YYcxz5gMg-I0HQA_IUnAamhe3Ua17DMd_aZk0zSjRZdQ5xPhrRR_1QC7PYIEYAy-OI2T7GyXdcvJrJSc1EHlRwtS4z_AVGhWuWbq1ctslB5E_PoXUsNLkr5YFkqIyr9xXUdedwuP-bWZC0AnbYuyNjfh-tnXKCl_qFE4ETWaV7mnMKBaEUo5niebSV3c",
      popularProducts: [
        { name: "Sistem Manajemen Inventaris", department: "Oleh Jurusan RPL", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBadKllD0h92YyWXNLdnHCCTtbOF3srIIfs15ripnkDhiRzjh9G0J7_5Y4ylMwMf4jt__tSEeGMMiKabalMdS_9jJqYSaF1HbhAIEqCGQuY3GiZUlXeh2Wuu9H9d3HgWNPksAnWjn9n_-P-UN0RC2ecaneaDZR5mAZJC0r3F4QbE6YB_w6lAuk0iVTojbG7wvmExnOlLTvVTeA3qqZiASYe6Zg_Ixsrh1ip7wlzO4M6URyQHJfvJzU5ws6erXqBT7nEo0PLNjzMB2E" },
        { name: "Instalasi Jaringan Fiber Optic", department: "Oleh Jurusan TKJ", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAXGRk4LceRcUDP5HXjgVSSiyAPcLFKRF4b-buN8lYFeNo9HkwMhxEwer--z8fnPgUXcBMOqNgoPe3zYVuH4qSvxPakBjiGheyxLSf04tXoPOKGM6lKuHJpIEklDxHusdRjmZ-awaH8tMAON-gpVPjW88qZG06Rj768RByDHzuggww2s-Xg41S0N_k--S4e6Lk7AfklJVN1P2z6BqxuFymCP8QR6JiQv-3Z69aUxEgcUeYQBVxqlNo0K1duV6Y2xdJNgfgFY3KiycY" }
      ],
      documents: [
        { name: "MoU_Super_Admin_TEFA.pdf", uploadDate: "20 Jan 2024" }
      ]
    },
    {
      id: "sch-3",
      name: "SMK Negeri 2 Jakarta",
      location: "Jakarta Pusat, DKI",
      pic: "Rahmat Hidayat, M.T",
      picRole: "Kepala Hubinmas / Manager TEFA",
      email: "hubin@smkn2jkt.sch.id",
      phone: "085712345678",
      address: "Jl. Batu No.3, Gambir, Jakarta Pusat, DKI Jakarta",
      description: "Menghasilkan lulusan siap kerja bersertifikasi internasional di bidang Rekayasa Mekatronika, Multimedia Kreatif, dan TKJ.",
      productsCount: 31,
      transactionsVal: 580000000,
      verification: "Rejected",
      status: "Nonaktif",
      rating: 4.2,
      responseRate: 88,
      departments: ["Multimedia / Kreatif", "Teknik Komputer & Jaringan (TKJ)", "Teknik Otomotif"],
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbbQ2Eh1hbtOKROPeePYnSTQONJUuxUDjm8doNpvJPGO1XdZjdVGG7oFKI8kh0_akgiSdlkLjXORI8fl_YYcxz5gMg-I0HQA_IUnAamhe3Ua17DMd_aZk0zSjRZdQ5xPhrRR_1QC7PYIEYAy-OI2T7GyXdcvJrJSc1EHlRwtS4z_AVGhWuWbq1ctslB5E_PoXUsNLkr5YFkqIyr9xXUdedwuP-bWZC0AnbYuyNjfh-tnXKCl_qFE4ETWaV7mnMKBaEUo5niebSV3c",
      popularProducts: [
        { name: "Jasa Animasi & Video Promosi", department: "Oleh Jurusan Multimedia", image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCb6rFEatFJue3vsG1gJ81C9l_To3vI_k27h5cnPiiOYqkdQmKfAXf2MAwCMIjxSflf0GxvtpuK4bt4w8IhaUhF-d-Nuj-spR7lcUxwgOlXoylJE5gk5rBT-4oiNonQZFNFDed4P-dNIHVykHagm6RjN7AZ2dem6iCNeLDlGnC2pHBvl6752NOx8OjYXEnkDWk46HNjFTHCba4LsnL3lIgfe9kdmDH0OApYO6GsK06EjgJ8RB6J5wE203w_4NS9heGQPb3hvsyeg7M" }
      ],
      documents: [
        { name: "Sertifikat_Akreditasi_Lembaga.pdf", uploadDate: "02 Feb 2024" }
      ]
    }
  ]);

  // Active School Selection for Detailed Profiling Tab
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>("sch-1");

  // --- Filtering States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [verificationFilter, setVerificationFilter] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");

  // --- Modal Forms States ---
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isMessageModalOpen, setIsMessageModalOpen] = useState(false);

  // Direct messaging logs simulation state
  const [messages, setMessages] = useState<{ sender: "admin" | "school"; text: string; time: string }[]>([
    { sender: "school", text: "Selamat siang admin TEFA Connect, kami sudah mengunggah berkas MOU kemitraan yang baru untuk divalidasi.", time: "10:30" },
    { sender: "admin", text: "Selamat siang. Baik, tim kami sedang memverifikasi dokumen akreditasi dan data program keahlian Anda. Mohon ditunggu.", time: "10:45" },
  ]);
  const [typedMessage, setTypedMessage] = useState("");

  // Form Fields for Add/Edit
  const [formName, setFormName] = useState("");
  const [formLocation, setFormLocation] = useState("");
  const [formPic, setFormPic] = useState("");
  const [formPicRole, setFormPicRole] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formAddress, setFormAddress] = useState("");
  const [formDescription, setFormDescription] = useState("");
  const [formVerification, setFormVerification] = useState<"Verified" | "Waiting" | "Rejected">("Waiting");
  const [formDepartments, setFormDepartments] = useState("");

  // Toast feedback notifications
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // --- Computational Calculations for Bento Summary Stats ---
  const totalSchools = schools.length;
  const activeSchools = schools.filter(s => s.status === "Aktif").length;
  const pendingSchools = schools.filter(s => s.verification === "Waiting").length;
  const totalProducts = schools.reduce((acc, curr) => acc + curr.productsCount, 0);
  const totalTransactionsVal = schools.reduce((acc, curr) => acc + curr.transactionsVal, 0);

  // Format currency value helper
  const formatRupiah = (val: number) => {
    if (val >= 1000000000) {
      return `Rp ${(val / 1000000000).toFixed(1)}B`;
    }
    return `Rp ${(val / 1000000).toFixed(0)}M`;
  };

  // --- Filtering Logic ---
  const filteredSchools = schools.filter(school => {
    const matchesSearch = school.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          school.pic.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          school.location.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLocation = locationFilter === "" || school.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesVerification = verificationFilter === "" || school.verification === verificationFilter;
    const matchesDepartment = departmentFilter === "" || school.departments.some(d => d.toLowerCase().includes(departmentFilter.toLowerCase()));

    return matchesSearch && matchesLocation && matchesVerification && matchesDepartment;
  });

  const currentSelectedSchool = schools.find(s => s.id === selectedSchoolId) || schools[0] || null;

  // --- Actions & Workflows ---

  // Handle Add School submit
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formLocation.trim() || !formPic.trim() || !formEmail.trim()) {
      showToast("Nama Sekolah, Lokasi, PIC, dan Email wajib diisi!", "error");
      return;
    }

    const deptArray = formDepartments.split(",").map(d => d.trim()).filter(Boolean);
    const textHash = formName.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);

    const newSchool: SchoolItem = {
      id: `sch-${schools.length + 1}-${textHash}`,
      name: formName,
      location: formLocation,
      pic: formPic,
      picRole: formPicRole || "Kepala Hubungan TEFA",
      email: formEmail,
      phone: formPhone || "0812xxxxxx",
      address: formAddress || "Alamat lengkap sekolah",
      description: formDescription || "Sekolah Menengah Kejuruan mitra platform TEFA Connect.",
      productsCount: 0,
      transactionsVal: 0,
      verification: formVerification,
      status: "Aktif",
      rating: 5.0,
      responseRate: 100,
      departments: deptArray.length > 0 ? deptArray : ["Rekayasa Perangkat Lunak (RPL)"],
      logo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCbbQ2Eh1hbtOKROPeePYnSTQONJUuxUDjm8doNpvJPGO1XdZjdVGG7oFKI8kh0_akgiSdlkLjXORI8fl_YYcxz5gMg-I0HQA_IUnAamhe3Ua17DMd_aZk0zSjRZdQ5xPhrRR_1QC7PYIEYAy-OI2T7GyXdcvJrJSc1EHlRwtS4z_AVGhWuWbq1ctslB5E_PoXUsNLkr5YFkqIyr9xXUdedwuP-bWZC0AnbYuyNjfh-tnXKCl_qFE4ETWaV7mnMKBaEUo5niebSV3c",
      popularProducts: [],
      documents: [{ name: "Dokumen_Pendaftaran.pdf", uploadDate: new Date().toLocaleDateString("id-ID", { day: '2-digit', month: 'short', year: 'numeric' }) }]
    };

    setSchools(prev => [...prev, newSchool]);
    setSelectedSchoolId(newSchool.id);
    setIsAddModalOpen(false);
    resetForm();
    showToast(`Sekolah baru "${formName}" berhasil didaftarkan!`);
  };

  // Open edit modal and populate data
  const openEditModal = (school: SchoolItem) => {
    setFormName(school.name);
    setFormLocation(school.location);
    setFormPic(school.pic);
    setFormPicRole(school.picRole);
    setFormEmail(school.email);
    setFormPhone(school.phone);
    setFormAddress(school.address);
    setFormDescription(school.description);
    setFormVerification(school.verification);
    setFormDepartments(school.departments.join(", "));
    setIsEditModalOpen(true);
  };

  // Handle Edit School submit
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentSelectedSchool) return;

    const deptArray = formDepartments.split(",").map(d => d.trim()).filter(Boolean);

    setSchools(prev => prev.map(s => 
      s.id === currentSelectedSchool.id
        ? {
            ...s,
            name: formName,
            location: formLocation,
            pic: formPic,
            picRole: formPicRole,
            email: formEmail,
            phone: formPhone,
            address: formAddress,
            description: formDescription,
            verification: formVerification,
            departments: deptArray.length > 0 ? deptArray : s.departments
          }
        : s
    ));

    setIsEditModalOpen(false);
    showToast(`Data sekolah "${formName}" berhasil diperbarui!`);
  };

  // Handle direct verification actions
  const changeVerification = (id: string, status: "Verified" | "Waiting" | "Rejected") => {
    setSchools(prev => prev.map(s => 
      s.id === id ? { ...s, verification: status } : s
    ));

    if (status === "Verified") {
      showToast("Sekolah telah diverifikasi dengan sukses!", "success");
    } else if (status === "Rejected") {
      showToast("Permohonan verifikasi sekolah ditolak.", "error");
    } else {
      showToast("Permohonan dikembalikan ke antrean menunggu.", "info");
    }
  };

  // Toggle school operational active status
  const toggleSchoolActive = (id: string, name: string, currentStatus: "Aktif" | "Nonaktif") => {
    const nextStatus = currentStatus === "Aktif" ? "Nonaktif" : "Aktif";
    setSchools(prev => prev.map(s => 
      s.id === id ? { ...s, status: nextStatus } : s
    ));

    if (nextStatus === "Nonaktif") {
      showToast(`Sekolah "${name}" dinonaktifkan sementara dari ekosistem TEFA.`, "error");
    } else {
      showToast(`Sekolah "${name}" berhasil diaktifkan kembali!`, "success");
    }
  };

  // Send a direct chat message
  const sendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    setMessages(prev => [
      ...prev,
      { sender: "admin", text: typedMessage, time: new Date().toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' }) }
    ]);
    setTypedMessage("");

    // Simulate automatic system responses after 1.5 seconds
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { sender: "school", text: "Terima kasih responnya admin, kami akan segera melengkapi persyaratan jika ada kekurangan.", time: new Date().toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit' }) }
      ]);
    }, 1500);
  };

  // Clear modal forms helper
  const resetForm = () => {
    setFormName("");
    setFormLocation("");
    setFormPic("");
    setFormPicRole("");
    setFormEmail("");
    setFormPhone("");
    setFormAddress("");
    setFormDescription("");
    setFormVerification("Waiting");
    setFormDepartments("");
  };

  return (
    <div className="space-y-stack-lg animate-fadeIn relative">
      {/* Dynamic Toast Feedback Overlay */}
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

      {/* Title Header Section */}
      <header className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
        <div>
          <h2 className="font-headline text-headline-lg text-primary font-black tracking-tight">Manajemen Sekolah</h2>
          <p className="text-sm text-on-surface-variant">Kelola ekosistem SMK mitra, verifikasi profil TEFA, monitoring produk, dan rekam penjualan.</p>
        </div>
        <button 
          onClick={() => {
            resetForm();
            setIsAddModalOpen(true);
          }}
          className="bg-primary text-on-primary px-5 py-2.5 rounded-xl font-label-md text-sm font-bold flex items-center gap-2 hover:bg-secondary transition-all active:scale-[0.98] cursor-pointer shadow-xs self-start sm:self-auto"
        >
          <span className="material-symbols-outlined text-[18px]">add</span>
          Tambah Sekolah Baru
        </button>
      </header>

      {/* Summary Stat Bento Cards Row */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter">
        {/* Card 1 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2.5 bg-primary-fixed text-primary rounded-lg">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>school</span>
            </div>
            <span className="text-[10px] text-secondary font-extrabold flex items-center gap-0.5">
              <span className="material-symbols-outlined text-[12px] font-bold">trending_up</span> +12
            </span>
          </div>
          <p className="text-xs text-on-surface-variant font-medium">Total Sekolah</p>
          <h3 className="font-headline text-2xl font-black text-primary mt-1">{totalSchools}</h3>
        </div>

        {/* Card 2 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2.5 bg-green-50 text-green-700 rounded-lg border border-green-100">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>task_alt</span>
            </div>
            <span className="text-[10px] text-green-700 font-extrabold">{((activeSchools / totalSchools) * 100).toFixed(0)}% Aktif</span>
          </div>
          <p className="text-xs text-on-surface-variant font-medium">Sekolah Aktif</p>
          <h3 className="font-headline text-2xl font-black text-primary mt-1">{activeSchools}</h3>
        </div>

        {/* Card 3 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2.5 bg-amber-50 text-amber-700 rounded-lg border border-amber-100">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>pending_actions</span>
            </div>
            {pendingSchools > 0 && (
              <span className="w-2.5 h-2.5 rounded-full bg-amber-600 animate-ping"></span>
            )}
          </div>
          <p className="text-xs text-on-surface-variant font-medium">Sekolah Pending</p>
          <h3 className="font-headline text-2xl font-black text-amber-700 mt-1">{pendingSchools}</h3>
        </div>

        {/* Card 4 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2.5 bg-surface-container-highest text-primary rounded-lg">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant font-medium">Total Produk TEFA</p>
          <h3 className="font-headline text-2xl font-black text-primary mt-1">{totalProducts} Item</h3>
        </div>

        {/* Card 5 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl border border-outline-variant shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <div className="p-2.5 bg-secondary-container text-on-secondary-container rounded-lg">
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance_wallet</span>
            </div>
          </div>
          <p className="text-xs text-on-surface-variant font-medium">Total Transaksi</p>
          <h3 className="font-headline text-2xl font-black text-primary mt-1">{formatRupiah(totalTransactionsVal)}</h3>
        </div>
      </section>

      {/* Filter Options Bar */}
      <section className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant shadow-xs flex flex-wrap items-center gap-4">
        {/* Live Search queries */}
        <div className="flex-1 min-w-[280px] relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama sekolah, PIC, atau kota..."
            className="w-full pl-10 pr-4 py-2 bg-surface border border-outline-variant rounded-lg text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all text-sm font-semibold"
          />
        </div>

        {/* Location Dropdown */}
        <select 
          value={locationFilter}
          onChange={(e) => setLocationFilter(e.target.value)}
          className="px-4 py-2 bg-surface border border-outline-variant rounded-lg text-sm font-semibold text-primary outline-none focus:border-secondary cursor-pointer"
        >
          <option value="">Semua Lokasi</option>
          <option value="Surabaya">Surabaya</option>
          <option value="Malang">Malang</option>
          <option value="Jakarta">Jakarta</option>
          <option value="Jatim">Jawa Timur</option>
          <option value="DKI">DKI Jakarta</option>
        </select>

        {/* Verification Status Dropdown */}
        <select 
          value={verificationFilter}
          onChange={(e) => setVerificationFilter(e.target.value)}
          className="px-4 py-2 bg-surface border border-outline-variant rounded-lg text-sm font-semibold text-primary outline-none focus:border-secondary cursor-pointer"
        >
          <option value="">Status Verifikasi</option>
          <option value="Verified">Verified</option>
          <option value="Waiting">Waiting</option>
          <option value="Rejected">Rejected</option>
        </select>

        {/* Speciality Majors Dropdown */}
        <select 
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="px-4 py-2 bg-surface border border-outline-variant rounded-lg text-sm font-semibold text-primary outline-none focus:border-secondary cursor-pointer"
        >
          <option value="">Jurusan Unggulan</option>
          <option value="RPL">RPL</option>
          <option value="Mesin">Mesin / Mekatronika</option>
          <option value="DKV">DKV / Multimedia</option>
          <option value="TKJ">TKJ</option>
        </select>

        {/* Clear filter triggers */}
        <button 
          onClick={() => {
            setSearchQuery("");
            setLocationFilter("");
            setVerificationFilter("");
            setDepartmentFilter("");
            showToast("Filter pencarian direset kembali ke awal.", "info");
          }}
          className="p-2 border border-outline-variant rounded-lg text-on-surface-variant hover:bg-surface-container-high hover:text-primary transition-all duration-150 cursor-pointer active:scale-95"
          title="Reset Filter"
        >
          <span className="material-symbols-outlined text-[20px] block">filter_alt_off</span>
        </button>
      </section>

      {/* Main School Listing Table */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high/60 border-b border-outline-variant">
              <tr className="text-on-surface-variant font-label-md text-label-md text-xs uppercase tracking-wider">
                <th className="px-6 py-4">Nama Sekolah</th>
                <th className="px-6 py-4">Lokasi</th>
                <th className="px-6 py-4">PIC Utama</th>
                <th className="px-6 py-4">Katalog Produk</th>
                <th className="px-6 py-4">Total Penjualan</th>
                <th className="px-6 py-4">Verifikasi</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filteredSchools.length > 0 ? (
                filteredSchools.map((school) => {
                  const isCurrentlySelected = selectedSchoolId === school.id;
                  return (
                    <tr 
                      key={school.id}
                      onClick={() => setSelectedSchoolId(school.id)}
                      className={`transition-colors duration-150 group cursor-pointer ${
                        isCurrentlySelected 
                          ? "bg-primary-fixed/20 hover:bg-primary-fixed/30" 
                          : "hover:bg-surface-container"
                      }`}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded bg-primary-container text-on-primary-container flex items-center justify-center font-black text-sm shadow-xs">
                            {school.name.split(" ").filter(w => w.toUpperCase() !== "SMK" && w.toUpperCase() !== "NEGERI").map(w => w[0]).slice(0, 2).join("").toUpperCase() || "SM"}
                          </div>
                          <span className="font-bold text-primary text-sm">{school.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-body-md text-sm font-semibold">{school.location}</td>
                      <td className="px-6 py-4 text-body-md text-sm text-on-surface-variant">{school.pic}</td>
                      <td className="px-6 py-4 text-body-md text-sm text-on-surface-variant font-bold">{school.productsCount} Item</td>
                      <td className="px-6 py-4 text-body-md text-sm font-extrabold text-primary">{formatRupiah(school.transactionsVal)}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-caption font-bold text-[10px] ${
                          school.verification === "Verified"
                            ? "bg-green-100 text-green-700 border border-green-200"
                            : school.verification === "Waiting"
                              ? "bg-amber-100 text-amber-700 border border-amber-200"
                              : "bg-red-100 text-red-700 border border-red-200"
                        }`}>
                          {school.verification}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-caption font-bold text-[10px] ${
                          school.status === "Aktif"
                            ? "bg-green-50 text-green-700"
                            : "bg-red-50 text-red-700"
                        }`}>
                          {school.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex justify-end gap-1">
                          {/* Details action */}
                          <button 
                            onClick={() => setSelectedSchoolId(school.id)}
                            className="p-1.5 text-secondary hover:bg-secondary-fixed/50 rounded-lg transition-colors cursor-pointer"
                            title="Tampilkan Profil Rinci"
                          >
                            <span className="material-symbols-outlined text-[18px]">visibility</span>
                          </button>
                          
                          {/* Edit triggers */}
                          <button 
                            onClick={() => {
                              setSelectedSchoolId(school.id);
                              openEditModal(school);
                            }}
                            className="p-1.5 text-on-surface-variant hover:bg-surface-container-high rounded-lg transition-colors cursor-pointer"
                            title="Edit Data"
                          >
                            <span className="material-symbols-outlined text-[18px]">edit</span>
                          </button>

                          {/* Operational Active states */}
                          <button 
                            onClick={() => toggleSchoolActive(school.id, school.name, school.status)}
                            className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                              school.status === "Aktif" 
                                ? "text-on-surface-variant hover:bg-red-50 hover:text-error" 
                                : "text-on-surface-variant hover:bg-green-50 hover:text-green-700"
                            }`}
                            title={school.status === "Aktif" ? "Nonaktifkan Sekolah" : "Aktifkan Sekolah"}
                          >
                            <span className="material-symbols-outlined text-[18px]">
                              {school.status === "Aktif" ? "block" : "check_circle"}
                            </span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-on-surface-variant font-medium text-sm">
                    <div className="flex flex-col items-center gap-2">
                      <span className="material-symbols-outlined text-4xl text-outline-variant">school</span>
                      <span>Tidak ditemukan sekolah yang cocok dengan kriteria pencarian.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Database pagination indicator */}
        <div className="px-6 py-4 bg-surface-container-high/40 border-t border-outline-variant flex justify-between items-center text-xs">
          <p className="font-caption text-caption text-on-surface-variant font-bold">
            Menampilkan {filteredSchools.length} dari {schools.length} sekolah terdaftar
          </p>
          <div className="flex gap-1">
            <button 
              onClick={() => showToast("Halaman pertama sudah termuat", "info")}
              className="px-2.5 py-1 border border-outline-variant rounded-md hover:bg-surface-container-high cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] block">chevron_left</span>
            </button>
            <button 
              onClick={() => showToast("Anda sudah berada di halaman terakhir", "info")}
              className="px-2.5 py-1 border border-outline-variant rounded-md hover:bg-surface-container-high cursor-pointer transition-colors"
            >
              <span className="material-symbols-outlined text-[16px] block">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* Comprehensive School Profile Detail Panel */}
      {currentSelectedSchool && (
        <section className="mt-8 bg-surface-container-lowest rounded-2xl border border-outline-variant shadow-lg overflow-hidden animate-fadeIn">
          {/* Header segment overlay */}
          <div className="bg-primary px-8 py-7 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-on-primary">
            <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-center">
              <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center font-black text-xl border border-white/20 uppercase">
                {currentSelectedSchool.name.split(" ").filter(w => w.toUpperCase() !== "SMK" && w.toUpperCase() !== "NEGERI").map(w => w[0]).slice(0, 2).join("").toUpperCase() || "SM"}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-headline text-lg font-bold tracking-tight">{currentSelectedSchool.name}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider uppercase ${
                    currentSelectedSchool.verification === "Verified" 
                      ? "bg-green-500 text-white shadow-xs" 
                      : currentSelectedSchool.verification === "Waiting" 
                        ? "bg-amber-500 text-white shadow-xs animate-pulse-subtle" 
                        : "bg-red-500 text-white shadow-xs"
                  }`}>
                    {currentSelectedSchool.verification}
                  </span>
                </div>
                <p className="text-xs text-on-primary/75 mt-1 font-medium max-w-xl">{currentSelectedSchool.description}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-[11px] text-on-primary/60 font-semibold">
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">location_on</span> 
                    {currentSelectedSchool.address}
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="material-symbols-outlined text-[14px]">mail</span> 
                    {currentSelectedSchool.email}
                  </span>
                </div>
              </div>
            </div>

            {/* Direct primary workflows */}
            <div className="flex gap-3 self-start md:self-auto">
              <button 
                onClick={() => openEditModal(currentSelectedSchool)}
                className="bg-white/10 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-white/20 transition-all cursor-pointer border border-white/10 active:scale-95"
              >
                <span className="material-symbols-outlined text-[16px]">edit</span>
                Edit Data
              </button>
              <button 
                onClick={() => setIsMessageModalOpen(true)}
                className="bg-secondary text-on-secondary px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-secondary-container transition-all cursor-pointer shadow-xs active:scale-95"
              >
                <span className="material-symbols-outlined text-[16px]">send</span>
                Kirim Pesan
              </button>
            </div>
          </div>

          {/* Tabular data split rows */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter p-8">
            {/* Left: PIC Profiling, departments, and products */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h4 className="font-label-md text-xs font-extrabold uppercase tracking-wider text-primary mb-4 pb-1 border-b-2 border-secondary w-fit">
                  Profil &amp; Jurusan Unggulan
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-surface-container-low/40 p-5 rounded-xl border border-outline-variant/30 text-sm font-semibold text-primary">
                  <div>
                    <label className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block mb-1">Nama PIC Sekolah</label>
                    <p className="text-primary font-bold">{currentSelectedSchool.pic}</p>
                  </div>
                  <div>
                    <label className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block mb-1">Jabatan PIC</label>
                    <p className="text-primary font-bold">{currentSelectedSchool.picRole}</p>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider block mb-2">Jurusan Unggulan Terdaftar</label>
                    <div className="flex flex-wrap gap-2">
                      {currentSelectedSchool.departments.map((dept, index) => (
                        <span key={index} className="px-3 py-1.5 bg-surface-container-high rounded-xl text-xs font-bold text-primary">
                          {dept}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Product catalog simulation details */}
              <div>
                <h4 className="font-label-md text-xs font-extrabold uppercase tracking-wider text-primary mb-4 pb-1 border-b-2 border-secondary w-fit">
                  Produk TEFA Terpopuler ({currentSelectedSchool.popularProducts.length})
                </h4>
                {currentSelectedSchool.popularProducts.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {currentSelectedSchool.popularProducts.map((prod, idx) => (
                      <div key={idx} className="border border-outline-variant rounded-xl overflow-hidden shadow-2xs hover:shadow-md transition-shadow group flex flex-col justify-between">
                        <img 
                          src={prod.image} 
                          alt={prod.name}
                          className="w-full h-32 object-cover border-b border-outline-variant"
                        />
                        <div className="p-3 bg-surface-container-lowest flex-1 flex flex-col justify-between">
                          <div>
                            <p className="font-bold text-primary text-xs leading-snug">{prod.name}</p>
                            <p className="text-[10px] text-on-surface-variant font-semibold mt-1">{prod.department}</p>
                          </div>
                          <span className="text-[10px] text-secondary font-bold hover:underline cursor-pointer inline-flex items-center gap-0.5 mt-2 self-start">
                            Lihat di Pasar
                            <span className="material-symbols-outlined text-[10px]">arrow_outward</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8 bg-surface-container-low/25 border border-dashed border-outline-variant rounded-xl text-on-surface-variant text-xs font-semibold">
                    <span className="material-symbols-outlined text-3xl text-outline-variant mb-1 block">inventory_2</span>
                    Belum ada katalog produk TEFA yang diterbitkan oleh sekolah ini.
                  </div>
                )}
              </div>
            </div>

            {/* Right: stats and upload documents */}
            <div className="lg:col-span-4 lg:border-l lg:border-outline-variant lg:pl-8 space-y-6">
              <div>
                <h4 className="font-label-md text-xs font-extrabold uppercase tracking-wider text-primary mb-4">
                  Ringkasan Kinerja
                </h4>
                <div className="space-y-3 font-semibold text-sm">
                  <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-xl border border-outline-variant/20">
                    <span className="text-on-surface-variant">Katalog Aktif</span>
                    <span className="text-primary font-bold">{currentSelectedSchool.productsCount} Item</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-xl border border-outline-variant/20">
                    <span className="text-on-surface-variant">Rating Kemitraan</span>
                    <span className="flex items-center gap-0.5 text-secondary font-bold">
                      {currentSelectedSchool.rating} 
                      <span className="material-symbols-outlined text-[14px] text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-surface-container-low rounded-xl border border-outline-variant/20">
                    <span className="text-on-surface-variant">Tingkat Respon</span>
                    <span className="text-primary font-bold">{currentSelectedSchool.responseRate}%</span>
                  </div>
                </div>
              </div>

              {/* Working Partnership Documents */}
              <div>
                <h4 className="font-label-md text-xs font-extrabold uppercase tracking-wider text-primary mb-3">
                  Dokumen Kerja Sama
                </h4>
                <div className="space-y-2">
                  {currentSelectedSchool.documents.map((doc, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 border border-outline-variant rounded-xl bg-surface-container-lowest hover:bg-surface-container transition-colors duration-150">
                      <span className="material-symbols-outlined text-error text-[24px]">picture_as_pdf</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-primary truncate leading-tight">{doc.name}</p>
                        <p className="text-[9px] text-on-surface-variant font-semibold mt-0.5">Uploaded {doc.uploadDate}</p>
                      </div>
                      <button 
                        onClick={() => showToast(`Mengunduh berkas ${doc.name}...`, "info")}
                        className="text-on-surface-variant hover:text-secondary cursor-pointer"
                        title="Unduh PDF"
                      >
                        <span className="material-symbols-outlined text-[18px]">download</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admin Validation Actions */}
              <div className="pt-4 border-t border-outline-variant space-y-3">
                <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Tindakan Admin</p>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => changeVerification(currentSelectedSchool.id, "Verified")}
                    disabled={currentSelectedSchool.verification === "Verified"}
                    className="bg-green-600 text-white py-2.5 rounded-xl font-label-md text-xs font-bold hover:bg-green-700 transition-colors shadow-xs active:scale-95 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                  >
                    Setujui (Approve)
                  </button>
                  <button 
                    onClick={() => changeVerification(currentSelectedSchool.id, "Rejected")}
                    disabled={currentSelectedSchool.verification === "Rejected"}
                    className="bg-error text-white py-2.5 rounded-xl font-label-md text-xs font-bold hover:bg-error/90 transition-colors shadow-xs active:scale-95 cursor-pointer disabled:opacity-50 disabled:pointer-events-none"
                  >
                    Tolak (Reject)
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* MODAL: Tambah Sekolah Baru */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-surface rounded-2xl border border-outline-variant shadow-2xl w-full max-w-2xl overflow-hidden animate-scaleIn">
            <header className="bg-primary px-8 py-5 flex justify-between items-center text-on-primary">
              <h2 className="font-headline text-lg font-bold">Registrasi Sekolah Baru</h2>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-on-primary/70 hover:text-on-primary transition-colors cursor-pointer border-none bg-transparent"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </header>

            <form onSubmit={handleAddSubmit} className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-5 overflow-y-auto max-h-[75vh]">
              {/* Name */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nama Lembaga SMK</label>
                <input 
                  type="text" 
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Contoh: SMK Negeri 4 Bandung"
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              {/* Location & Address */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Lokasi Ringkas (Kota, Prov)</label>
                <input 
                  type="text" 
                  required
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  placeholder="Contoh: Bandung, Jabar"
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Email Sekolah</label>
                <input 
                  type="email" 
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="info@sekolah.sch.id"
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Alamat Lengkap</label>
                <input 
                  type="text" 
                  value={formAddress}
                  onChange={(e) => setFormAddress(e.target.value)}
                  placeholder="Masukkan alamat lengkap sekolah"
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              {/* PIC Info */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nama PIC Utama</label>
                <input 
                  type="text" 
                  required
                  value={formPic}
                  onChange={(e) => setFormPic(e.target.value)}
                  placeholder="Nama Lengkap & Gelar"
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Jabatan PIC</label>
                <input 
                  type="text" 
                  value={formPicRole}
                  onChange={(e) => setFormPicRole(e.target.value)}
                  placeholder="Contoh: Kepala Sekolah / Manajer TEFA"
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nomor Handphone / WhatsApp</label>
                <input 
                  type="tel" 
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="08xxxxxxxx"
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Status Awal Verifikasi</label>
                <select 
                  value={formVerification}
                  onChange={(e) => setFormVerification(e.target.value as "Verified" | "Waiting" | "Rejected")}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary cursor-pointer"
                >
                  <option value="Waiting">Waiting (Menunggu Verifikasi)</option>
                  <option value="Verified">Verified (Sudah Terverifikasi)</option>
                  <option value="Rejected">Rejected (Ditolak)</option>
                </select>
              </div>

              {/* Departments */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Jurusan Unggulan (Pisahkan dengan koma)</label>
                <input 
                  type="text" 
                  value={formDepartments}
                  onChange={(e) => setFormDepartments(e.target.value)}
                  placeholder="RPL, Teknik Permesinan, DKV"
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Deskripsi Singkat</label>
                <textarea 
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Tulis deskripsi singkat profil sekolah..."
                  rows={2}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              {/* Submit Buttons */}
              <div className="sm:col-span-2 flex justify-end gap-3 mt-3">
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-5 py-2 bg-surface border border-outline-variant text-on-surface-variant rounded-xl text-xs font-bold hover:bg-surface-container-high cursor-pointer"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-primary text-on-primary rounded-xl text-xs font-bold hover:bg-secondary cursor-pointer shadow-xs active:scale-95 transition-all"
                >
                  Daftarkan Sekolah
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Edit Data Sekolah */}
      {isEditModalOpen && currentSelectedSchool && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-surface rounded-2xl border border-outline-variant shadow-2xl w-full max-w-2xl overflow-hidden animate-scaleIn">
            <header className="bg-secondary px-8 py-5 flex justify-between items-center text-on-primary">
              <h2 className="font-headline text-lg font-bold">Edit Profil Sekolah</h2>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-on-primary/70 hover:text-on-primary transition-colors cursor-pointer border-none bg-transparent"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </header>

            <form onSubmit={handleEditSubmit} className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-5 overflow-y-auto max-h-[75vh]">
              {/* Name */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nama Lembaga SMK</label>
                <input 
                  type="text" 
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              {/* Location & Email */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Lokasi Ringkas (Kota, Prov)</label>
                <input 
                  type="text" 
                  required
                  value={formLocation}
                  onChange={(e) => setFormLocation(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Email Sekolah</label>
                <input 
                  type="email" 
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Alamat Lengkap</label>
                <input 
                  type="text" 
                  value={formAddress}
                  onChange={(e) => setFormAddress(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              {/* PIC Info */}
              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nama PIC Utama</label>
                <input 
                  type="text" 
                  required
                  value={formPic}
                  onChange={(e) => setFormPic(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Jabatan PIC</label>
                <input 
                  type="text" 
                  value={formPicRole}
                  onChange={(e) => setFormPicRole(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nomor Handphone / WhatsApp</label>
                <input 
                  type="tel" 
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Status Verifikasi</label>
                <select 
                  value={formVerification}
                  onChange={(e) => setFormVerification(e.target.value as "Verified" | "Waiting" | "Rejected")}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary cursor-pointer"
                >
                  <option value="Waiting">Waiting</option>
                  <option value="Verified">Verified</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              {/* Departments */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Jurusan Unggulan (Pisahkan dengan koma)</label>
                <input 
                  type="text" 
                  value={formDepartments}
                  onChange={(e) => setFormDepartments(e.target.value)}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Deskripsi Singkat</label>
                <textarea 
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  rows={2}
                  className="w-full px-4 py-2 bg-surface-container-lowest border border-outline-variant rounded-xl text-sm font-semibold outline-none focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all"
                />
              </div>

              {/* Submit Buttons */}
              <div className="sm:col-span-2 flex justify-end gap-3 mt-3">
                <button 
                  type="button" 
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-5 py-2 bg-surface border border-outline-variant text-on-surface-variant rounded-xl text-xs font-bold hover:bg-surface-container-high cursor-pointer"
                >
                  Batal
                </button>
                <button 
                  type="submit"
                  className="px-6 py-2 bg-secondary text-white rounded-xl text-xs font-bold hover:bg-primary cursor-pointer shadow-xs active:scale-95 transition-all"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Kirim Pesan / DM Chat simulation */}
      {isMessageModalOpen && currentSelectedSchool && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-surface rounded-2xl border border-outline-variant shadow-2xl w-full max-w-lg overflow-hidden animate-scaleIn flex flex-col h-[520px]">
            {/* Header */}
            <header className="bg-primary px-6 py-4 flex justify-between items-center text-on-primary flex-shrink-0">
              <div>
                <h3 className="font-headline font-bold text-sm leading-tight">Hubungi {currentSelectedSchool.name}</h3>
                <p className="text-[10px] text-on-primary/60 font-semibold mt-0.5">PIC: {currentSelectedSchool.pic}</p>
              </div>
              <button 
                onClick={() => setIsMessageModalOpen(false)}
                className="text-on-primary/70 hover:text-on-primary transition-colors cursor-pointer border-none bg-transparent"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </header>

            {/* Chat Body Container */}
            <div className="flex-1 p-5 overflow-y-auto bg-surface-container-low/30 space-y-4">
              {messages.map((msg, index) => {
                const isAdmin = msg.sender === "admin";
                return (
                  <div key={index} className={`flex ${isAdmin ? "justify-end" : "justify-start"} animate-fadeIn`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-xs font-semibold shadow-2xs leading-relaxed ${
                      isAdmin 
                        ? "bg-primary text-on-primary rounded-tr-none" 
                        : "bg-surface-container-high text-primary rounded-tl-none border border-outline-variant/30"
                    }`}>
                      <p>{msg.text}</p>
                      <span className={`text-[8px] mt-1 block text-right font-medium ${isAdmin ? "text-on-primary/50" : "text-on-surface-variant"}`}>
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Message Input Form */}
            <form onSubmit={sendMessage} className="p-4 border-t border-outline-variant bg-surface-container-lowest flex gap-3 flex-shrink-0 items-center">
              <input 
                type="text"
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
                placeholder="Tulis pesan..."
                className="flex-1 px-4 py-2 bg-surface-container-low border border-outline-variant rounded-xl text-xs font-semibold outline-none focus:ring-1 focus:ring-secondary focus:border-secondary transition-all"
              />
              <button 
                type="submit"
                className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center hover:bg-secondary cursor-pointer shadow-xs active:scale-90 transition-all"
              >
                <span className="material-symbols-outlined text-[16px] block">send</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
