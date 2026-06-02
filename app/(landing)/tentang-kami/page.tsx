import type { Metadata } from "next";
import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutVisionMission from "@/components/about/AboutVisionMission";
import AboutValues from "@/components/about/AboutValues";
import AboutTeam from "@/components/about/AboutTeam";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal OSI dan TEFA Connect — misi kami menghubungkan SMK dan industri untuk membangun ekosistem pendidikan vokasi yang produktif dan berdaya saing global.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background font-body-md">
      <AboutHero />
      <AboutStory />
      <AboutVisionMission />
      <AboutValues />
      <AboutTeam />
      <AboutCTA />
    </main>
  );
}
