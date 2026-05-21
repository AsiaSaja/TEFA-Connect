import type { Metadata } from "next";
import MentoringHero from "@/components/mentoring/MentoringHero";
import MentoringPrograms from "@/components/mentoring/MentoringPrograms";
import MentoringComparison from "@/components/mentoring/MentoringComparison";
import MentoringTimeline from "@/components/mentoring/MentoringTimeline";
import MentoringBenefits from "@/components/mentoring/MentoringBenefits";
import MentoringCTA from "@/components/mentoring/MentoringCTA";

export const metadata: Metadata = {
  title: "Pendampingan Industri - TEFA Connect by OSI",
  description:
    "Tingkatkan kualitas, kapasitas, dan kemandirian Teaching Factory SMK Anda melalui program pendampingan komprehensif, terstruktur, dan selaras dengan standar operasional industri global.",
};

export default function MentoringPage() {
  return (
    <main className="min-h-screen bg-background">
      <MentoringHero />
      <MentoringPrograms />
      <MentoringComparison />
      <MentoringTimeline />
      <MentoringBenefits />
      <MentoringCTA />
    </main>
  );
}
