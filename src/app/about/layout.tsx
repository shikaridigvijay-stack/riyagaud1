import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Riya Gaud",
  description:
    "Learn about Riya Gaud's graphic design profile, experience, tools, and creative focus across brand visuals, social media creatives, and marketing collateral.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Riya Gaud",
    description:
      "Graphic design profile, experience, tools, and creative focus by Riya Gaud.",
    url: absoluteUrl("/about"),
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
