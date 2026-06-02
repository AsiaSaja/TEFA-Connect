import type { Metadata } from "next";
import { montserrat, inter } from "./fonts";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartContext";

export const metadata: Metadata = {
  title: {
    default: "TEFA Connect — Empowering Vocational Excellence",
    template: "%s | TEFA Connect",
  },
  description:
    "Platform marketplace Teaching Factory yang menghubungkan produk unggulan SMK dengan industri. Marketplace, training, konsultasi, dan pendampingan TEFA dalam satu ekosistem digital.",
  keywords: ["TEFA", "Teaching Factory", "SMK", "marketplace", "vocational", "training", "OSI"],
  authors: [{ name: "OSI - TEFA Connect" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "TEFA Connect",
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={`${montserrat.variable} ${inter.variable}`}>
      <head>
        {/* Material Symbols */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
        />
      </head>
      <body className="font-body-md bg-background text-on-background antialiased">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}