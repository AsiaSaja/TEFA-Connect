import DashboardHeader from "@/components/admin/school/dashboard/DashboardHeader";
import StatsGrid from "@/components/admin/school/dashboard/StatsGrid";
import SalesChart from "@/components/admin/school/dashboard/SalesChart";
import TopProducts from "@/components/admin/school/dashboard/TopProducts";
import OrderStatusChart from "@/components/admin/school/dashboard/OrderStatusChart";
import AdminRecommendations from "@/components/admin/school/dashboard/AdminRecommendations";
import HelpCard from "@/components/admin/school/dashboard/HelpCard";
import RecentOrdersTable from "@/components/admin/school/dashboard/RecentOrdersTable";
import StockAlertTable from "@/components/admin/school/dashboard/StockAlertTable";
import QuickActionFAB from "@/components/admin/school/dashboard/QuickActionFAB";

export default function SchoolDashboardPage() {
  return (
    <>
      {/* Page Header */}
      <DashboardHeader />

      {/* Stats Cards */}
      <StatsGrid />

      {/* Bento Grid: Charts + Sidebar */}
      <div className="grid grid-cols-12 gap-gutter mb-stack-lg">
        {/* Charts Section (8/12) */}
        <div className="col-span-12 lg:col-span-8 space-y-gutter">
          <SalesChart />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            <TopProducts />
            <OrderStatusChart />
          </div>
        </div>

        {/* Recommendations Sidebar (4/12) */}
        <div className="col-span-12 lg:col-span-4 space-y-gutter">
          <AdminRecommendations />
          <HelpCard />
        </div>
      </div>

      {/* Tables */}
      <RecentOrdersTable />
      <StockAlertTable />

      {/* FAB */}
      <QuickActionFAB />
    </>
  );
}
