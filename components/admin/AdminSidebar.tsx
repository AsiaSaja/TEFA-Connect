'use client';

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface NavItem {
  label: string;
  icon: string;
  href: string;
  separator?: boolean;
  exact?: boolean;
}

const schoolNavItems: NavItem[] = [
  { label: "Dashboard Sekolah", icon: "dashboard", href: "/school/dashboard" },
  { label: "Profil Sekolah", icon: "school", href: "/school/profile" },
  { label: "Produk TEFA", icon: "inventory_2", href: "/school/products", exact: true },
  { label: "Tambah Produk", icon: "add_box", href: "/school/products/add" },
  { label: "Pesanan Masuk", icon: "receipt_long", href: "/school/orders" },
  { label: "Logout", icon: "logout", href: "/login", separator: true },
];

const industryNavItems: NavItem[] = [
  { label: "Dashboard", icon: "dashboard", href: "/industry/dashboard" },
  { label: "Management", icon: "business_center", href: "/industry/management" },
  { label: "Analytics", icon: "analytics", href: "/industry/analytics" },
  { label: "Marketplace", icon: "shopping_cart", href: "/industry/marketplace" },
  { label: "Users", icon: "group", href: "/industry/users" },
  { label: "Settings", icon: "settings", href: "/industry/settings" },
  { label: "Logout", icon: "logout", href: "/login", separator: true },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<"admin" | "vendor" | null>(null);

  useEffect(() => {
    const raw = localStorage.getItem("tefa_user_session");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.user?.role === "vendor") {
          setRole("vendor");
        } else {
          setRole("admin");
        }
      } catch {
        setRole("admin");
      }
    } else {
      // Fallback detection based on route pathname
      if (pathname?.startsWith("/industry")) {
        setRole("vendor");
      } else {
        setRole("admin");
      }
    }
  }, [pathname]);

  const activeRole = role || "admin";
  const items = activeRole === "vendor" ? industryNavItems : schoolNavItems;
  const brandHref = activeRole === "vendor" ? "/industry/dashboard" : "/school/dashboard";
  const brandSub = activeRole === "vendor" ? "by OSI Industrial" : "Administrator Sekolah";

  const handleLogout = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (confirm("Apakah Anda yakin ingin keluar dari akun admin?")) {
      localStorage.removeItem("tefa_user_session");
      window.dispatchEvent(new StorageEvent("storage", { key: "tefa_user_session" }));
      // Let next link component redirect to login page, or route explicitly
    } else {
      e.preventDefault();
    }
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-72 z-50 flex flex-col py-6 bg-primary shadow-lg border-r border-outline-variant/10 overflow-hidden">
      {/* Logo */}
      <div className="px-6 mb-8">
        <Link href={brandHref} className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-linear-to-tr from-secondary to-secondary-container flex items-center justify-center text-white font-extrabold text-xl shadow-md">
            T
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-white leading-tight">
              TEFA Connect
            </h1>
            <p className="text-caption text-on-primary/60">
              {brandSub}
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-grow overflow-y-auto sidebar-scrollbar px-2">
        {items.map((item) => {
          const isLogout = item.icon === "logout";
          const isActive = item.exact 
            ? pathname === item.href 
            : pathname === item.href || pathname?.startsWith(item.href + "/");

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={isLogout ? handleLogout : undefined}
              className={`
                flex items-center gap-3 mx-2 my-1 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer
                ${item.separator ? "border-t border-white/5 mt-4" : ""}
                ${
                  isActive
                    ? "bg-secondary-container text-on-secondary-container font-semibold scale-[0.98]"
                    : isLogout
                      ? "text-error hover:bg-error-container/20"
                      : "text-on-primary/70 hover:text-white hover:bg-white/10"
                }
              `}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span className="font-label-md text-label-md">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Create New quick-action for Industry admin at the bottom if vendor */}
      {activeRole === "vendor" && (
        <div className="px-4 mt-auto">
          <button 
            onClick={() => window.dispatchEvent(new CustomEvent("simulate-new-inquiry"))}
            className="w-full py-3 px-4 bg-secondary-container text-on-secondary-container rounded-lg font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity cursor-pointer text-xs"
          >
            <span className="material-symbols-outlined text-[16px]">add</span>
            <span>Simulate Request</span>
          </button>
        </div>
      )}
    </aside>
  );
}

