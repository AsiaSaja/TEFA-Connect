import SuperAdminSidebar from "@/components/admin/super-admin/SuperAdminSidebar";
import SuperAdminTopBar from "@/components/admin/super-admin/SuperAdminTopBar";
import SuperAdminAuthGuard from "@/components/admin/super-admin/SuperAdminAuthGuard";

export default function SuperAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SuperAdminAuthGuard>
      <div className="min-h-screen bg-surface">
        {/* Sidebar navigation specific to Super Admin */}
        <SuperAdminSidebar />
        
        {/* Main viewport area shifted right to make space for the sidebar */}
        <main className="ml-64 min-h-screen flex flex-col">
          {/* Top administration bar with dynamic session status */}
          <SuperAdminTopBar />
          
          {/* Main nested route page content container */}
          <div className="p-stack-lg max-w-container-max-width mx-auto w-full flex-1">
            {children}
          </div>
        </main>
      </div>
    </SuperAdminAuthGuard>
  );
}
