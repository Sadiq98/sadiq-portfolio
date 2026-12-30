import { site } from "./site";
import portfolioJson from "./portfolio.json";

export { site };

export type Certification = {
  t: string;
  d: string;
  kind?: string;
  href?: string;
  image?: string;
};

export type Education = {
  t: string;
  d: string;
  when: string;
  meta?: string;
};

export type SkillCategory = {
  icon?: "code" | "layers" | "server" | "shield" | "users";
  title: string;
  badge?: string;
  layout?: "strip";
  items: string[];
};

export type SiteProfile = typeof site;

export const stats = portfolioJson.stats;
export const skills = portfolioJson.skills as SkillCategory[];
export const resumeSkills = skills;
export const education: Education[] = portfolioJson.education;
export const certifications: Certification[] = portfolioJson.certifications;

export type HighlightBullet = {
  lead: string;
  text: string;
};

export interface Experience {
  role: string;
  co: string;
  url?: string; // company website
  where: string;
  when: string;
  current?: boolean;
  bullets: { lead: string; text: string }[];
  stack: string[];
}

export const experience: Experience[] = portfolioJson.experience;

export type Project = {
  title: string;
  cat: "all" | "frontend" | "ux" | "fullstack" | "desktop" | "automation";
  kind: string;
  desc: string;
  points: HighlightBullet[];
  tags: string[];
  status?: "Live" | "In progress" | "Planned" ;
  href?: string;
  hrefLabel?: string;
  repo?: string;
  repoLabel?: string;
  image?: string;
};

export const projects: Project[] = portfolioJson.projects as Project[];
