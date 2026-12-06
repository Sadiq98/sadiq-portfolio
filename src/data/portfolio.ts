import siteJson from "./site.json";
import portfolioJson from "./portfolio.json";

export const site = {
  ...siteJson,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? siteJson.url,
};

export const roles = portfolioJson.roles;
export const stats = portfolioJson.stats;
export const stages = portfolioJson.stages;
export const skills = portfolioJson.skills;
export const marquee = portfolioJson.marquee;
export const education = portfolioJson.education;
export const certifications = portfolioJson.certifications;
export const experience = portfolioJson.experience;

export type Project = {
  title: string;
  cat: "fintech" | "fullstack" | "ux";
  kind: string;
  desc: string;
  points: string[];
  tags: string[];
  href?: string;
  hrefLabel?: string;
};

export const projects: Project[] = portfolioJson.projects as Project[];
