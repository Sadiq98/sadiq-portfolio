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

export type Experience = {
  role: string;
  co: string;
  where: string;
  when: string;
  current: boolean;
  bullets: HighlightBullet[];
  stack: string[];
};

export const experience: Experience[] = portfolioJson.experience;

export type Project = {
  title: string;
  cat: "frontend" | "ux" | "fullstack" | "academic";
  kind: string;
  desc: string;
  points: HighlightBullet[];
  tags: string[];
  status?: "Production" | "In progress" | "Case Study" | "Planned" | "Academic";
  href?: string;
  hrefLabel?: string;
  repo?: string;
  repoLabel?: string;
  image?: string;
};

export const projects: Project[] = portfolioJson.projects as Project[];
