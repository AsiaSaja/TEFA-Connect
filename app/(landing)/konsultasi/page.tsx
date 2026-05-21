import type { Metadata } from "next";
import ConsultationHero from "@/components/consultation/ConsultationHero";
import ConsultationChallenges from "@/components/consultation/ConsultationChallenges";
import ConsultationServices from "@/components/consultation/ConsultationServices";
import ConsultationMethodology from "@/components/consultation/ConsultationMethodology";
import ConsultationOutputs from "@/components/consultation/ConsultationOutputs";
import ConsultationPricing from "@/components/consultation/ConsultationPricing";
import ConsultationCTA from "@/components/consultation/ConsultationCTA";

export const metadata: Metadata = {
  title: "Konsultasi TEFA - TEFA Connect by OSI",
  description:
    "Kami membantu SMK membangun Teaching Factory yang produktif, terukur, terdigitalisasi, dan terhubung dengan kebutuhan industri.",
};

export default function ConsultationPage() {
  return (
    <main className="min-h-screen bg-background">
      <ConsultationHero />
      <ConsultationChallenges />
      <ConsultationServices />
      <ConsultationMethodology />
      <ConsultationOutputs />
      <ConsultationPricing />
      <ConsultationCTA />
    </main>
  );
}
