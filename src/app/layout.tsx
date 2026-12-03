import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans, Ruthie } from "next/font/google";
import { CartProvider } from "@/context/CartContext";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const ruthie = Ruthie({
  subsets: ["latin", "latin-ext"],
  weight: ["400"],
  variable: "--font-signature",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Čokoláda Koller — Ručne vyrábaná čokoláda z Malinova",
    template: "%s | Čokoláda Koller",
  },
  description:
    "Rodinná slovenská čokoládovňa od roku 2000. Ručne vyrábané tabuľkové čokolády z prvotriedneho kakaa, lyofilizovaného ovocia, pražených orechov a vanilky Bourbon Madagascar.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="sk"
      className={`${cormorant.variable} ${jakarta.variable} ${ruthie.variable}`}
    >
      <body>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
