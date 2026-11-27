import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata(
  "Become a Distributor",
  "Explore a SKEEDO distribution partnership and share your market, network, and footwear experience.",
);

export default function DistributorLayout({ children }: { children: ReactNode }) {
  return children;
}
