export const siteConfig = {
  name: "Riya Gaud Design",
  title: "Riya Gaud / Graphic Design Portfolio",
  description:
    "A polished portfolio of social media creatives, brand visuals, marketing graphics, print collateral, and digital design by Riya Gaud.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://riya-gaud-design.vercel.app").replace(/\/$/, ""),
};

export function absoluteUrl(path = "/") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return `${siteConfig.url}${normalizedPath}`;
}
