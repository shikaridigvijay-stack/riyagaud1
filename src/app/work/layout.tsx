import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore Riya Gaud's selected graphic design case studies across catalogue design, brand packaging, social media design, and print collateral.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Selected Work",
    description:
      "Graphic design case studies across catalogue design, brand packaging, social media design, and print collateral.",
    url: absoluteUrl("/work"),
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function WorkLayout({ children }: { children: ReactNode }) {
  return children;
}
