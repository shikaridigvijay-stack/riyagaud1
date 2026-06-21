import type { Metadata } from "next";
import type { ReactNode } from "react";
import { projects } from "@/data/projects";
import { absoluteUrl, siteConfig } from "@/lib/site";

type ProjectLayoutProps = {
  children: ReactNode;
  params: { id: string };
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

export function generateMetadata({ params }: ProjectLayoutProps): Metadata {
  const project = projects.find((item) => item.id === params.id);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const projectUrl = absoluteUrl(`/work/${project.id}`);

  return {
    title: project.title,
    description: project.subtitle,
    alternates: {
      canonical: `/work/${project.id}`,
    },
    openGraph: {
      title: `${project.title} / ${siteConfig.name}`,
      description: project.subtitle,
      url: projectUrl,
      siteName: siteConfig.name,
      type: "article",
      images: [
        {
          url: project.image,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.subtitle,
      images: [project.image],
    },
  };
}

export default function ProjectLayout({ children }: ProjectLayoutProps) {
  return children;
}
