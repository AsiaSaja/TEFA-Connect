import type { Metadata } from "next";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import SolutionsCategories from "@/components/solutions/SolutionsCategories";
import SolutionsPackages from "@/components/solutions/SolutionsPackages";
import SolutionsPortfolio from "@/components/solutions/SolutionsPortfolio";
import SolutionsWorkflow from "@/components/solutions/SolutionsWorkflow";
import SolutionsCTA from "@/components/solutions/SolutionsCTA";

export const metadata: Metadata = {
  title: "Solusi OSI",
  description:
    "Solusi lengkap dari OSI untuk membangun, mendigitalisasi, dan menghubungkan Teaching Factory SMK dengan ekosistem industri nasional.",
};

export default function SolutionsPage() {
  return (
    <main className="min-h-screen bg-background font-body-md">
      <SolutionsHero />
      <SolutionsCategories />
      <SolutionsPackages />
      <SolutionsPortfolio />
      <SolutionsWorkflow />
      <SolutionsCTA />
    </main>
  );
}
