import { Header, Reveal, Counter, RoleRotator, Pipeline, Spot, ProjectGrid, ContactForm, Shell } from "@/components/client";
import Link from "next/link";
import { site, roles, stats, stages, skills, projects, experience, education, certifications, marquee } from "@/data/portfolio";
import ui from "@/data/ui.json";

const links = ui.links;
const code = ui.code as [string, string][];

export default function Home() {
  return (
    <Shell>
      <Header links={links} />
      <main id="top">
        <section className="hero">
          <div className="orb o1" /><div className="orb o2" />
          <div className="wrap hgrid">
            <div>
              <span className="badge"><i className="dot" />{ui.labels.badge} · {site.location}</span>
              <h1>{site.name}</h1>
              <p className="role">{site.title} · {ui.labels.yearsSuffix}</p>
              <p className="rotline">{ui.labels.rolePrefix} <RoleRotator words={roles} /></p>
              <p className="lead">{site.summary}</p>
              <div className="domain-tags" aria-label="FinTech workflow experience">{ui.labels.domainTags.map((tag) => <span key={tag}>{tag}</span>)}</div>
              <div className="cta">
                <a className="btn p" href="#projects">{ui.navigation.viewProjects} ↓</a>
                <Link className="btn" href="/resume">{ui.navigation.atsResume}</Link>
                <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer">{ui.navigation.linkedin} ↗</a>
                <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer">{ui.navigation.github} ↗</a>
              </div>
            </div>
            <aside className="term" aria-label={ui.labels.developerSnapshot}>
              <div className="tbar"><i style={{ background: "#f43f5e" }} /><i style={{ background: "#fbbf24" }} /><i style={{ background: "#10b981" }} /><span>{ui.labels.developerFile}</span></div>
              <pre><code><span className="ln"><i className="kw">{ui.labels.codeKeyword}</i> developer = {"{"}</span>
                {code.map(([k, v]) => <span className="ln" key={k}>{"  "}<i className="key">{k}</i>: <b>{v}</b>,</span>)}
                <span className="ln">{"}"}</span></code></pre>
            </aside>
          </div>
          <div className="wrap stats">
            {stats.map((s) => <div className="stat" key={s.l}><b><Counter to={s.v} suffix={s.s} /></b><span>{s.l}</span></div>)}
          </div>
        </section>

        <div className="marquee" aria-hidden="true"><div className="track">{[...marquee, ...marquee].map((m, i) => <span key={i}>{m}</span>)}</div></div>

        <section id="pipeline"><div className="wrap">
          <Reveal><span className="eyebrow">{ui.labels.pipelineEyebrow}</span><h2>{ui.labels.pipelineTitle}</h2>
            <p className="sub">{ui.labels.pipelineDescription}</p></Reveal>
          <Reveal delay={0.1}><Pipeline stages={stages} /></Reveal>
        </div></section>

        <section id="skills"><div className="wrap">
          <Reveal><span className="eyebrow">{ui.labels.skillsEyebrow}</span><h2>{ui.labels.skillsTitle}</h2></Reveal>
          <div className="grid3">
            {skills.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05}>
                <Spot><div className="skill-head"><span className="ico" aria-hidden="true">{s.icon}</span><span className={`status status-${s.status.toLowerCase()}`}>{s.status}</span></div><h3>{s.title}</h3><p className="d">{s.blurb}</p>
                  <div className="skill-rule" aria-hidden="true"><i /></div>
                  <ul className="chips">{s.items.map((x) => <li className="chip" key={x}>{x}</li>)}</ul></Spot>
              </Reveal>
            ))}
          </div>
        </div></section>

        <section id="projects"><div className="wrap">
          <Reveal><span className="eyebrow">{ui.labels.projectsEyebrow}</span><h2>{ui.labels.projectsTitle}</h2></Reveal>
          <ProjectGrid projects={projects} />
        </div></section>

        <section id="experience"><div className="wrap">
          <Reveal><span className="eyebrow">{ui.labels.experienceEyebrow}</span><h2>{ui.labels.experienceTitle}</h2></Reveal>
          <ol className="tl timeline">
            {experience.map((e) => (
              <li key={e.co}><Reveal><Spot className="job">
                <div className="jh"><div><h3>{e.role}{e.current && <span className="chip live">{ui.labels.current}</span>}</h3><p className="co">{e.co} · {e.where}</p></div><time className="when">{e.when}</time></div>
                <ul>{e.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
                <div className="chips">{e.stack.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              </Spot></Reveal></li>
            ))}
          </ol>
        </div></section>

        <section id="education"><div className="wrap">
          <Reveal><span className="eyebrow">{ui.labels.educationEyebrow}</span><h2>{ui.labels.educationTitle}</h2></Reveal>
          <div className="education-grid">
            <div>
              <h3 className="subhead">{ui.labels.educationColumn}</h3>
              <div className="education-stack">{education.map((e) => <Reveal key={e.t}><Spot className="credential-card"><div className="credential-top"><h3>{e.t}</h3><time>{e.when}</time></div><p className="d">{e.d}</p>{e.meta && <p className="credential-meta">{e.meta}</p>}</Spot></Reveal>)}</div>
            </div>
            <div>
              <h3 className="subhead certification-subhead">{ui.labels.certificationsColumn}</h3>
              <div className="cert-grid">{certifications.map((c) => <Reveal key={c.t}><Spot className="credential-card certification-card"><span className="credential-kind">{c.kind}</span><h3>{c.t}</h3><p className="d">{c.d}</p></Spot></Reveal>)}</div>
            </div>
          </div>
        </div></section>

        <section id="contact" style={{ borderBottom: 0 }}><div className="wrap">
          <Reveal><div className="cta-box">
            <div><span className="eyebrow">{ui.labels.contactEyebrow}</span><h2>{ui.labels.contactTitle}</h2>
              <p>{ui.labels.contactDescription}</p>
              <div className="cta"><a className="btn p" href={site.linkedin} target="_blank" rel="noopener noreferrer">{ui.labels.messageLinkedIn}</a><Link className="btn" href="/resume">{ui.navigation.viewResume}</Link></div></div>
            <ContactForm email={site.email} />
          </div></Reveal>
        </div></section>
      </main>
      <footer><div className="wrap fw"><span>© {new Date().getFullYear()} {site.name} · {site.title}, {site.location}</span>
        <span><a href={site.linkedin}>{ui.navigation.linkedin}</a> · <a href={site.github}>{ui.navigation.github}</a> · <a href={site.live}>{ui.navigation.live}</a></span></div></footer>
    </Shell>
  );
}
