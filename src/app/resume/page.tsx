import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/client";
import { site, skills, projects, experience, education, certifications } from "@/data/portfolio";
import ui from "@/data/ui.json";
import seo from "@/data/seo.json";

export const metadata: Metadata = { title: seo.resumeTitle, description: `${seo.resumeDescriptionPrefix} ${site.name}, ${site.title}.`, alternates: { canonical: "/resume" } };

export default function Resume() {
  return (
    <div className="resume">
      <div className="bar noprint"><Link href="/">{ui.resume.back}</Link><PrintButton /></div>
      <h1>{site.name}</h1>
      <p className="rt">{site.title} · {ui.resumeStack}</p>
      <p>{site.location} · {site.email} · {site.linkedin.replace("https://", "")} · {site.github.replace("https://", "")}</p>
      <h2>{ui.resume.summary}</h2><p>{site.summary}</p>
      <h2>{ui.resume.skills}</h2>
      {skills.map((s) => <p key={s.title}><strong>{s.title}:</strong> {s.items.join(", ")}</p>)}
      <h2>{ui.resume.experience}</h2>
      {experience.map((e) => (
        <div key={e.co} className="item"><div className="jh"><h3>{e.role}, {e.co} ({e.where})</h3><span>{e.when}</span></div>
          <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul></div>
      ))}
      <h2>{ui.resume.projects}</h2>
      {projects.map((p) => <p key={p.title}><strong>{p.title}:</strong> {p.desc} ({p.tags.join(", ")})</p>)}
      <h2>{ui.resume.education}</h2>
      {education.map((e) => <p key={e.t}><strong>{e.t}</strong>, {e.d}</p>)}
      {certifications.map((c) => <p key={c.t}><strong>{c.t}</strong>, {c.d}</p>)}
    </div>
  );
}
