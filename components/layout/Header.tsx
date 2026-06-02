"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCart } from "@/components/cart/CartContext";
import { useState, useEffect, useCallback } from "react";
import { UserSession } from "@/lib/types";
import { parseUserSession } from "@/lib/validation";
import { STORAGE_KEYS, ROUTES } from "@/lib/config";

export default function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems } = useCart();
  const [mounted, setMounted] = useState(false);
  const [session, setSession] = useState<UserSession | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Safe session check function
  const checkSession = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_SESSION);
      if (stored) {
        const validated = parseUserSession(JSON.parse(stored));
        setSession(validated);
      } else {
        setSession(null);
      }
    } catch (error) {
      console.error("Error checking session:", error);
      setSession(null);
    }
  }, []);

  // Only run on client after hydration
  useEffect(() => {
    const initHeader = () => {
      checkSession();
      setMounted(true);
    };

    Promise.resolve().then(initHeader);

    // Listen to storage changes across tabs
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEYS.USER_SESSION) {
        checkSession();
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [checkSession]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.USER_SESSION);
    setSession(null);
    setShowDropdown(false);
    router.push(ROUTES.HOME);
  }, [router]);

  if (!mounted) {
    return (
      <header className="sticky top-0 z-50 bg-surface shadow-sm border-b border-outline-variant">
        <nav className="flex justify-between items-center w-full px-4 md:px-12 max-w-7xl mx-auto h-20">
          {/* Skeleton loader */}
          <div className="animate-pulse flex gap-2">
            <div className="w-10 h-10 rounded-xl bg-surface-container-high" />
            <div className="w-32 h-6 bg-surface-container-high rounded" />
          </div>
        </nav>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-50 bg-surface shadow-sm border-b border-outline-variant">
      <nav className="flex justify-between items-center w-full px-4 md:px-12 max-w-7xl mx-auto h-20">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <div className="w-10 h-10 rounded-xl bg-linear-to-tr from-primary to-secondary flex items-center justify-center text-white font-extrabold text-xl shadow-md shadow-primary/20">
            T
          </div>
          <span className="font-extrabold text-xl tracking-tight text-primary">
            TEFA<span className="text-on-surface">Connect</span>
          </span>
        </Link>
        {/* Desktop Menu */}
        <div className="hidden xl:flex items-center gap-6">
          <div className="flex gap-6 font-semibold">
            <Link
              href="/"
              className={`font-label-md text-label-md transition-colors pb-1 ${
                pathname === "/"
                  ? "text-secondary border-b-2 border-secondary font-bold"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              Beranda
            </Link>
            <Link
              href="/marketplace"
              className={`font-label-md text-label-md transition-colors pb-1 ${
                pathname === "/marketplace"
                  ? "text-secondary border-b-2 border-secondary font-bold"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              Marketplace
            </Link>
            <Link
              href="/solusi"
              className={`font-label-md text-label-md transition-colors pb-1 ${
                pathname === "/solusi"
                  ? "text-secondary border-b-2 border-secondary font-bold"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              Solusi
            </Link>
            <Link
              href="/training"
              className={`font-label-md text-label-md transition-colors pb-1 ${
                pathname === "/training"
                  ? "text-secondary border-b-2 border-secondary font-bold"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              Training
            </Link>
            <Link
              href="/konsultasi"
              className={`font-label-md text-label-md transition-colors pb-1 ${
                pathname === "/konsultasi"
                  ? "text-secondary border-b-2 border-secondary font-bold"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              Konsultasi
            </Link>
            <Link
              href="/pendampingan"
              className={`font-label-md text-label-md transition-colors pb-1 ${
                pathname === "/pendampingan"
                  ? "text-secondary border-b-2 border-secondary font-bold"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              Pendampingan
            </Link>
            <Link
              href="/portofolio"
              className={`font-label-md text-label-md transition-colors pb-1 ${
                pathname === "/portofolio"
                  ? "text-secondary border-b-2 border-secondary font-bold"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              Portofolio
            </Link>
            <Link
              href="/blog"
              className={`font-label-md text-label-md transition-colors pb-1 ${
                pathname === "/blog" || pathname?.startsWith("/blog/")
                  ? "text-secondary border-b-2 border-secondary font-bold"
                  : "text-on-surface-variant hover:text-secondary"
              }`}
            >
              Blog
            </Link>
          </div>
          <div className="h-6 w-px bg-outline-variant" />
          
          {/* Action Icons Area */}
          <div className="flex items-center gap-3">
            {mounted && session?.isLoggedIn ? (
              <>
                {/* Search Bar */}
                <div className="relative animate-fadeIn">
                  <span className="material-symbols-outlined absolute left-3 top-2 text-on-surface-variant/60 text-lg select-none">
                    search
                  </span>
                  <input
                    type="text"
                    placeholder="Cari produk, solusi..."
                    className="pl-9 pr-4 py-1.5 bg-surface-container-high/60 hover:bg-surface-container-high focus:bg-white border border-outline-variant focus:border-secondary rounded-full text-xs text-on-surface focus:outline-none transition-all duration-300 w-40 focus:w-52 font-medium"
                  />
                </div>

                {/* Notification Bell */}
                <button className="relative p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-all animate-fadeIn">
                  <span className="material-symbols-outlined text-xl flex items-center justify-center select-none">notifications</span>
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full border border-surface" />
                </button>

                {/* Cart Icon with Dynamic Badge */}
                <Link
                  href="/cart"
                  className="relative p-2 text-on-surface-variant hover:text-primary hover:bg-surface-container rounded-full transition-all flex items-center justify-center animate-fadeIn"
                >
                  <span className="material-symbols-outlined text-xl flex items-center justify-center select-none">shopping_cart</span>
                  {totalItems > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 bg-secondary text-white text-[9px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-md animate-bounce-short">
                      {totalItems}
                    </span>
                  )}
                </Link>

                {/* Divider */}
                <div className="h-6 w-px bg-outline-variant mx-1 animate-fadeIn" />

                {/* User Profile Avatar with dropdown trigger */}
                <div className="relative animate-fadeIn">
                  <div 
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="flex items-center gap-2 pl-1 select-none cursor-pointer group"
                  >
                    <div className="relative w-8 h-8 rounded-full overflow-hidden border border-outline-variant group-hover:border-secondary transition-colors shadow-sm shrink-0">
                      <Image
                        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=100&auto=format&fit=crop"
                        alt="User Avatar"
                        fill
                        sizes="32px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col text-left max-w-20">
                      <span className="text-[10px] font-extrabold text-primary leading-tight truncate">{session.user.name}</span>
                      <span className="text-[9px] text-on-surface-variant font-medium truncate">{session.user.role}</span>
                    </div>
                  </div>

                  {/* Dropdown Menu */}
                  {showDropdown && (
                    <div className="absolute right-0 mt-2.5 w-48 bg-white border border-outline-variant rounded-2xl shadow-xl py-2 z-50 animate-fadeIn">
                      <div className="px-4 py-2 border-b border-outline-variant/60">
                        <p className="text-xs font-extrabold text-[#002147] truncate">{session.user.name}</p>
                        <p className="text-[10px] text-on-surface-variant font-medium truncate">{session.user.role}</p>
                      </div>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2.5 text-xs font-bold text-red-500 hover:bg-red-50 transition-colors flex items-center gap-2 cursor-pointer"
                      >
                        <span className="material-symbols-outlined text-sm font-bold select-none">logout</span>
                        Keluar / Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* LOGGED OUT: SIGN IN / JOIN NOW BUTTONS */
              <div className="flex items-center gap-2.5 animate-fadeIn">
                <Link
                  href="/login?tab=login"
                  className="px-5 py-2.5 border border-outline-variant text-[#002147] hover:bg-[#efedf1]/40 rounded-xl font-bold text-xs transition-all select-none text-center"
                >
                  Sign In
                </Link>
                <Link
                  href="/login?tab=register"
                  className="px-5 py-2.5 bg-[#002147] hover:bg-[#000a1e] text-white rounded-xl font-bold text-xs transition-all shadow-sm active:scale-95 text-center select-none"
                >
                  Join Now
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Menu Toggle & Actions */}
        <div className="xl:hidden flex items-center gap-3">
          {mounted && session?.isLoggedIn ? (
            <>
              <Link
                href="/cart"
                className="relative p-2 text-on-surface-variant hover:text-primary transition-colors flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-xl">shopping_cart</span>
                {totalItems > 0 && (
                  <span className="absolute top-0 right-0 bg-secondary text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center shadow-sm">
                    {totalItems}
                  </span>
                )}
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 text-on-surface-variant hover:text-red-500 transition-all flex items-center justify-center"
                title="Keluar"
              >
                <span className="material-symbols-outlined text-xl select-none">logout</span>
              </button>
            </>
          ) : (
            <Link
              href="/login?tab=login"
              className="text-[11px] font-extrabold text-[#002147] border border-[#002147] px-3.5 py-1.5 rounded-lg hover:bg-surface-container-low transition-colors"
            >
              Sign In
            </Link>
          )}
          <button
            className="text-primary p-1"
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            aria-label="Toggle mobile menu"
          >
            <span className="material-symbols-outlined text-xl">
              {showMobileMenu ? "close" : "menu"}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {showMobileMenu && (
        <div className="xl:hidden border-t border-outline-variant bg-surface shadow-lg animate-fadeInDown">
          <div className="flex flex-col px-4 py-4 gap-1">
            {[
              { href: "/", label: "Beranda" },
              { href: "/marketplace", label: "Marketplace" },
              { href: "/solusi", label: "Solusi" },
              { href: "/training", label: "Training" },
              { href: "/konsultasi", label: "Konsultasi" },
              { href: "/pendampingan", label: "Pendampingan" },
              { href: "/portofolio", label: "Portofolio" },
              { href: "/blog", label: "Blog" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setShowMobileMenu(false)}
                className={`px-4 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  pathname === item.href
                    ? "bg-primary/5 text-secondary font-bold"
                    : "text-on-surface-variant hover:bg-surface-container-low hover:text-primary"
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Mobile auth buttons */}
            {!session?.isLoggedIn && (
              <div className="flex gap-2 mt-3 pt-3 border-t border-outline-variant">
                <Link
                  href="/login?tab=login"
                  onClick={() => setShowMobileMenu(false)}
                  className="flex-1 text-center px-4 py-2.5 border border-outline-variant text-[#002147] rounded-xl font-bold text-xs transition-all"
                >
                  Sign In
                </Link>
                <Link
                  href="/login?tab=register"
                  onClick={() => setShowMobileMenu(false)}
                  className="flex-1 text-center px-4 py-2.5 bg-[#002147] text-white rounded-xl font-bold text-xs transition-all"
                >
                  Join Now
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}