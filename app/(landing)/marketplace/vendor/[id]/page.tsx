import { getVendorBySlug } from "@/lib/vendors";
import { PRODUCTS } from "@/lib/products";
import VendorProfileContent from "@/components/marketplace/VendorProfileContent";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function VendorProfilePage({ params }: PageProps) {
  const { id } = await params;
  
  // Resolve vendor details
  const vendor = getVendorBySlug(id);
  
  // Find actual products in database for this vendor
  // We match by comparing the provider string
  const databaseProducts = PRODUCTS.filter(
    (p) => p.provider.toLowerCase().replace(/[^a-z0-9]/g, "") === vendor.name.toLowerCase().replace(/[^a-z0-9]/g, "")
  );

  return (
    <main className="min-h-screen bg-[#faf9fd] font-body-md flex flex-col pt-24">
      {/* Dynamic Profile content with full client interactions */}
      <VendorProfileContent vendor={vendor} databaseProducts={databaseProducts} />
    </main>
  );
}
