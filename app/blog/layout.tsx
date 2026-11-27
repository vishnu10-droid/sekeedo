import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/page-metadata";

export const metadata: Metadata = pageMetadata(
  "SKEEDO Journal",
  "Design notes and perspectives on safety, comfort, and the people who build our world.",
);

export default function BlogLayout({ children }: { children: ReactNode }) {
  return children;
}
