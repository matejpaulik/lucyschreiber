import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Schreiber | Art of PMU - Permanent Makeup & Školení",
  description: "Lucie Schreiber - PMU Mistryně & Trenérka. Permanentní makeup obočí, rtů, očních linek. Profesionální školení a mistrovské kurzy.",
  keywords: ["PMU", "permanentní makeup", "microblading", "obočí", "rty", "oční linky", "školení", "Lucie Schreiber", "Praha"],
  authors: [{ name: "Schreiber Art of PMU" }],
  openGraph: {
    title: "Schreiber | Art of PMU",
    description: "Profesionální Permanentní Makeup & Školení od Lucie Schreiber",
    type: "website",
    locale: "cs_CZ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="cs" className={`${cormorant.variable} ${montserrat.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
