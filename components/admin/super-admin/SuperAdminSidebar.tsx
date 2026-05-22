'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  icon: string;
  href: string;
  separator?: boolean;
  isLogout?: boolean;
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: "dashboard", href: "/admin/dashboard" },
  { label: "Manajemen User", icon: "group", href: "/admin/users" },
  { label: "Sekolah", icon: "school", href: "/admin/schools" },
  { label: "Industri", icon: "factory", href: "/admin/industries" },
  { label: "Produk", icon: "shopping_bag", href: "/admin/products" },
  { label: "Approval", icon: "verified", href: "/admin/approvals" },
  { label: "Training", icon: "model_training", href: "/admin/trainings" },
  { label: "Konsultasi", icon: "support_agent", href: "/admin/consultations" },
  { label: "Pendampingan", icon: "handshake", href: "/admin/mentorships" },
  { label: "Transaksi", icon: "receipt_long", href: "/admin/transactions" },
  { label: "Pembayaran", icon: "payments", href: "/admin/payments" },
  { label: "Komisi", icon: "account_balance_wallet", href: "/admin/commissions" },
  { label: "Portofolio", icon: "work", href: "/admin/portfolio" },
  { label: "Blog", icon: "newspaper", href: "/admin/blog" },
  { label: "Banner", icon: "ads_click", href: "/admin/banners" },
  { label: "Laporan", icon: "insights", href: "/admin/reports" },
  { label: "Pengaturan", icon: "settings", href: "/admin/settings", separator: true },
  { label: "Logout", icon: "logout", href: "/admin/login", isLogout: true },
];

export default function SuperAdminSidebar() {
  const pathname = usePathname();

  const handleLogout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (confirm("Apakah Anda yakin ingin keluar dari akun Super Admin?")) {
      localStorage.removeItem("tefa_user_session");
      window.dispatchEvent(new Event("storage"));
      // router.push is handled by href, but we can do it explicitly
    } else {
      e.preventDefault();
    }
  };

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col py-6 bg-surface-container-lowest border-r border-outline-variant z-50">
      {/* Brand Logo */}
      <div className="px-6 mb-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-on-primary shadow-sm">
          <span className="material-symbols-outlined font-semibold" style={{ fontVariationSettings: "'FILL' 1" }}>
            hub
          </span>
        </div>
        <div>
          <h1 className="font-headline text-[15px] font-black text-primary leading-none uppercase tracking-tight">
            TEFA Connect
          </h1>
          <p className="text-[10px] font-bold tracking-widest text-on-surface-variant uppercase mt-0.5">
            by OSI
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto sidebar-scrollbar px-2 space-y-1">
        {navItems.map((item, index) => {
          if (item.isLogout) return null; // handle separately at the bottom
          if (item.separator) return null; // handle bottom items separate or inline

          // Skip bottom 2 items (Pengaturan, Logout) from main scroll
          const isBottomItem = item.label === "Pengaturan" || item.isLogout;
          if (isBottomItem) return null;

          const isActive = pathname === item.href;

          return (
            <Link
              key={index}
              href={item.href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg group cursor-pointer active:translate-x-0.5 transition-all duration-200
                ${
                  isActive
                    ? "bg-primary text-on-primary font-semibold shadow-sm"
                    : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
                }
              `}
            >
              <span 
                className="material-symbols-outlined" 
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-label-md text-label-md text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions (Pengaturan & Logout) */}
      <div className="mt-auto px-2 pt-4 border-t border-outline-variant">
        {/* Settings */}
        <Link
          href="/admin/settings"
          className={`
            flex items-center gap-3 px-4 py-3 rounded-lg group cursor-pointer active:translate-x-0.5 transition-all duration-200 mb-1
            ${
              pathname === "/admin/settings"
                ? "bg-primary text-on-primary font-semibold shadow-sm"
                : "text-on-surface-variant hover:text-primary hover:bg-surface-container"
            }
          `}
        >
          <span className="material-symbols-outlined">settings</span>
          <span className="font-label-md text-label-md text-sm">Pengaturan</span>
        </Link>

        {/* Logout */}
        <Link
          href="/admin/login"
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 text-error hover:bg-error-container/20 rounded-lg group cursor-pointer transition-all duration-200"
        >
          <span className="material-symbols-outlined">logout</span>
          <span className="font-label-md text-label-md text-sm">Logout</span>
        </Link>
      </div>
    </aside>
  );
}
