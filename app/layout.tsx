import { montserrat, inter } from "./fonts";
import "./globals.css";
import { CartProvider } from "@/components/cart/CartContext";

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