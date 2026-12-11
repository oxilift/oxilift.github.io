import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Archivo } from "next/font/google";
import "./site.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-archivo", display: "swap" });

export const metadata: Metadata = {
  other: { "text-scale": "scale" },
  icons: { icon: "/assets/oxilift.png" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#111214" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0e10" },
  ],
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en" className={archivo.variable}><body>{children}</body></html>;
}
