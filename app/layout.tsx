import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Project Freedom™ | Spark Digital × Affikim",
  description: "A digital transformation proposal for Affikim by Spark Digital.",
  icons: { icon: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
