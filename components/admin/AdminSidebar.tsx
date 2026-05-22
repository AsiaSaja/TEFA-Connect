'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  label: string;
  icon: string;
  href: string;
  separator?: boolean;
  exact?: boolean;
}

const navItems: NavItem[] = [
  { label: "Dashboard Sekolah", icon: "dashboard", href: "/school/dashboard" },
  { label: "Profil Sekolah", icon: "school", href: "/school/profile" },
  { label: "Produk TEFA", icon: "inventory_2", href: "/school/products", exact: true },
  { label: "Tambah Produk", icon: "add_box", href: "/school/products/add" },
  { label: "Pesanan Masuk", icon: "receipt_long", href: "/school/orders" },
  { label: "Logout", icon: "logout", href: "/login", separator: true },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-full w-72 z-50 flex flex-col py-6 bg-primary shadow-lg border-r border-outline-variant/10 overflow-hidden">
      {/* Logo */}
      <div className="px-6 mb-8">
        <Link href="/school/dashboard" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-linear-to-tr from-secondary to-secondary-container flex items-center justify-center text-white font-extrabold text-xl shadow-md">
            T
          </div>
          <div>
            <h1 className="font-headline-md text-headline-md font-bold text-white leading-tight">
              TEFA Connect
            </h1>
            <p className="text-caption text-on-primary/60">
              Administrator Sekolah
            </p>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto sidebar-scrollbar px-2">
        {navItems.map((item) => {
          const isActive = item.exact ? pathname === item.href : pathname === item.href || pathname?.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center gap-3 mx-2 my-1 px-4 py-3 rounded-lg transition-all duration-200
                ${item.separator ? "border-t border-white/5 mt-4" : ""}
                ${
                  isActive
                    ? "bg-secondary-container text-on-secondary-container font-semibold scale-[0.98]"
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
    </aside>
  );
}
