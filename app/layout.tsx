import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Freedom™ | Spark Digital × Affikim",
  description: "A digital transformation proposal for Affikim by Spark Digital.",
  metadataBase: new URL("https://affikim-project-freedom.vraymond43.chatgpt.site"),
  openGraph: {
    title: "Project Freedom™ | Spark Digital × Affikim",
    description: "An interactive enterprise digital transformation proposal for Affikim.",
    images: [{ url: "/og.png", width: 1733, height: 907, alt: "Project Freedom interactive proposal" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Project Freedom™ | Spark Digital × Affikim",
    description: "An interactive enterprise digital transformation proposal for Affikim.",
    images: ["/og.png"],
  },
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
