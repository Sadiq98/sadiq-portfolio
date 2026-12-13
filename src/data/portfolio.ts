import siteJson from "./site.json";
import portfolioJson from "./portfolio.json";

export const site = {
  ...siteJson,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? siteJson.url,
};

export const stats = portfolioJson.stats;
export const skills = portfolioJson.skills;
export const education = portfolioJson.education;
export const certifications = portfolioJson.certifications;
export const experience = portfolioJson.experience;

export type Project = {
  title: string;
  cat: "fintech" | "frontend" | "fullstack" | "ux" | "ai";
  kind: string;
  desc: string;
  points: string[];
  tags: string[];
  status?: "Production" | "In progress" | "Case study";
  href?: string;
  hrefLabel?: string;
  image?: string;
};

export const projects: Project[] = portfolioJson.projects as Project[];
