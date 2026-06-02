"use client";

import { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-[#faf9fd] flex items-center justify-center font-body-lg text-[#002147]">
        <div className="flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-4xl animate-spin text-secondary">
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
          ? "admin" 
          : "user";

    const userName = registerName || "Dr. Luqman";

    const userSession = {
      isLoggedIn: true,
      user: {
        id: `user-${Date.now()}`,
        name: userName,
        email: loginEmail,
        role: userRole
      }
    };

    localStorage.setItem("tefa_user_session", JSON.stringify(userSession));
    showToast("success", `Selamat Datang Kembali, ${userName}!`, "Mengalihkan Anda ke platform TEFA Connect...");
    
    // Redirect to marketplace home after a short delay
    setTimeout(() => {
      router.push("/marketplace");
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
    <div className="min-h-screen bg-[#faf9fd] text-[#1a1b1e] selection:bg-secondary-container selection:text-on-secondary-container flex flex-col font-body-md relative">
      
      {/* Dynamic Success/Error Toast notification */}
      {toastMessage && (
        <div className={`fixed bottom-6 right-6 z-[100] bg-white shadow-2xl py-4 px-6 rounded-2xl flex items-start gap-3.5 border-l-4 ${
          toastMessage.type === "success" ? "border-emerald-500 animate-slideIn" : "border-red-500 animate-fadeIn"
        }`}>
          <span className={`material-symbols-outlined font-bold text-2xl ${
            toastMessage.type === "success" ? "text-emerald-500" : "text-red-500"
          }`}>
            {toastMessage.type === "success" ? "check_circle" : "error"}
          </span>
          <div className="flex flex-col text-left">
            <span className="text-xs font-extrabold text-[#002147]">{toastMessage.text}</span>
            {toastMessage.sub && (
              <span className="text-[10px] text-on-surface-variant font-medium mt-0.5 leading-relaxed">{toastMessage.sub}</span>
            )}
          </div>
        </div>
      )}

      {/* Simplified Navigation Header */}
      <header className="bg-white shadow-sm border-b border-outline-variant/60 sticky top-0 z-50">
        <div className="flex justify-between items-center w-full px-4 md:px-12 h-20 max-w-[1280px] mx-auto">
          <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#000a1e] to-secondary flex items-center justify-center text-white font-extrabold text-xl shadow-md">
              T
            </div>
            <span className="font-extrabold text-xl tracking-tight text-[#000a1e] font-headline">
              TEFA<span className="text-on-surface font-normal">Connect</span>
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-8 font-semibold">
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-sm" href="/marketplace">Marketplace</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-sm" href="/training">Training</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-sm" href="/solusi">Solusi</Link>
            <Link className="text-on-surface-variant hover:text-primary transition-colors text-sm" href="/">About</Link>
          </nav>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => handleTabChange("login")}
              className={`px-5 py-2 rounded-xl font-bold text-xs border transition-all ${
                activeTab === "login"
                  ? "bg-surface-container-low text-[#002147] border-[#002147]"
                  : "text-[#002147] border-outline-variant hover:bg-[#efedf1]/40"
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => handleTabChange("register")}
              className={`px-5 py-2 rounded-xl font-bold text-xs transition-all ${
                activeTab === "register"
                  ? "bg-secondary text-white shadow-sm"
                  : "bg-[#002147] text-white hover:opacity-90"
              }`}
            >
              Join Now
            </button>
          </div>
        </div>
      </header>

      {/* Main Authentic View Section split columns */}
      <main className="flex-grow flex flex-col md:flex-row min-h-[calc(100vh-160px)]">
        
        {/* LEFT COLUMN: BRAND PILLARS ILLUSTRATION (Desktop Only) */}
        <div className="hidden md:flex relative w-1/2 bg-[#002147] overflow-hidden items-center justify-center p-12">
          <div className="absolute inset-0 z-0">
            <img
              alt="TEFA Lab Environment"
              className="w-full h-full object-cover opacity-45"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9Cwe9c692C9SnCb2O_0m8CE6fM3lVUqYTSTDkEcPNUv4A_Regv2qGTU70eqy_qFGBQMmGG1ilpuupfGpAvVCzZ3B3WjcAE29rteIE8OXXEqTVIXKtNfvdKvZumEQkvfbleyPhi0Yyato4YWwcqbRovRhNar0vddosvimhfvbQ_EQfo9hxk2D1SLn4FJy4T1RYp0qgTpyYnAfuxt2sRWWT4jrk1ApwyXGgyPl6N82XfOhTZ6CgxhE5Hz_KgzIm_tjKKGRSgA4KEYQ"
            />
            {/* Visual gradient overlay for readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#000a1e] via-[#002147]/80 to-transparent" />
          </div>
          
          <div className="relative z-10 max-w-lg text-left">
            <h1 className="text-4xl md:text-5xl font-black text-white font-headline leading-tight mb-6">
              Bergabung dalam ekosistem <span className="text-[#2dbcfe]">TEFA Connect</span>
            </h1>
            <p className="text-base text-[#d6e3ff]/90 leading-relaxed font-medium">
              Membangun kolaborasi industri, memasarkan produk unggulan SMK, dan mengikuti pelatihan berstandar global dalam satu platform terintegrasi.
            </p>
            
            <div className="mt-12 flex flex-col gap-6">
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#2dbcfe] bg-white/10 p-2.5 rounded-2xl flex items-center justify-center shadow-sm">
                  shopping_cart
                </span>
                <div>
                  <p className="text-white font-bold text-base leading-tight">Marketplace TEFA</p>
                  <p className="text-[#d6e3ff]/70 text-xs mt-1">Akses produk berkualitas buatan siswa SMK Indonesia.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <span className="material-symbols-outlined text-[#2dbcfe] bg-white/10 p-2.5 rounded-2xl flex items-center justify-center shadow-sm">
                  school
                </span>
                <div>
                  <p className="text-white font-bold text-base leading-tight">Vocational Training</p>
                  <p className="text-[#d6e3ff]/70 text-xs mt-1">Program pelatihan tersertifikasi standar industri.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: INTERACTIVE FORM CONTAINER */}
        <div className="w-full md:w-1/2 flex flex-col bg-white">
          <div className="max-w-md w-full mx-auto py-12 px-6 flex flex-col justify-center h-full">
            
            <div className="mb-8 text-center md:text-left space-y-2">
              <h2 className="text-3xl font-extrabold text-[#002147] font-headline">Selamat Datang</h2>
              <p className="text-on-surface-variant font-medium text-xs md:text-sm">
                Silakan masuk ke akun Anda atau buat akun baru untuk mulai berkolaborasi.
              </p>
            </div>

            {/* TAB BUTTONS PANEL */}
            <div className="flex border-b border-outline-variant/60 mb-6">
              <button
                onClick={() => handleTabChange("login")}
                className={`flex-1 py-3 text-sm font-extrabold transition-all border-b-2 text-center select-none ${
                  activeTab === "login"
                    ? "border-secondary text-[#002147] font-bold"
                    : "border-transparent text-outline hover:text-[#002147]"
                }`}
              >
                Login
              </button>
              <button
                onClick={() => handleTabChange("register")}
                className={`flex-1 py-3 text-sm font-extrabold transition-all border-b-2 text-center select-none ${
                  activeTab === "register"
                    ? "border-secondary text-[#002147] font-bold"
                    : "border-transparent text-outline hover:text-[#002147]"
                }`}
              >
                Daftar
              </button>
            </div>

            {/* LOGIN PANEL VIEW */}
            {activeTab === "login" ? (
              <form onSubmit={handleLoginSubmit} className="space-y-5 text-left animate-fadeIn">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Email</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px] font-bold select-none">
                      mail
                    </span>
                    <input
                      type="email"
                      placeholder="nama@email.com"
                      value={loginEmail}
                      onChange={(e) => setLoginEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-sm font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Password</label>
                  <div className="relative">
                    <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-outline text-[20px] font-bold select-none">
                      lock
                    </span>
                    <input
                      type={showLoginPassword ? "text" : "password"}
                      placeholder="••••••••"
                      value={loginPassword}
                      onChange={(e) => setLoginPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-sm font-medium"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPassword(!showLoginPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-outline hover:text-[#002147] flex items-center justify-center p-1"
                    >
                      <span className="material-symbols-outlined text-lg select-none">
                        {showLoginPassword ? "visibility_off" : "visibility"}
                      </span>
                    </button>
                  </div>
                </div>

                {loginError && (
                  <p className="text-xs text-red-500 font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm font-bold">warning</span>
                    {loginError}
                  </p>
                )}

                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={rememberMe}
                      onChange={(e) => setRememberMe(e.target.checked)}
                      className="w-4 h-4 rounded border-outline-variant text-[#002147] focus:ring-[#002147]"
                    />
                    <span className="text-xs font-bold text-on-surface-variant">Ingat saya</span>
                  </label>
                  <a href="#" className="text-xs font-extrabold text-secondary hover:underline">Lupa password?</a>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#002147] hover:bg-[#000a1e] text-white rounded-xl font-bold text-sm shadow-md shadow-[#002147]/10 hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer"
                >
                  Login
                </button>
              </form>
            ) : (
              /* REGISTER PANEL VIEW */
              <form onSubmit={handleRegisterSubmit} className="space-y-4 text-left animate-fadeIn">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Nama Lengkap</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-xs font-medium"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Email</label>
                    <input
                      type="email"
                      placeholder="nama@email.com"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-xs font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Nomor WhatsApp</label>
                    <input
                      type="tel"
                      placeholder="081234567890"
                      value={registerPhone}
                      onChange={(e) => setRegisterPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-xs font-medium"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Role</label>
                  <select
                    value={registerRole}
                    onChange={(e) => setRegisterRole(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-xs font-bold text-[#002147]"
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
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-xs font-medium"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Konfirmasi Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={registerConfirm}
                      onChange={(e) => setRegisterConfirm(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-outline-variant bg-[#faf9fd] focus:bg-white focus:ring-2 focus:ring-secondary/20 focus:border-secondary transition-all outline-none text-xs font-medium"
                    />
                  </div>
                </div>

                {registerError && (
                  <p className="text-xs text-red-500 font-bold flex items-center gap-1">
                    <span className="material-symbols-outlined text-sm font-bold">warning</span>
                    {registerError}
                  </p>
                )}

                <div className="flex items-start gap-2 mt-4 select-none">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-outline-variant text-[#002147] focus:ring-[#002147]"
                  />
                  <span className="text-xs font-medium text-on-surface-variant leading-relaxed">
                    Saya setuju dengan <a className="text-secondary font-bold hover:underline" href="#">syarat dan ketentuan</a> yang berlaku di ekosistem TEFA Connect.
                  </span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#002147] hover:bg-[#000a1e] text-white rounded-xl font-bold text-sm shadow-md shadow-[#002147]/10 hover:shadow-lg active:scale-[0.98] transition-all cursor-pointer mt-2"
                >
                  Daftar
                </button>
              </form>
            )}

            {/* OAUTH SOCIAL LOGINS CONTAINER */}
            <div className="mt-8 pt-6 border-t border-outline-variant/60 text-center space-y-4">
              <p className="text-xs font-bold text-on-surface-variant/80">Atau lanjutkan dengan</p>
              <div className="flex justify-center gap-4">
                <button
                  onClick={() => handleSocialAuth("Google")}
                  className="p-3 border border-outline-variant/60 rounded-xl hover:bg-surface-container-low transition-all cursor-pointer flex items-center justify-center shadow-sm active:scale-95 bg-[#faf9fd]"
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
                  className="p-3 border border-outline-variant/60 rounded-xl hover:bg-surface-container-low transition-all cursor-pointer flex items-center justify-center shadow-sm active:scale-95 bg-[#faf9fd]"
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

          </div>
        </div>
      </main>

      {/* Simplified Auth Footer */}
      <footer className="bg-[#000a1e] border-t border-outline-variant/20 py-8 text-[#d6e3ff]/80">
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
