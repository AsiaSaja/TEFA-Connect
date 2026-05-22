'use client';

import { useState } from "react";

interface UserItem {
  id: string;
  name: string;
  email: string;
  role: "Super Admin" | "Admin Sekolah" | "Mitra Industri";
  institution: string;
  status: "Aktif" | "Nonaktif" | "Pending";
  registrationDate: string;
  phone?: string;
}

export default function UserManagement() {
  // --- Mock Database of Users ---
  const [users, setUsers] = useState<UserItem[]>([
    { id: "usr-1", name: "Budi Pratama", email: "budi.pratama@osi.co.id", role: "Super Admin", institution: "OSI Central", status: "Aktif", registrationDate: "12 Jan 2024", phone: "081234567890" },
    { id: "usr-2", name: "Siti Rahayu", email: "srahayu@smkn1jakarta.sch.id", role: "Admin Sekolah", institution: "SMKN 1 Jakarta", status: "Aktif", registrationDate: "05 Feb 2024", phone: "082198765432" },
    { id: "usr-3", name: "Andi Maulana", email: "andi.m@techindustry.id", role: "Mitra Industri", institution: "PT Tech Industry Global", status: "Pending", registrationDate: "10 Mar 2024", phone: "085712345678" },
    { id: "usr-4", name: "Rian Hidayat", email: "rian.h@smkn4bandung.sch.id", role: "Admin Sekolah", institution: "SMKN 4 Bandung", status: "Nonaktif", registrationDate: "20 Mar 2024", phone: "081987654321" },
    { id: "usr-5", name: "Diana Putri", email: "diana.p@globaledu.com", role: "Mitra Industri", institution: "PT Global Edukasi Digital", status: "Aktif", registrationDate: "02 Apr 2024", phone: "081334455667" },
  ]);

  // --- Search & Filter States ---
  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // --- Modal & Form States ---
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserItem | null>(null);

  // Form Fields for Add/Edit
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formRole, setFormRole] = useState<"Super Admin" | "Admin Sekolah" | "Mitra Industri">("Admin Sekolah");
  const [formInstitution, setFormInstitution] = useState("");
  const [formPassword, setFormPassword] = useState("********");
  const [showPassword, setShowPassword] = useState(false);

  // Toast Feedback State
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" | "info" } | null>(null);

  const showToast = (message: string, type: "success" | "error" | "info" = "success") => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // --- Actions ---

  // Generate a random temporary password
  const generateTempPassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%";
    let password = "";
    for (let i = 0; i < 10; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setFormPassword(password);
    showToast("Password sementara baru berhasil digenerate!", "info");
  };

  // Save new user
  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formInstitution.trim()) {
      showToast("Nama, Email, dan Instansi wajib diisi!", "error");
      return;
    }

    const nameHash = formName.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const newUser: UserItem = {
      id: `usr-${users.length + 1}-${nameHash}`,
      name: formName,
      email: formEmail,
      role: formRole,
      institution: formInstitution,
      status: "Pending", // Default new users to pending status for authorization validation
      registrationDate: new Date().toLocaleDateString("id-ID", { day: '2-digit', month: 'short', year: 'numeric' }),
      phone: formPhone
    };

    setUsers(prev => [newUser, ...prev]);
    setIsAddModalOpen(false);
    resetForm();
    showToast(`Pengguna baru "${formName}" berhasil dibuat dengan status Pending!`);
  };

  // Open Edit Modal
  const openEditModal = (user: UserItem) => {
    setSelectedUser(user);
    setFormName(user.name);
    setFormEmail(user.email);
    setFormPhone(user.phone || "");
    setFormRole(user.role);
    setFormInstitution(user.institution);
    setFormPassword("********");
    setIsEditModalOpen(true);
  };

  // Save edits
  const handleEditSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUser) return;
    if (!formName.trim() || !formEmail.trim() || !formInstitution.trim()) {
      showToast("Nama, Email, dan Instansi wajib diisi!", "error");
      return;
    }

    setUsers(prev => prev.map(user => 
      user.id === selectedUser.id 
        ? { ...user, name: formName, email: formEmail, phone: formPhone, role: formRole, institution: formInstitution }
        : user
    ));
    setIsEditModalOpen(false);
    setSelectedUser(null);
    resetForm();
    showToast(`Data pengguna "${formName}" berhasil diperbarui!`);
  };

  // Toggle user active status (block / activate)
  const toggleUserStatus = (id: string, name: string, currentStatus: "Aktif" | "Nonaktif" | "Pending") => {
    const nextStatus = currentStatus === "Aktif" ? "Nonaktif" : "Aktif";
    setUsers(prev => prev.map(user => 
      user.id === id ? { ...user, status: nextStatus } : user
    ));
    
    if (nextStatus === "Nonaktif") {
      showToast(`Pengguna "${name}" telah dinonaktifkan.`, "error");
    } else {
      showToast(`Pengguna "${name}" berhasil diaktifkan kembali!`, "success");
    }
  };

  const openDetailModal = (user: UserItem) => {
    setSelectedUser(user);
    setIsDetailModalOpen(true);
  };

  const resetForm = () => {
    setFormName("");
    setFormEmail("");
    setFormPhone("");
    setFormRole("Admin Sekolah");
    setFormInstitution("");
    setFormPassword("********");
    setShowPassword(false);
  };

  // --- Filtering Logic ---
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.institution.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = roleFilter === "" || user.role === roleFilter;
    const matchesStatus = statusFilter === "" || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div className="space-y-stack-lg animate-fadeIn relative">
      {/* Dynamic Action Feedbacks Toast */}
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

      {/* Main Title Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-headline text-headline-lg text-primary font-black tracking-tight">Manajemen User</h1>
          <p className="text-sm text-on-surface-variant mt-1">Kelola akun Super Admin, Admin Sekolah, dan Mitra Industri.</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => showToast("Mengekspor spreadsheet data seluruh pengguna platform...", "info")}
            className="flex items-center gap-2 px-5 py-2.5 bg-surface border border-outline-variant text-on-surface-variant rounded-xl font-label-md text-label-md hover:bg-surface-container-high hover:text-primary transition-all duration-200 cursor-pointer text-sm font-bold active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[18px]">file_download</span>
            Export Data
          </button>
          
          <button 
            onClick={() => {
              resetForm();
              setIsAddModalOpen(true);
            }}
            className="flex items-center gap-2 px-6 py-2.5 bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:bg-secondary transition-all duration-200 cursor-pointer text-sm font-bold active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[18px]">person_add</span>
            Tambah User
          </button>
        </div>
      </header>

      {/* Filter / Search Panels */}
      <section className="bg-surface-container-lowest rounded-xl border border-outline-variant p-6 shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {/* Global query input */}
          <div className="sm:col-span-2 relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant text-[20px]">search</span>
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama, email, atau instansi..." 
              className="w-full pl-10 pr-4 py-2.5 bg-surface border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none transition-all"
            />
          </div>

          {/* Role Filter Option */}
          <div>
            <select 
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-surface border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none appearance-none cursor-pointer text-sm font-semibold hover:bg-surface-container transition-colors"
            >
              <option value="">Semua Role</option>
              <option value="Super Admin">Super Admin</option>
              <option value="Admin Sekolah">Admin Sekolah</option>
              <option value="Mitra Industri">Mitra Industri</option>
            </select>
          </div>

          {/* Status Filter Option */}
          <div>
            <select 
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2.5 bg-surface border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none appearance-none cursor-pointer text-sm font-semibold hover:bg-surface-container transition-colors"
            >
              <option value="">Semua Status</option>
              <option value="Aktif">Aktif</option>
              <option value="Pending">Pending</option>
              <option value="Nonaktif">Nonaktif</option>
            </select>
          </div>
        </div>
      </section>

      {/* Users Database Table */}
      <div className="bg-surface-container-lowest rounded-xl border border-outline-variant overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container-high/60 border-b border-outline-variant">
              <tr className="text-on-surface-variant font-label-md text-label-md text-xs uppercase tracking-wider">
                <th className="px-6 py-4">Nama &amp; Email</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Instansi</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Tanggal Daftar</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant">
              {filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-surface-container transition-colors duration-150 group">
                    {/* User profile with initial circles */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary flex items-center justify-center font-extrabold text-sm shadow-xs">
                          {user.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                        </div>
                        <div>
                          <p className="font-label-md text-label-md text-primary font-bold text-sm">{user.name}</p>
                          <p className="font-caption text-caption text-on-surface-variant text-xs">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-body-md text-sm font-semibold">{user.role}</td>
                    <td className="px-6 py-4 text-body-md text-sm text-on-surface-variant">{user.institution}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-caption font-bold text-[10px] ${
                        user.status === "Aktif" 
                          ? "bg-green-100 text-green-700 border border-green-200" 
                          : user.status === "Pending" 
                            ? "bg-amber-100 text-amber-700 border border-amber-200" 
                            : "bg-red-100 text-red-700 border border-red-200"
                      }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-body-md text-sm text-on-surface-variant">{user.registrationDate}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1.5">
                        {/* View metadata */}
                        <button 
                          onClick={() => openDetailModal(user)}
                          className="p-2 text-on-surface-variant hover:bg-surface-container-high hover:text-secondary rounded-lg transition-all duration-150 cursor-pointer active:scale-90"
                          title="Lihat Detail"
                        >
                          <span className="material-symbols-outlined text-[18px]">visibility</span>
                        </button>
                        
                        {/* Edit properties */}
                        <button 
                          onClick={() => openEditModal(user)}
                          className="p-2 text-on-surface-variant hover:bg-surface-container-high hover:text-secondary rounded-lg transition-all duration-150 cursor-pointer active:scale-90"
                          title="Sunting User"
                        >
                          <span className="material-symbols-outlined text-[18px]">edit</span>
                        </button>
                        
                        {/* Toggle block/active */}
                        <button 
                          onClick={() => toggleUserStatus(user.id, user.name, user.status)}
                          className={`p-2 rounded-lg transition-all duration-150 cursor-pointer active:scale-90 ${
                            user.status === "Aktif" 
                              ? "text-on-surface-variant hover:bg-red-50 hover:text-error" 
                              : "text-on-surface-variant hover:bg-green-50 hover:text-[#2e7d32]"
                          }`}
                          title={user.status === "Aktif" ? "Blokir Akses" : "Buka Blokir"}
                        >
                          <span className="material-symbols-outlined text-[18px]">
                            {user.status === "Aktif" ? "block" : "lock_open"}
                          </span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-on-surface-variant font-medium text-sm">
                    <div className="flex flex-col items-center gap-2">
                      <span className="material-symbols-outlined text-4xl text-outline-variant">person_search</span>
                      <span>Tidak ditemukan pengguna yang cocok dengan kriteria pencarian.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Database Pagination Details */}
        <div className="px-6 py-4 bg-surface-container-high/40 border-t border-outline-variant flex justify-between items-center text-xs">
          <p className="font-caption text-caption text-on-surface-variant font-bold">
            Menampilkan {filteredUsers.length} dari {users.length} pengguna
          </p>
          <div className="flex gap-2">
            <button 
              onClick={() => showToast("Halaman pertama sudah termuat", "info")}
              className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container cursor-pointer disabled:opacity-40 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">chevron_left</span>
            </button>
            <button 
              onClick={() => showToast("Anda sudah berada di halaman terakhir", "info")}
              className="p-1.5 rounded-lg border border-outline-variant hover:bg-surface-container cursor-pointer disabled:opacity-40 transition-colors"
            >
              <span className="material-symbols-outlined text-[16px]">chevron_right</span>
            </button>
          </div>
        </div>
      </div>

      {/* MODAL: Tambah User */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-surface rounded-2xl border border-outline-variant shadow-2xl w-full max-w-2xl overflow-hidden animate-scaleIn">
            <header className="bg-primary px-8 py-5 flex justify-between items-center text-on-primary">
              <h2 className="font-headline text-lg font-bold">Tambah User Baru</h2>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="text-on-primary/70 hover:text-on-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </header>
            
            <form onSubmit={handleAddSubmit} className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nama Lengkap</label>
                <input 
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Masukkan nama lengkap" 
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Email Institusi</label>
                <input 
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="example@domain.com" 
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                />
              </div>

              {/* WhatsApp Phone */}
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nomor WhatsApp</label>
                <input 
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="0812xxxxxx" 
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                />
              </div>

              {/* Role Select */}
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Role</label>
                <select 
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value as "Super Admin" | "Admin Sekolah" | "Mitra Industri")}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold cursor-pointer"
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="Admin Sekolah">Admin Sekolah</option>
                  <option value="Mitra Industri">Mitra Industri</option>
                </select>
              </div>

              {/* Institution */}
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Instansi</label>
                <input 
                  type="text"
                  required
                  value={formInstitution}
                  onChange={(e) => setFormInstitution(e.target.value)}
                  placeholder="Nama sekolah, perusahaan, atau instansi pusat" 
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                />
              </div>

              {/* Password temporary generation */}
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider flex justify-between">
                  <span>Password Sementara</span>
                  <button 
                    type="button"
                    onClick={generateTempPassword}
                    className="text-secondary hover:underline cursor-pointer normal-case font-bold"
                  >
                    Generate Acak
                  </button>
                </label>
                <div className="relative">
                  <input 
                    type={showPassword ? "text" : "password"}
                    value={formPassword}
                    onChange={(e) => setFormPassword(e.target.value)}
                    className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant cursor-pointer border-none bg-transparent hover:text-primary transition-colors focus:outline-none"
                  >
                    {showPassword ? "visibility_off" : "visibility"}
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="sm:col-span-2 flex justify-end gap-4 mt-4">
                <button 
                  type="button" 
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-6 py-2.5 bg-surface border border-outline-variant text-on-surface-variant rounded-xl font-label-md text-label-md hover:bg-surface-container-high transition-all cursor-pointer text-sm font-bold"
                >
                  Batal
                </button>
                
                <button 
                  type="submit"
                  className="px-8 py-2.5 bg-primary text-on-primary rounded-xl font-label-md text-label-md hover:bg-secondary transition-all active:scale-95 cursor-pointer shadow-md text-sm font-bold"
                >
                  Simpan Data User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Sunting User */}
      {isEditModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-surface rounded-2xl border border-outline-variant shadow-2xl w-full max-w-2xl overflow-hidden animate-scaleIn">
            <header className="bg-secondary px-8 py-5 flex justify-between items-center text-on-primary">
              <h2 className="font-headline text-lg font-bold">Sunting Profil Pengguna</h2>
              <button 
                onClick={() => setIsEditModalOpen(false)}
                className="text-on-primary/70 hover:text-on-primary transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </header>
            
            <form onSubmit={handleEditSubmit} className="p-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {/* Name */}
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nama Lengkap</label>
                <input 
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Email Institusi</label>
                <input 
                  type="email"
                  required
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                />
              </div>

              {/* Phone */}
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Nomor WhatsApp</label>
                <input 
                  type="tel"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                />
              </div>

              {/* Role Select */}
              <div className="flex flex-col gap-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Role</label>
                <select 
                  value={formRole}
                  onChange={(e) => setFormRole(e.target.value as "Super Admin" | "Admin Sekolah" | "Mitra Industri")}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold cursor-pointer"
                >
                  <option value="Super Admin">Super Admin</option>
                  <option value="Admin Sekolah">Admin Sekolah</option>
                  <option value="Mitra Industri">Mitra Industri</option>
                </select>
              </div>

              {/* Institution */}
              <div className="flex flex-col gap-2 sm:col-span-2">
                <label className="font-label-md text-xs text-on-surface-variant font-bold uppercase tracking-wider">Instansi</label>
                <input 
                  type="text"
                  required
                  value={formInstitution}
                  onChange={(e) => setFormInstitution(e.target.value)}
                  className="w-full px-4 py-2.5 bg-surface-container-lowest border border-outline-variant rounded-xl text-body-md focus:ring-2 focus:ring-secondary/20 focus:border-secondary outline-none text-sm font-semibold"
                />
              </div>

              {/* Action Buttons */}
              <div className="sm:col-span-2 flex justify-end gap-4 mt-4">
                <button 
                  type="button" 
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-6 py-2.5 bg-surface border border-outline-variant text-on-surface-variant rounded-xl font-label-md text-label-md hover:bg-surface-container-high transition-all cursor-pointer text-sm font-bold"
                >
                  Batal
                </button>
                
                <button 
                  type="submit"
                  className="px-8 py-2.5 bg-secondary text-on-secondary rounded-xl font-label-md text-label-md hover:bg-primary transition-all active:scale-95 cursor-pointer shadow-md text-sm font-bold"
                >
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: Detail User (Read-Only) */}
      {isDetailModalOpen && selectedUser && (
        <div className="fixed inset-0 bg-primary/40 backdrop-blur-xs z-[100] flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-surface rounded-2xl border border-outline-variant shadow-2xl w-full max-w-md overflow-hidden animate-scaleIn">
            <header className="bg-primary-container px-6 py-5 flex justify-between items-center text-on-primary">
              <h2 className="font-headline text-md font-bold">Metadata Pengguna</h2>
              <button 
                onClick={() => setIsDetailModalOpen(false)}
                className="text-on-primary-container hover:text-white transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </header>
            
            <div className="p-6 space-y-6">
              {/* Avatar circle */}
              <div className="flex flex-col items-center gap-2 pb-2 border-b border-outline-variant/30">
                <div className="w-16 h-16 rounded-full bg-primary text-on-primary flex items-center justify-center font-extrabold text-xl shadow-md">
                  {selectedUser.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <h3 className="font-headline font-bold text-lg text-primary">{selectedUser.name}</h3>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  selectedUser.status === "Aktif" 
                    ? "bg-green-100 text-green-700" 
                    : selectedUser.status === "Pending" 
                      ? "bg-amber-100 text-amber-700" 
                      : "bg-red-100 text-red-700"
                }`}>
                  {selectedUser.status}
                </span>
              </div>

              {/* Data Items */}
              <div className="space-y-4 text-sm font-semibold text-primary">
                <div>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">ID Pengguna</p>
                  <p className="font-mono bg-surface-container-low px-2 py-1.5 rounded-md text-xs">{selectedUser.id}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">Email Resmi</p>
                  <p className="bg-surface-container-low px-2 py-1.5 rounded-md text-xs">{selectedUser.email}</p>
                </div>
                {selectedUser.phone && (
                  <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">Nomor WhatsApp</p>
                    <p className="bg-surface-container-low px-2 py-1.5 rounded-md text-xs">{selectedUser.phone}</p>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">Peran (Role)</p>
                    <p className="bg-surface-container-low px-2 py-1.5 rounded-md text-xs">{selectedUser.role}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">Tanggal Registrasi</p>
                    <p className="bg-surface-container-low px-2 py-1.5 rounded-md text-xs">{selectedUser.registrationDate}</p>
                  </div>
                </div>
                <div>
                  <p className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider mb-0.5">Institusi / Perusahaan</p>
                  <p className="bg-surface-container-low px-2 py-1.5 rounded-md text-xs">{selectedUser.institution}</p>
                </div>
              </div>

              {/* Close Action */}
              <div className="pt-2">
                <button 
                  onClick={() => setIsDetailModalOpen(false)}
                  className="w-full py-2.5 bg-primary text-on-primary hover:bg-secondary transition-all rounded-xl cursor-pointer text-xs font-bold"
                >
                  Tutup Rincian
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
