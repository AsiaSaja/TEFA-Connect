"use client";

import { useAuthGuard } from "@/lib/useAuthGuard";

/**
 * Client-side auth wrapper for school admin routes.
 * Checks that the user is logged in with a "vendor" role (school accounts).
 * Redirects to /admin/login if unauthorized.
 */
export default function AdminAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isLoading } = useAuthGuard(["vendor", "admin", "super-admin"], "/admin/login");

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <span className="material-symbols-outlined text-4xl animate-spin text-secondary">
            progress_activity
          </span>
          <span className="text-sm font-semibold text-on-surface-variant">
            Memverifikasi akses...
          </span>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
