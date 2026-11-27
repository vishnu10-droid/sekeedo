import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata(
  "Frequently Asked Questions",
  "Answers about SKEEDO footwear concepts, product information, distribution, and the industries we serve.",
);

export default function FaqLayout({ children }: { children: ReactNode }) {
  return children;
}
