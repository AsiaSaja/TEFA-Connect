import type { Metadata } from "next";
import TrainingHero from "@/components/training/TrainingHero";
import TrainingCategories from "@/components/training/TrainingCategories";
import PopularPrograms from "@/components/training/PopularPrograms";
import LearningMethods from "@/components/training/LearningMethods";
import TrainingDeliverables from "@/components/training/TrainingDeliverables";
import TargetAudience from "@/components/training/TargetAudience";
import TrainingCTA from "@/components/training/TrainingCTA";

export const metadata: Metadata = {
  title: "Training & Bootcamp | TEFA Connect",
  description:
    "Tingkatkan kompetensi melalui pelatihan Web Development, IoT, Mobile Development, AI, Cybersecurity, Data Analytics, dan Digital Marketing berbasis project nyata.",
};

export default function TrainingPage() {
  return (
    <main className="min-h-screen bg-background">
      <TrainingHero />
      <TrainingCategories />
      <PopularPrograms />
      <LearningMethods />
      <TrainingDeliverables />
      <TargetAudience />
      <TrainingCTA />
    </main>
  );
}
