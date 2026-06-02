"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#faf9fd] flex items-center justify-center font-body-lg text-[#002147]">
        <div className="flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-4xl animate-spin text-[#00658d]">
            progress_activity
          </span>
          <span className="font-semibold font-headline">Memuat Halaman...</span>
        </div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  // Tab State: 'login' | 'register'
  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  
  // Form input states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const [registerName, setRegisterName] = useState("");
  const [registerEmail, setRegisterEmail] = useState("");
  const [registerPhone, setRegisterPhone] = useState("");
  const [registerRole, setRegisterRole] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [registerConfirm, setRegisterConfirm] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  // Error & Feedback States
  const [loginError, setLoginError] = useState("");
  const [registerError, setRegisterError] = useState("");
  const [toastMessage, setToastMessage] = useState<{ type: "success" | "error"; text: string; sub?: string } | null>(null);

  // Sync tab selection from query parameters on mount or param change
  useEffect(() => {
    const tabQuery = searchParams.get("tab");
    const nextTab = tabQuery === "register" ? "register" : "login";
    Promise.resolve().then(() => {
      setActiveTab(nextTab);
    });
  }, [searchParams]);

  // Handle Tab Switch & Sync URL
  const handleTabChange = (tab: "login" | "register") => {
    setActiveTab(tab);
    // Push state without trigger full page reload
    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.pushState({}, "", url.toString());
    setLoginError("");
    setRegisterError("");
  };

  // Toast helper
  const showToast = (type: "success" | "error", text: string, sub?: string) => {
    setToastMessage({ type, text, sub });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Handle Login Submission
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");

    if (!loginEmail.trim() || !loginPassword.trim()) {
      setLoginError("Email dan password wajib diisi.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(loginEmail)) {
      setLoginError("Format email tidak valid.");
      return;
    }

    if (loginPassword.length < 4) {
      setLoginError("Password minimal 4 karakter.");
      return;
    }

    // Success login mockup session persistence
    const userRole = loginEmail.includes("school") 
      ? "vendor" 
      : loginEmail.includes("vendor") 
        ? "vendor" 
        : loginEmail.includes("admin") 
          ? "super-admin" 
          : "user";

    const userName = registerName || "Dr. Luqman";

    const userSession = {
      isLoggedIn: true,
      user: {
        id: `admin-${Date.now()}`,
        name: userName,
        email: loginEmail,
        role: userRole
      }
    };

    localStorage.setItem("tefa_user_session", JSON.stringify(userSession));
    showToast("success", `Selamat Datang Kembali, ${userName}!`, "Mengalihkan Anda ke platform TEFA Connect...");
    
    // Redirect based on role
    setTimeout(() => {
      if (userRole === "vendor") {
        if (loginEmail.includes("school")) {
          router.push("/school/dashboard");
        } else {
          router.push("/marketplace");
        }
      } else if (userRole === "super-admin") {
        router.push("/admin/dashboard"); // Super Admin Dashboard
      } else {
        router.push("/marketplace");
      }
      // Trigger header session check in the same tab
      window.dispatchEvent(new StorageEvent("storage", { key: "tefa_user_session" }));
    }, 2000);
  };

  // Handle Registration Submission
  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setRegisterError("");

    if (!registerName.trim() || !registerEmail.trim() || !registerPhone.trim() || !registerRole || !registerPassword || !registerConfirm) {
      setRegisterError("Semua formulir wajib diisi.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(registerEmail)) {
      setRegisterError("Format email tidak valid.");
      return;
    }

    if (registerPassword.length < 6) {
      setRegisterError("Password minimal 6 karakter.");
      return;
    }

    if (registerPassword !== registerConfirm) {
      setRegisterError("Konfirmasi password tidak cocok.");
      return;
    }

    if (!agreeTerms) {
      setRegisterError("Anda harus menyetujui syarat dan ketentuan.");
      return;
    }

    // Success registration flowchart
    showToast("success", "Registrasi Berhasil!", "Akun Anda telah terdaftar. Silakan login untuk melanjutkan.");
    
    // Auto shift to login tab
    setTimeout(() => {
      handleTabChange("login");
      setLoginEmail(registerEmail);
      setLoginPassword("");
    }, 2500);
  };

  // Handle Google / Facebook login simulations
  const handleSocialAuth = (provider: string) => {
    const userSession = {
      isLoggedIn: true,
      user: {
        id: `social-${provider.toLowerCase()}-${Date.now()}`,
        name: `User ${provider}`,
        email: `auth.${provider.toLowerCase()}@tefaconnect.id`,
        role: "user" as const
      }
    };
    localStorage.setItem("tefa_user_session", JSON.stringify(userSession));
    showToast("success", `Berhasil masuk dengan ${provider}!`, "Menghubungkan akun Anda secara aman...");
    setTimeout(() => {
      router.push("/marketplace");
      window.dispatchEvent(new StorageEvent("storage", { key: "tefa_user_session" }));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#faf9fd] text-[#1a1b1e] selection:bg-[#2dbcfe]/30 selection:text-[#001e2d] flex flex-col font-body-md relative">
      
      {/* Dynamic Success/Error Toast notification */}
      {toastMessage && (
        <div className={`fixed bottom-6 right-6 z-[100] bg-white shadow-2xl py-4 px-6 rounded-2xl flex items-start gap-3.5 border-l-4 transition-all duration-300 animate-slideIn ${
          toastMessage.type === "success" ? "border-emerald-500" : "border-red-500"
        }`}>
          <span className={`material-symbols-outlined font-bold text-2xl ${
            toastMessage.type === "success" ? "text-emerald-500" : "text-red-500"
          }`}>
            {toastMessage.type === "success" ? "check_circle" : "error"}
          </span>
          <div className="flex flex-col text-left">
            <span className="text-sm font-extrabold text-[#002147]">{toastMessage.text}</span>
            {toastMessage.sub && (
              <span className="text-xs text-[#44474e] font-medium mt-0.5 leading-relaxed">{toastMessage.sub}</span>
            )}
          </div>
        </div>
      )}

      {/* Simplified Navigation Header */}
      <header className="bg-white shadow-sm border-b border-[#c4c6cf]/60 sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-4 md:px-12 h-20 max-w-[1280px] mx-auto">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#000a1e] to-[#00658d] flex items-center justify-center text-white font-extrabold text-xl shadow-md">
              T
            </div>
            <span className="font-extrabold text-xl tracking-tight text-[#000a1e] font-headline">
              TEFA<span className="text-[#00658d] font-normal">Connect</span>
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 font-semibold">
            <Link className="text-[#44474e] hover:text-[#00658d] transition-colors text-sm font-medium" href="/marketplace">Marketplace</Link>
            <Link className="text-[#44474e] hover:text-[#00658d] transition-colors text-sm font-medium" href="/training">Training</Link>
            <Link className="text-[#44474e] hover:text-[#00658d] transition-colors text-sm font-medium" href="/solusi">Solusi</Link>
            <Link className="text-[#44474e] hover:text-[#00658d] transition-colors text-sm font-medium" href="/">About</Link>
          </nav>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleTabChange("login")}
              className={`px-5 py-2 rounded-xl font-bold text-xs border transition-all ${
                activeTab === "login"
                  ? "bg-[#faf9fd] text-[#002147] border-[#002147]"
                  : "text-[#002147] border-[#c4c6cf] hover:bg-[#efedf1]/40"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => handleTabChange("register")}
              className={`px-5 py-2 rounded-xl font-bold text-xs transition-all ${
                activeTab === "register"
                  ? "bg-[#00658d] text-white shadow-sm"
                  : "bg-[#000a1e] text-white hover:opacity-90"
              }`}
            >
              Join Now
            </button>
          </div>
        </div>
      </header>

      {/* Main Split Screen Layout */}
      <main className="flex-grow flex flex-col md:flex-row min-h-[calc(100vh-160px)]">
        
        {/* LEFT COLUMN: BRAND & FEATURES BANNER (Desktop Only) */}
        <div className="hidden md:flex relative w-1/2 bg-[#002147] overflow-hidden items-center justify-center p-12">
          <div className="absolute inset-0 z-0">
            <img
              alt="TEFA Lab Environment"
              className="w-full h-full object-cover opacity-25"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Cwe9c692C9SnCb2O_0m8CE6fM3lVUqYTSTDkEcPNUv4A_Regv2qGTU70eqy_qFGBQMmGG1ilpuupfGpAvVCzZ3B3WjcAE29rteIE8OXXEqTVIXKtNfvdKvZumEQkvfbleyPhi0Yyato4YWwcqbRovRhNar0vddosvimhfvbQ_EQfo9hxk2D1SLn4FJy4T1RYp0qgTpyYnAfuxt2sRWWT4jrk1ApwyXGgyPl6N82XfOhTZ6CgxhE5Hz_KgzIm_tjKKGRSgA4KEYQ"
            />
            {/* Visual gradient overlay for branding readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#000a1e] via-[#002147]/85 to-[#002147]/50" />
            {/* Soft decorative visual grid pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
          </div>
          
          <div className="relative z-10 max-w-lg text-left">
            <h1 className="text-4xl md:text-5xl font-black text-white font-headline leading-tight mb-6">
              Bergabung dalam ekosistem <span className="text-[#2dbcfe]">TEFA Connect</span>
            </h1>
            <p className="text-base text-[#d6e3ff]/95 leading-relaxed font-medium">
              Membangun kolaborasi industri, memasarkan produk unggulan SMK, dan mengikuti pelatihan berstandar global dalam satu platform terintegrasi.
            </p>
            
            <div className="mt-12 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#2dbcfe] bg-white/10 p-2.5 rounded-2xl flex items-center justify-center shadow-sm select-none">
                  shopping_cart
                </span>
                <div>
                  <p className="text-white font-bold text-base leading-tight">Marketplace TEFA</p>
                  <p className="text-[#d6e3ff]/70 text-xs mt-1 leading-relaxed">Akses produk berkualitas buatan siswa SMK Indonesia secara langsung.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#2dbcfe] bg-white/10 p-2.5 rounded-2xl flex items-center justify-center shadow-sm select-none">
                  school
                </span>
                <div>
                  <p className="text-white font-bold text-base leading-tight">Vocational Training</p>
                  <p className="text-[#d6e3ff]/70 text-xs mt-1 leading-relaxed">Program pelatihan dan magang tersertifikasi standar industri global.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#2dbcfe] bg-white/10 p-2.5 rounded-2xl flex items-center justify-center shadow-sm select-none">
                  handshake
                </span>
                <div>
                  <p className="text-white font-bold text-base leading-tight">Sinergi Industri & SMK</p>
                  <p className="text-[#d6e3ff]/70 text-xs mt-1 leading-relaxed">Menghubungkan keahlian sekolah dengan kebutuhan industri komersial.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE FORM CARD CONTAINER */}
        <div className="w-full md:w-1/2 flex flex-col bg-[#faf9fd] items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
          <div className="w-full max-w-[460px] bg-white rounded-2xl border border-[#c4c6cf]/60 shadow-xl p-8 transition-all duration-300 hover:shadow-2xl hover:border-[#c4c6cf]/80 flex flex-col">
            
            {/* Header branding */}
            <div className="mb-8 text-center sm:text-left space-y-2">
              <h2 className="text-2xl font-extrabold text-[#000a1e] font-headline tracking-tight">Selamat Datang</h2>
              <p className="text-[#44474e] font-medium text-xs sm:text-sm">
                Masuk atau buat akun baru untuk mengelola platform TEFA Connect.
              </p>
            </div>

            {/* Form Selection Tabs */}
            <div className="flex border-b border-[#c4c6cf]/60 mb-6">
              <button
                onClick={() => handleTabChange("login")}
                className={`flex-1 py-3 text-sm font-extrabold transition-all border-b-2 text-center select-none ${
                  activeTab === "login"
                    ? "border-[#00658d] text-[#000a1e]"
                    : "border-transparent text-[#74777f] hover:text-[#000a1e]"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => handleTabChange("register")}
                className={`flex-1 py-3 text-sm font-extrabold transition-all border-b-2 text-center select-none ${
                  activeTab === "register"
                    ? "border-[#00658d] text-[#000a1e]"
                    : "border-transparent text-[#74777f] hover:text-[#000a1e]"
                }`}
              >
                Daftar
              </button>
            </div>

            {/* Tab: LOGIN */}
            {activeTab === "login" ? (
              <form onSubmit={handleLoginSubmit} className="space-y-5 text-left animate-fadeIn">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#44474e] uppercase tracking-wider">Email</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777f] text-[20px] font-bold select-none">
                      mail
                    </span>
                    <input
                      type="email"
                      placeholder="nama@email.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-[#c4c6cf] bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-[#2dbcfe]/20 focus:border-[#00658d] transition-all outline-none text-sm font-medium text-[#1a1b1e]"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-[#44474e] uppercase tracking-wider">Password</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#74777f] text-[20px] font-bold select-none">
                      lock
                    </span>
                    <input
                      type={showLoginPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 rounded-xl border border-[#c4c6cf] bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-[#2dbcfe]/20 focus:border-[#00658d] transition-all outline-none text-sm font-medium text-[#1a1b1e]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-[#74777f] hover:text-[#000a1e] flex items-center justify-center p-1"
                    >
                      <span className="material-symbols-outlined text-lg select-none">
                        {showLoginPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>

                {loginError && (
                  <p className="text-xs text-red-600 font-bold flex items-center gap-1.5 bg-red-50 border border-red-200 p-2.5 rounded-lg animate-fadeIn">
                    <span className="material-symbols-outlined text-sm font-bold text-red-600">warning</span>
                    {loginError}
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      id="remember"
                      className="w-4 h-4 rounded border-[#c4c6cf] text-[#000a1e] focus:ring-[#000a1e]"
                    />
                    <span className="ml-2 font-body-md text-[#44474e] text-xs font-semibold select-none cursor-pointer">Remember Me</span>
                  </label>
                  <a href="#" className="text-xs font-extrabold text-[#00658d] hover:underline">Lupa password?</a>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#000a1e] hover:bg-[#00658d] text-white font-headline-md text-sm py-4 rounded-xl hover:shadow-lg active:scale-[0.98] transition-all duration-200 shadow-md shadow-[#000a1e]/10 flex justify-center items-center gap-2 group cursor-pointer"
                >
                  Masuk Ke Dashboard
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform select-none">arrow_forward</span>
                </button>
              </form>
            ) : (
              /* Tab: DAFTAR */
              <form onSubmit={handleRegisterSubmit} className="space-y-4 text-left animate-fadeIn">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#44474e] uppercase tracking-wider">Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#c4c6cf] bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-[#2dbcfe]/20 focus:border-[#00658d] transition-all outline-none text-xs font-medium text-[#1a1b1e]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#44474e] uppercase tracking-wider">Email</label>
                    <input
                      type="email"
                      placeholder="nama@email.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#c4c6cf] bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-[#2dbcfe]/20 focus:border-[#00658d] transition-all outline-none text-xs font-medium text-[#1a1b1e]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#44474e] uppercase tracking-wider">Nomor WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="081234567890"
                      value={registerPhone}
                      onChange={(e) => setRegisterPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#c4c6cf] bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-[#2dbcfe]/20 focus:border-[#00658d] transition-all outline-none text-xs font-medium text-[#1a1b1e]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-[#44474e] uppercase tracking-wider">Role</label>
                  <select
                    value={registerRole}
                    onChange={(e) => setRegisterRole(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-[#c4c6cf] bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-[#2dbcfe]/20 focus:border-[#00658d] transition-all outline-none text-xs font-bold text-[#000a1e]"
                  >
                    <option value="">Pilih Peran Anda</option>
                    <option value="Pembeli">Pembeli</option>
                    <option value="Sekolah/SMK">Sekolah/SMK</option>
                    <option value="Vendor Industri">Vendor Industri</option>
                    <option value="Admin OSI">Admin OSI</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#44474e] uppercase tracking-wider">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#c4c6cf] bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-[#2dbcfe]/20 focus:border-[#00658d] transition-all outline-none text-xs font-medium text-[#1a1b1e]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-[#44474e] uppercase tracking-wider">Konfirmasi Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={registerConfirm}
                      onChange={(e) => setRegisterConfirm(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#c4c6cf] bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-[#2dbcfe]/20 focus:border-[#00658d] transition-all outline-none text-xs font-medium text-[#1a1b1e]"
                    />
                  </div>
                </div>

                {registerError && (
                  <p className="text-xs text-red-600 font-bold flex items-center gap-1.5 bg-red-50 border border-red-200 p-2.5 rounded-lg animate-fadeIn">
                    <span className="material-symbols-outlined text-sm font-bold text-red-600">warning</span>
                    {registerError}
                  </p>
                )}

                <div className="flex items-start gap-2 mt-4 select-none">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-[#c4c6cf] text-[#000a1e] focus:ring-[#000a1e]"
                  />
                  <span className="text-xs font-medium text-[#44474e] leading-relaxed">
                    Saya setuju dengan <a className="text-[#00658d] font-bold hover:underline" href="#">syarat dan ketentuan</a> yang berlaku di ekosistem TEFA Connect.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#000a1e] hover:bg-[#00658d] text-white rounded-xl font-bold text-sm shadow-md shadow-[#000a1e]/10 hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer mt-2 animate-pulseOnce"
                >
                  Daftar Akun Baru
                </button>
              </form>
            )}

            {/* Circle OAuth Social Buttons */}
            <div className="mt-6 pt-5 border-t border-[#c4c6cf]/60 text-center space-y-3.5">
              <p className="text-xs font-bold text-[#74777f]">Atau lanjutkan dengan</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => handleSocialAuth("Google")}
                  className="p-3 border border-[#c4c6cf]/60 rounded-xl hover:bg-slate-50 hover:border-[#74777f] transition-all cursor-pointer flex items-center justify-center shadow-sm active:scale-95 bg-white"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.224 1.224-3.136 2.552-6.712 2.552-5.44 0-9.752-4.416-9.752-9.856s4.312-9.856 9.752-9.856c2.976 0 5.144 1.184 6.704 2.64l2.32-2.32c-2.024-1.936-4.752-3.416-9.024-3.416-7.728 0-14 6.272-14 14s6.272 14 14 14c4.152 0 7.304-1.36 9.616-3.76 2.456-2.456 3.224-5.888 3.224-8.536 0-.816-.08-1.584-.24-2.256h-12.616z"
                      fill="#EA4335"
                    />
                  </svg>
                </button>
                <button
                  onClick={() => handleSocialAuth("Facebook")}
                  className="p-3 border border-[#c4c6cf]/60 rounded-xl hover:bg-slate-50 hover:border-[#74777f] transition-all cursor-pointer flex items-center justify-center shadow-sm active:scale-95 bg-white"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path
                      d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
                      fill="#1877F2"
                    />
                  </svg>
                </button>
              </div>
            </div>

            {/* Informational Footer inside card */}
            <div className="mt-6 pt-5 border-t border-[#c4c6cf]/60 bg-slate-50/50 p-4 rounded-xl flex gap-3 items-start text-left">
              <span className="material-symbols-outlined text-[#00658d] shrink-0 select-none">info</span>
              <p className="font-caption text-xs text-[#44474e] leading-relaxed">
                Dashboard ini digunakan untuk Super Admin, Admin Sekolah, dan Mitra Industri. Pastikan kredensial Anda tetap rahasia.
              </p>
            </div>

          </div>
        </div>
      </main>

      {/* Simplified Auth Footer */}
      <footer className="bg-[#000a1e] border-t border-white/10 py-8 text-[#d6e3ff]/80">
        <div className="flex flex-col md:flex-row justify-between items-center w-full px-4 md:px-12 max-w-[1280px] mx-auto gap-4">
          <div className="font-extrabold text-lg text-white font-headline tracking-tight">
            TEFA<span className="text-[#2dbcfe]">Connect</span>
          </div>
          
          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold">
            <a className="hover:text-white hover:underline transition-all" href="#">Privacy Policy</a>
            <a className="hover:text-white hover:underline transition-all" href="#">Terms of Service</a>
            <a className="hover:text-white hover:underline transition-all" href="#">Industrial Partners</a>
            <a className="hover:text-white hover:underline transition-all" href="#">Contact Support</a>
          </div>
          
          <div className="text-[10px] text-white/50 text-center md:text-right font-medium max-w-xs">
            © 2026 TEFA Connect by OSI. All rights reserved. Empowering Vocational Excellence.
          </div>
        </div>
      </footer>

    </div>
  );
}
