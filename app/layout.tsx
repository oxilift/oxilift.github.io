import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./site.css";

export const metadata: Metadata = {
  title: "Oxilift · AppImage manager for Linux",
  description: "Manage your AppImages on Linux. Add apps to your desktop menu, check for updates, and restore earlier versions with Oxilift.",
  icons: { icon: "/assets/oxilift.png" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#111214" },
  ],
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
