import { PROJECTS_DATABASE } from "./PortfolioData";

export interface Project {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  category: string;
  bgColor: string;
  accent: string;
  image: string;
  client: string;
  year: string;
  description: string;
  impact: string;
  scope: string[];
  palette: string[];
  challenge: string;
  solution: string;
  outcomes: string[];
  gallery?: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  catalogueDetails?: Array<{
    label: string;
    value: string;
  }>;
}

export const projects: Project[] = PROJECTS_DATABASE;
