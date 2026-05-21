import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS } from "@/lib/products";
import ProductGallery from "@/components/marketplace/ProductGallery";
import ProductDetailsInfo from "@/components/marketplace/ProductDetailsInfo";
import ProductTabs from "@/components/marketplace/ProductTabs";
import ProductVendor from "@/components/marketplace/ProductVendor";
import ProductRelated from "@/components/marketplace/ProductRelated";


// Safe dynamic metadata mapping for the 5 premium products
const PRODUCT_EXTRA_IMAGES: Record<string, string[]> = {
  "robotic-arm-kit-industrial-grade": [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDpuBmK5NN1a8VyMHNMXGjzXeoFlVt-7q42m_-A3JMUSsoG_jUluSvryPJ6VhCj2UCdgEcuVi-QtFeSxyA4rn1TC2VPJBh77o6pF9IGCRRwkW_zngFVpZ9HCZjMf4rHiRHs3FeZas0RepzpwqF9ls1OzBe4DRs4ker9MlV70w-NyRO7t4JmiGyTdvS5iHiyXRWbRzbt_IGqj-zisaNP_pgAsRKwnv43CKmO1FKeYEghn5USqzjiFOvmdp2GcXgCI5cgJoC6zuzJjbQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCVT39SFEhHvCH0ieEup6MyvD0ru-Ouapr5LHWMIqcq6AdMJYgqSVByaF45Aav59V1Mj6-VWAddMj7RnzSEQYK9LqUyFp5hQvry5I1Rz44yeQmQcMqjzNQsZEriruIRZ5nabj7A-7oxnZsndtKGXaIJUJvjkfWhfA9iXFcGG0Sl_uS2cLl-zjJ1RkFf-juyFvxtXL38XhmNbAN8B2ZyEitN6n2RviNoydw52U2yPaVfqpSS3S6mTJaJExDMGU0-gAbIydmmf1mtRSU",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDanixUnrKNxj3Cax_pshmOnZb4jvHz_7GBTK3r6ydOAAAEoD4uOVUYpsG6dhqbLJ9neZMfJwQeeehLGED21D_Dh6CNSpGBotvi6yEEikWMXPvIlMprVWqYlnlVkCIZXj7-9QNhC2o_X0hINsrC7ENkKBPIXj1qQAXcIHQwezHVWxW3-5RWDGnRZidYsFA2CIflisZK7xPKxbG_05e9yGINyZkspy-RlFsZXVCnpVXzfNSZ3OkG9ZndLm-O1n5VFV7st9gURDP7QJc",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmYeTYOVFjZUHyvzlpZRNLKQNwRH1OuqHYCLNQdfBuyhB1kRRpJ-lwN489ZfvuSFvwGssHt5-sClUMvF5ACfqaodbEjS4ZWjE3pR3glOK1-PTTk8osmiEciqRdUs1Z5wyQ3NlWcXz2ClYWoe_lU_H6GTvb-aeMmLUrJA3CvoUa6dtHh_hf5sU9JfDk6BiGq-7Bsuo5eU3fuMt50_uJKLFAxJ329iC6JRbSfHb42Wvix8rWKgPg5wzr6_m_QlmNAYvBgc6KAqNAe8"
  ],
  "plc-trainer-kit-standard": [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDanixUnrKNxj3Cax_pshmOnZb4jvHz_7GBTK3r6ydOAAAEoD4uOVUYpsG6dhqbLJ9neZMfJwQeeehLGED21D_Dh6CNSpGBotvi6yEEikWMXPvIlMprVWqYlnlVkCIZXj7-9QNhC2o_X0hINsrC7ENkKBPIXj1qQAXcIHQwezHVWxW3-5RWDGnRZidYsFA2CIflisZK7xPKxbG_05e9yGINyZkspy-RlFsZXVCnpVXzfNSZ3OkG9ZndLm-O1n5VFV7st9gURDP7QJc",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCVT39SFEhHvCH0ieEup6MyvD0ru-Ouapr5LHWMIqcq6AdMJYgqSVByaF45Aav59V1Mj6-VWAddMj7RnzSEQYK9LqUyFp5hQvry5I1Rz44yeQmQcMqjzNQsZEriruIRZ5nabj7A-7oxnZsndtKGXaIJUJvjkfWhfA9iXFcGG0Sl_uS2cLl-zjJ1RkFf-juyFvxtXL38XhmNbAN8B2ZyEitN6n2RviNoydw52U2yPaVfqpSS3S6mTJaJExDMGU0-gAbIydmmf1mtRSU",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDpuBmK5NN1a8VyMHNMXGjzXeoFlVt-7q42m_-A3JMUSsoG_jUluSvryPJ6VhCj2UCdgEcuVi-QtFeSxyA4rn1TC2VPJBh77o6pF9IGCRRwkW_zngFVpZ9HCZjMf4rHiRHs3FeZas0RepzpwqF9ls1OzBe4DRs4ker9MlV70w-NyRO7t4JmiGyTdvS5iHiyXRWbRzbt_IGqj-zisaNP_pgAsRKwnv43CKmO1FKeYEghn5USqzjiFOvmdp2GcXgCI5cgJoC6zuzJjbQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmYeTYOVFjZUHyvzlpZRNLKQNwRH1OuqHYCLNQdfBuyhB1kRRpJ-lwN489ZfvuSFvwGssHt5-sClUMvF5ACfqaodbEjS4ZWjE3pR3glOK1-PTTk8osmiEciqRdUs1Z5wyQ3NlWcXz2ClYWoe_lU_H6GTvb-aeMmLUrJA3CvoUa6dtHh_hf5sU9JfDk6BiGq-7Bsuo5eU3fuMt50_uJKLFAxJ329iC6JRbSfHb42Wvix8rWKgPg5wzr6_m_QlmNAYvBgc6KAqNAe8"
  ],
  "iot-advanced-sensor-kit": [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCfioHf9FixX3C9Ri6fT6T_tOJRnDCPEI0HI8lkJFZUPlz_1o8jJFowLFaHdXbHyChh2m3Fot59mERc6S83e2wUo1R0nLHOMq_wZb9_cCRW0kpuValxTSHZzCMtN9OiBuwUEQw4N32UFcZxbpI_WME0Cx9wXMyz4NM79aagCDlME1LkrAZcKJl2Jq3lLI3y5FIErH46KUTn14-zTnLtrIxWrUeiKTGxCsRrIEinOBGE3jQH7JDY9KfhWp8mCFhaLD6gmeOWQxXgAZU",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmYeTYOVFjZUHyvzlpZRNLKQNwRH1OuqHYCLNQdfBuyhB1kRRpJ-lwN489ZfvuSFvwGssHt5-sClUMvF5ACfqaodbEjS4ZWjE3pR3glOK1-PTTk8osmiEciqRdUs1Z5wyQ3NlWcXz2ClYWoe_lU_H6GTvb-aeMmLUrJA3CvoUa6dtHh_hf5sU9JfDk6BiGq-7Bsuo5eU3fuMt50_uJKLFAxJ329iC6JRbSfHb42Wvix8rWKgPg5wzr6_m_QlmNAYvBgc6KAqNAe8",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDRZmKaQwjRppxIZKbyBzzZpmvFkOF6HfIedvhrl06f-IggjHJAaesdsaeYj497QOuNSHzYWIfVj7uFs-fISGVSabLdBnLYOd1V8jqfo8lkS_5HAZNYEzYpunZcGeN_6LNfVftXlC77YLDk_PYX--sa_1g2YobAvk_Ea2LCP3FFkfpZBThO9iKyRpWDetFU4_-fXPYzWVpyOvKLbJ-jRK1k0cRlij05IEgOPu0OrbQBBbVaSq3mHgwXzhlhFWRzdIEu57X-5u73KJY",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCVT39SFEhHvCH0ieEup6MyvD0ru-Ouapr5LHWMIqcq6AdMJYgqSVByaF45Aav59V1Mj6-VWAddMj7RnzSEQYK9LqUyFp5hQvry5I1Rz44yeQmQcMqjzNQsZEriruIRZ5nabj7A-7oxnZsndtKGXaIJUJvjkfWhfA9iXFcGG0Sl_uS2cLl-zjJ1RkFf-juyFvxtXL38XhmNbAN8B2ZyEitN6n2RviNoydw52U2yPaVfqpSS3S6mTJaJExDMGU0-gAbIydmmf1mtRSU"
  ],
  "precision-3d-printer-smk-ed": [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuClxLCsAb_1MlmfHWNj2BZpUBFWfVnJLuNKha33x_68k56uZOcl6lUxKgQJ9GNWBHSnQVZcK_yfRHUtEM3EWQUiqGz-DodTJuf4hqdUx7pBf6zMmw36YpoQ1y_31oSW7FT5FNl_vwf3wZ0OQ7B2DFYea8cVQfaKJDZJn_-yQ5O0r27An-N_PIKvQ7SYzPTJwpBiYSxyGaWwwQ6OmA79cSfxLHFcpJuV_kjO7H5W4mEIwaVwsSqmBEeqnW-av7Fjhph7oWWZ68RG7f4",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDxTQSe1KgmO8LRNEYl3wB-HLILKbuATapKZgeKuVca0UFGcq-5LRP1ax8gV5fzhhLn8ApcN5eC4M1DKrgxgQkM_BU9uuKo7RXY4yo3EBQL4LLsL29l76fYwzTCL4S8Wpi4AfThEQnOZfzqT1EJKo74gbFtv34BXs3Oz0rC1qkZPLKDHXlf67OPiaj3CdSrat0S-lVtxTP3sIduYP0ryrpCBBXZibS91V7txlXsxAk4yW05RLv_1Gy9RqOWHyLPb5PZDkNa1lQmD00",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDpuBmK5NN1a8VyMHNMXGjzXeoFlVt-7q42m_-A3JMUSsoG_jUluSvryPJ6VhCj2UCdgEcuVi-QtFeSxyA4rn1TC2VPJBh77o6pF9IGCRRwkW_zngFVpZ9HCZjMf4rHiRHs3FeZas0RepzpwqF9ls1OzBe4DRs4ker9MlV70w-NyRO7t4JmiGyTdvS5iHiyXRWbRzbt_IGqj-zisaNP_pgAsRKwnv43CKmO1FKeYEghn5USqzjiFOvmdp2GcXgCI5cgJoC6zuzJjbQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCVT39SFEhHvCH0ieEup6MyvD0ru-Ouapr5LHWMIqcq6AdMJYgqSVByaF45Aav59V1Mj6-VWAddMj7RnzSEQYK9LqUyFp5hQvry5I1Rz44yeQmQcMqjzNQsZEriruIRZ5nabj7A-7oxnZsndtKGXaIJUJvjkfWhfA9iXFcGG0Sl_uS2cLl-zjJ1RkFf-juyFvxtXL38XhmNbAN8B2ZyEitN6n2RviNoydw52U2yPaVfqpSS3S6mTJaJExDMGU0-gAbIydmmf1mtRSU"
  ],
  "mobile-robot-autonomous": [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCVT39SFEhHvCH0ieEup6MyvD0ru-Ouapr5LHWMIqcq6AdMJYgqSVByaF45Aav59V1Mj6-VWAddMj7RnzSEQYK9LqUyFp5hQvry5I1Rz44yeQmQcMqjzNQsZEriruIRZ5nabj7A-7oxnZsndtKGXaIJUJvjkfWhfA9iXFcGG0Sl_uS2cLl-zjJ1RkFf-juyFvxtXL38XhmNbAN8B2ZyEitN6n2RviNoydw52U2yPaVfqpSS3S6mTJaJExDMGU0-gAbIydmmf1mtRSU",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDpuBmK5NN1a8VyMHNMXGjzXeoFlVt-7q42m_-A3JMUSsoG_jUluSvryPJ6VhCj2UCdgEcuVi-QtFeSxyA4rn1TC2VPJBh77o6pF9IGCRRwkW_zngFVpZ9HCZjMf4rHiRHs3FeZas0RepzpwqF9ls1OzBe4DRs4ker9MlV70w-NyRO7t4JmiGyTdvS5iHiyXRWbRzbt_IGqj-zisaNP_pgAsRKwnv43CKmO1FKeYEghn5USqzjiFOvmdp2GcXgCI5cgJoC6zuzJjbQ",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuDanixUnrKNxj3Cax_pshmOnZb4jvHz_7GBTK3r6ydOAAAEoD4uOVUYpsG6dhqbLJ9neZMfJwQeeehLGED21D_Dh6CNSpGBotvi6yEEikWMXPvIlMprVWqYlnlVkCIZXj7-9QNhC2o_X0hINsrC7ENkKBPIXj1qQAXcIHQwezHVWxW3-5RWDGnRZidYsFA2CIflisZK7xPKxbG_05e9yGINyZkspy-RlFsZXVCnpVXzfNSZ3OkG9ZndLm-O1n5VFV7st9gURDP7QJc",
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCBmYeTYOVFjZUHyvzlpZRNLKQNwRH1OuqHYCLNQdfBuyhB1kRRpJ-lwN489ZfvuSFvwGssHt5-sClUMvF5ACfqaodbEjS4ZWjE3pR3glOK1-PTTk8osmiEciqRdUs1Z5wyQ3NlWcXz2ClYWoe_lU_H6GTvb-aeMmLUrJA3CvoUa6dtHh_hf5sU9JfDk6BiGq-7Bsuo5eU3fuMt50_uJKLFAxJ329iC6JRbSfHb42Wvix8rWKgPg5wzr6_m_QlmNAYvBgc6KAqNAe8"
  ]
};

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;

  // Look up the product based on slug (which is stored in the 'id' URL parameter)
  const product = PRODUCTS.find((p) => p.slug === id);

  if (!product) {
    notFound();
  }

  // Get gallery images for the product (fallback to just the primary image if not in premium list)
  const galleryImages = PRODUCT_EXTRA_IMAGES[product.slug] || [product.image];

  return (
    <main className="min-h-screen bg-background font-body-md flex flex-col pt-24">
      {/* Breadcrumb Navigation Header */}
      <div className="bg-white border-b border-outline-variant/60 py-4 px-4 md:px-margin-desktop shadow-sm">
        <div className="max-w-container-max-width mx-auto flex items-center gap-2 text-xs font-semibold text-on-surface-variant overflow-x-auto scrollbar-none whitespace-nowrap">
          <Link href="/" className="hover:text-[#002147] transition-colors">
            Beranda
          </Link>
          <span className="material-symbols-outlined text-sm font-bold select-none text-outline">
            chevron_right
          </span>
          <Link href="/marketplace" className="hover:text-[#002147] transition-colors">
            Marketplace
          </Link>
          <span className="material-symbols-outlined text-sm font-bold select-none text-outline">
            chevron_right
          </span>
          <span className="text-secondary select-none">
            {product.category}
          </span>
          <span className="material-symbols-outlined text-sm font-bold select-none text-outline">
            chevron_right
          </span>
          <span className="text-[#002147] select-none font-bold">
            {product.title}
          </span>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-grow max-w-container-max-width mx-auto w-full px-4 md:px-margin-desktop py-8 md:py-12 space-y-10 md:space-y-12">
        {/* Core Layout Grid: Gallery & Main Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Gallery */}
          <div className="lg:col-span-5 w-full">
            <ProductGallery images={galleryImages} />
          </div>

          {/* Right Column: Key Details & Purchasing */}
          <div className="lg:col-span-7 w-full">
            <ProductDetailsInfo product={product} />
          </div>
        </div>

        {/* Section 2: School Vendor Profile */}
        <ProductVendor providerName={product.provider} />

        {/* Section 3: Technical Tabs (Specs, Desc, Output, Reviews) */}
        <ProductTabs productSlug={product.slug} />

        {/* Section 4: Related Products Grid */}
        <ProductRelated currentProductSlug={product.slug} category={product.category} />
      </div>

    </main>
  );
}
