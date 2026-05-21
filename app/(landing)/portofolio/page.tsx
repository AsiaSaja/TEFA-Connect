import type { Metadata } from "next";
import PortfolioContent from "@/components/portfolio/PortfolioContent";

export const metadata: Metadata = {
  title: "Portofolio Karya & Kolaborasi | TEFA Connect",
  description:
    "Lihat berbagai karya unggulan Teaching Factory (TEFA) SMK, implementasi teknologi OSI, dan kolaborasi project bersama industri untuk mencetak masa depan vokasi Indonesia.",
};

export default function PortfolioPage() {
  return (
    <>
      <PortfolioContent />
    </>
  );
}
