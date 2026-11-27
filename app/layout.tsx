import type { Metadata } from "next";
import type { ReactNode } from "react";

import "../src/styles.css";
import { Header, Footer } from "@/components/brand/shell";
import { Providers } from "@/components/providers";

export const metadata: Metadata = {
  title: "SKEEDO — Industrial Safety Footwear",
  description:
    "SKEEDO industrial safety footwear. Purposeful design, comfort and protection for the people who build our world.",
  authors: [{ name: "SKEEDO" }],
  openGraph: {
    title: "SKEEDO — Industrial Safety Footwear",
    description: "Comfort is important. Safety is paramount. Discover SKEEDO.",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/favicon.png" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/fonts/fonts.css" />
      </head>
      <body>
        <Providers>
          {/* Required: nested routes render here. Removing this breaks all child routes. */}
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
