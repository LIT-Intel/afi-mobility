import type { Metadata } from "next";
import DemoSwitcher from "./components/DemoSwitcher";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Freedom™ | Affikim Digital Platform",
  description: "Interactive Project Freedom proposal, Performance Driven AFI Mobility website, and AFI Intel operations demo.",
  metadataBase: new URL("https://afi-mobility.vercel.app"),
  openGraph: {
    title: "Project Freedom™ | Affikim Digital Platform",
    description: "Explore the Affikim digital transformation proposal, public mobility experience, and connected operations platform.",
    images: [{ url: "/og.png", width: 1733, height: 907, alt: "Project Freedom interactive platform" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Freedom™ | Affikim Digital Platform",
    description: "A connected digital mobility and operations experience for Affikim.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><DemoSwitcher/>{children}</body></html>;
}
