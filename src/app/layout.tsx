import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import { NavInferior, NavSuperior } from "@/components/Navegacion";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const outfit = Outfit({ variable: "--font-outfit", subsets: ["latin"], weight: ["600", "700", "800"] });

export const metadata: Metadata = {
  title: "Show Dance Hub",
  description: "Horarios de clases y matrícula en línea de la academia Show Dance.",
  applicationName: "Show Dance Hub",
  appleWebApp: { capable: true, title: "Show Dance", statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
  other: { "apple-mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  themeColor: "#0e0f1a",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${outfit.variable} escenario font-sans antialiased`}>
        <NavSuperior />
        <main className="mx-auto w-full max-w-5xl px-4 pb-28 sm:pb-16">{children}</main>
        <NavInferior />
      </body>
    </html>
  );
}
