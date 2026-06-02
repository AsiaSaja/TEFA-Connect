import AdminSidebar from "@/components/admin/AdminSidebar";
import AdminTopBar from "@/components/admin/AdminTopBar";
import AdminAuthGuard from "@/components/admin/AdminAuthGuard";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminAuthGuard>
      <div className="min-h-screen bg-surface">
        <AdminSidebar />
        <main className="ml-72 min-h-screen">
          <AdminTopBar />
          <div className="p-stack-lg max-w-container-max-width mx-auto">
            {children}
          </div>
        </main>
      </div>
    </AdminAuthGuard>
  );
}
