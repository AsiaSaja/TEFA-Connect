"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { parseUserSession } from "@/lib/validation";
import { STORAGE_KEYS } from "@/lib/config";
import type { UserSession } from "@/lib/types";

type AllowedRole = "admin" | "user" | "vendor" | "super-admin";

/**
 * Client-side auth guard hook for admin routes.
 * Checks localStorage session and redirects if unauthenticated or unauthorized.
 *
 * @param allowedRoles - Array of roles permitted to access the route
 * @param redirectTo - Route to redirect unauthorized users to (default: "/login")
 * @returns { session, isLoading } - Current session and loading state
 */
export function useAuthGuard(
  allowedRoles: AllowedRole[],
  redirectTo = "/login"
) {
  const router = useRouter();
  const [session, setSession] = useState<UserSession | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEYS.USER_SESSION);
    if (!raw) {
      router.replace(redirectTo);
      return;
    }

    try {
      const parsed = parseUserSession(raw);
      if (!parsed || !parsed.isLoggedIn) {
        router.replace(redirectTo);
        return;
      }

      // Check role authorization
      const userRole = parsed.user?.role;
      if (userRole && !allowedRoles.includes(userRole as AllowedRole)) {
        router.replace("/login");
        return;
      }

      setSession(parsed);
    } catch {
      router.replace(redirectTo);
    } finally {
      setIsLoading(false);
    }
  }, [allowedRoles, redirectTo, router]);

  return { session, isLoading };
}
