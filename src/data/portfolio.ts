import siteJson from "./site.json";
import portfolioJson from "./portfolio.json";

export type Certification = {
  t: string;
  d: string;
  kind: string;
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
  icon?: string;
  title: string;
  blurb?: string;
  items: string[];
};

export const site = {
  ...siteJson,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? siteJson.url,
};
export type SiteProfile = typeof site;

export const stats = portfolioJson.stats;
export const skills: SkillCategory[] = portfolioJson.skills;
export const resumeSkills = skills.filter(
  (skill) => skill.icon !== "UP" && !skill.title.toLowerCase().includes("upskilling")
);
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

export type AboutHighlight = {
  kicker: string;
  title: string;
  text: string;
  icon: "chart" | "design" | "code" | "external";
};

export const aboutHighlights: AboutHighlight[] =
  portfolioJson.aboutHighlights as AboutHighlight[];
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
