import type { Metadata } from "next";
import type { ReactNode } from "react";
import { absoluteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Riya Gaud",
  description:
    "Start a graphic design brief with Riya Gaud for social media creatives, branding, print, marketing collateral, and digital visuals.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Riya Gaud",
    description:
      "Start a graphic design brief for social media creatives, branding, print, marketing collateral, and digital visuals.",
    url: absoluteUrl("/contact"),
    siteName: siteConfig.name,
    type: "website",
  },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
