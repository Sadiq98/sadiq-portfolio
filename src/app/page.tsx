import { Header, Reveal, Counter, ProjectGrid, ContactForm, Shell, ResumeDrawer, Icon } from "@/components/client";
import { site, stats, skills, projects, experience, education, certifications } from "@/data/portfolio";
import ui from "@/data/ui.json";

const links = ui.links;

export default function Home() {
  return (
    <Shell>
      <Header links={links} />
      <main id="top">
        <section className="hero">
          <div className="orb o1" />
          <div className="orb o2" />
          <div className="wrap hgrid">
            <div className="hero-copy">
              <span className="badge"><i className="dot" /> {site.location} · {ui.labels.availability}</span>
              <h1>{site.name}</h1>
              <p className="role">{ui.labels.heroRole}</p>
              <div className="lead">
                {Array.isArray(site.summary)
                  ? site.summary.map((line) => <p key={line}>{line}</p>)
                  : <p>{site.summary}</p>}
              </div>
              <div className="cta">
                <a className="btn p" href="#projects">{ui.labels.viewFeatured} <Icon name="arrow" size={16} /></a>
                <ResumeDrawer className="btn">{ui.labels.resumePreview}</ResumeDrawer>
                <a className="btn" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />{ui.navigation.linkedin}</a>
                <a className="btn" href={site.github} target="_blank" rel="noopener noreferrer"><Icon name="github" />{ui.navigation.github}</a>
              </div>
            </div>

            <aside className="profile-card" aria-label={ui.navigation.profileAriaLabel}>
              <div className="profile-bar">
                <div className="window-dots"><i /><i /><i /></div>
                <span>{ui.labels.profileFile}</span>
                <small>{ui.labels.productionReady}</small>
              </div>
              <div className="stats">
                {stats.map((stat) => (
                  <div className="stat" key={stat.l}>
                    <b><Counter to={stat.v} suffix={stat.s} /></b>
                    <span>{stat.l}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section id="expertise">
          <div className="wrap">
            <Reveal>
              <div className="section-heading">
                <div><span className="eyebrow">{ui.labels.expertiseEyebrow}</span><h2>{ui.labels.expertiseTitle}</h2></div>
                <p className="sub">{ui.labels.expertiseSub}</p>
              </div>
            </Reveal>
            <div className="grid3">
              {skills.map((skill, i) => (
                <Reveal key={skill.title} delay={i * 0.04}>
                  <div className="skill-card">
                    <div className="skill-head">
                      <span className="ico" aria-hidden="true">{skill.icon}</span>
                      <span className={`status status-${skill.status.toLowerCase()}`}>{skill.status}</span>
                    </div>
                    <h3>{skill.title}</h3>
                    <p className="d">{skill.blurb}</p>
                    <div className="skill-rule"><i /></div>
                    <ul className="chips">{skill.items.map((item) => <li className="chip" key={item}>{item}</li>)}</ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="projects">
          <div className="wrap">
            <Reveal>
              <div className="section-heading">
                <div><span className="eyebrow">{ui.labels.projectsEyebrow}</span><h2>{ui.labels.projectsTitle}</h2></div>
              </div>
            </Reveal>
            <ProjectGrid projects={projects} />
          </div>
        </section>

        <section id="experience">
          <div className="wrap">
            <Reveal>
              <div className="section-heading"><div><span className="eyebrow">{ui.labels.experienceEyebrow}</span><h2>{ui.labels.experienceTitle}</h2></div></div>
            </Reveal>
            <ol className="tl timeline">
              {experience.map((item) => (
                <li key={item.co}>
                  <Reveal>
                    <div className="job-card">
                      <div className="jh">
                        <div>
                          <h3>{item.role}{item.current && <span className="chip live">{ui.labels.current}</span>}</h3>
                          <p className="co">{item.co} · {item.where}</p>
                        </div>
                        <time className="when">{item.when}</time>
                      </div>
                      <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                      <div className="chips">{item.stack.map((tag) => <span className="chip" key={tag}>{tag}</span>)}</div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="education">
          <div className="wrap">
            <Reveal>
              <div className="section-heading"><div><span className="eyebrow">{ui.labels.educationEyebrow}</span><h2>{ui.labels.educationTitle}</h2></div></div>
            </Reveal>
            <div className="education-grid">
              <div>
                <h3 className="subhead">{ui.labels.educationColumn}</h3>
                <div className="education-stack">
                  {education.map((item) => (
                    <Reveal key={item.t}>
                      <article className="credential-card credential-static">
                        <div className="credential-top">
                          <span className="credential-icon" aria-hidden="true">
                            <Icon name="graduation" size={20} />
                          </span>
                          <div><h3>{item.t}</h3><span className="credential-institute">{item.d}</span></div>
                          <time>{item.when}</time>
                        </div>
                        {item.meta && <p className="credential-meta">{item.meta}</p>}
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="subhead">{ui.labels.certificationsColumn}</h3>
                <div className="cert-grid">
                  {certifications.map((item) => (
                    <Reveal key={item.t}>
                      <article className="credential-card certification-card certification-static">
                        <span className="credential-kind"><Icon name="certificate" size={14} />{item.kind}</span>
                        <span className="cert-icon" aria-hidden="true">
                          <Icon
                            name={
                              item.kind === "UX"
                                ? "design"
                                : item.t.toLowerCase().includes("python")
                                  ? "chart"
                                  : "code"
                            }
                            size={19}
                          />
                        </span>
                        <h3>{item.t}</h3>
                        <span className="d">{item.d}</span>
                      </article>
                    </Reveal>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="wrap">
            <Reveal>
              <div className="cta-box">
                <div>
                  <span className="eyebrow">{ui.labels.contactEyebrow}</span>
                  <h2>{ui.labels.contactTitle}</h2>
                  <p>{ui.labels.contactDescription}</p>
                  <div className="cta contact-links">
                    <a className="btn p" href={site.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />{ui.labels.messageLinkedIn}</a>
                    <a className="btn" href={`mailto:${site.email}`}><Icon name="email" />{site.email}</a>
                  </div>
                </div>
                <ContactForm email={site.email} />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap fw">
          <span>© {new Date().getFullYear()} {site.name} · {ui.labels.footerRole} · {ui.labels.footerLocation}</span>
          <span className="footer-social">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />{ui.navigation.linkedin}</a>
            <a href={site.github} target="_blank" rel="noopener noreferrer"><Icon name="github" />{ui.navigation.github}</a>
          </span>
        </div>
      </footer>
    </Shell>
  );
}
