import type { Metadata } from "next";
import Link from "next/link";
import { PrintButton } from "@/components/client";
import { site, skills, projects, experience, education, certifications } from "@/data/portfolio";
import ui from "@/data/ui.json";
import seo from "@/data/seo.json";

export const metadata: Metadata = { title: seo.resumeTitle, description: `${seo.resumeDescriptionPrefix} ${site.name}, ${site.title}.`, alternates: { canonical: "/resume" } };

export default function Resume() {
  return (
    <main className="resume">
      <div className="bar noprint"><Link href="/">{ui.resume.back}</Link><PrintButton /></div>
      <h1>{site.name}</h1>
      <p className="rt">{site.title} · {ui.resumeStack}</p>
      <p>{site.location} · <a href={`mailto:${site.email}`}>{site.email}</a></p>
      <p><a href={site.linkedin} target="_blank" rel="noopener noreferrer">{site.linkedin.replace("https://", "")}</a> · <a href={site.github} target="_blank" rel="noopener noreferrer">{site.github.replace("https://", "")}</a></p>
      <h2>{ui.resume.summary}</h2>
      <p>{Array.isArray(site.summary) ? site.summary.join(" ") : site.summary}</p>
      <h2>{ui.resume.skills}</h2>
      {skills.map((s) => <p key={s.title}><strong>{s.title}:</strong> {s.items.join(", ")}</p>)}
      <h2>{ui.resume.experience}</h2>
      {experience.map((e) => (
        <div key={e.co} className="item"><div className="jh"><h3>{e.role}, {e.co} ({e.where})</h3><span>{e.when}</span></div>
          <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul></div>
      ))}
      <h2>{ui.resume.projects}</h2>
      {projects.map((p) => <p key={p.title}><strong>{p.title} ({p.status ?? p.kind}):</strong> {p.desc} ({p.tags.join(", ")})</p>)}
      <h2>{ui.resume.education}</h2>
      {education.map((e) => <p key={e.t}><strong>{e.t}</strong>, {e.d} · {e.when}{e.meta ? ` · ${e.meta}` : ""}</p>)}
      <h2>{ui.resume.certifications}</h2>
      {certifications.map((c) => <p key={c.t}><strong>{c.t}</strong>, {c.d}</p>)}
    </main>
  );
}
