import ProductHeader from "@/components/admin/school/products/ProductHeader";
import ProductFilters from "@/components/admin/school/products/ProductFilters";
import ProductTable from "@/components/admin/school/products/ProductTable";
import ProductSummary from "@/components/admin/school/products/ProductSummary";

export default function ProductTEFAPage() {
  return (
    <>
      <ProductHeader />
      <div className="space-y-gutter">
        <ProductFilters />
        <ProductTable />
        <ProductSummary />
      </div>
    </>
  );
}
