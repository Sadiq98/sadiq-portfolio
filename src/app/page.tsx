import {
  Header,
  Reveal,
  ProjectGrid,
  ContactForm,
  Shell,
  ResumeDrawer,
  Icon,
  HeroOrbit,
  SkillsBoard,
  CertsAndEducation,
  ContactIntro,
} from "@/components/client";
import {
  site,
  stats,
  skills,
  projects,
  experience,
  education,
  certifications,
} from "@/data/portfolio";
import ui from "@/data/ui.json";

const links = ui.links;

export default function Home() {
  return (
    <Shell>
      <Header links={links} />
      <main id="top">
        <section className="hero" id="about">
          <div className="orb o1" />
          <div className="orb o2" />
          <div className="wrap hgrid">
            <div className="hero-copy">
              <span className="badge">
                <i className="dot" /> {site.location} · {ui.labels.availability}
              </span>
              <h1>{site.name}</h1>
              <p className="role">{ui.labels.heroRole}</p>
              <div className="lead">
                {Array.isArray(site.summary)
                  ? site.summary.map((line) => <p key={line}>{line}</p>)
                  : <p>{site.summary}</p>}
              </div>
              <div className="cta">
                <a className="btn p" href="#projects">
                  {ui.labels.viewFeatured} <Icon name="arrow" size={16} />
                </a>
                <ResumeDrawer className="btn">{ui.labels.resumePreview}</ResumeDrawer>
                <a
                  className="btn"
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="linkedin" />
                  {ui.navigation.linkedin}
                </a>
                <a
                  className="btn"
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="github" />
                  {ui.navigation.github}
                </a>
              </div>
            </div>

            <HeroOrbit
              avatar={site.avatar1}
              stat={stats[0]?.value}
              label={ui.navigation.profileAriaLabel}
              tags={ui.labels.heroTags}
            />
          </div>
        </section>

        <section id="expertise">
          <div className="wrap">
            <Reveal>
              <div className="section-heading">
                <div>
                  <span className="eyebrow">{ui.labels.expertiseEyebrow}</span>
                  <h2>{ui.labels.expertiseTitle}</h2>
                </div>
                <p className="sub">{ui.labels.expertiseSub}</p>
              </div>
            </Reveal>
         <SkillsBoard skills={skills} />
          </div>
        </section>


        <section id="experience">
          <div className="wrap">
            <Reveal>
              <div className="section-heading">
                <div>
                  <span className="eyebrow">{ui.labels.experienceEyebrow}</span>
                  <h2>{ui.labels.experienceTitle}</h2>
                </div>
              </div>
            </Reveal>
            <ol className="tl timeline">
              {experience.map((item) => (
                <li key={item.co}>
                  <Reveal>
                    <div className="job-card">
                      <div className="jh">
                        <div>
                          <h3>
                            {item.role}
                            {item.current && (
                              <span className="chip live">{ui.labels.current}</span>
                            )}
                          </h3>
                          <p className="co">
                            {item.co} · {item.where}
                          </p>
                        </div>
                        <time className="when">{item.when}</time>
                      </div>
                      <ul>
                        {item.bullets.map((bullet) => (
                          <li key={bullet.lead}>
                            <strong>{bullet.lead}:</strong> {bullet.text}
                          </li>
                        ))}
                      </ul>
                      <div className="chips">
                        {item.stack.map((tag) => (
                          <span className="chip" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        
        <section id="projects">
          <div className="wrap">
            <Reveal>
              <div className="section-heading">
                <div>
                  <span className="eyebrow">{ui.labels.projectsEyebrow}</span>
                  <h2>{ui.labels.projectsTitle}</h2>
                </div>
              </div>
            </Reveal>
            <ProjectGrid projects={projects} />
          </div>
        </section>
        <section id="certifications" aria-labelledby="education-heading">
          <div className="wrap">
            <Reveal>
              <div className="section-heading">
                <div>
                  <span className="eyebrow">{ui.labels.educationEyebrow}</span>
                  <h2 id="education-heading">{ui.labels.educationTitle}</h2>
                </div>
              </div>
            </Reveal>
            <CertsAndEducation
              certs={certifications}
              education={education}
              educationLabel={ui.labels.educationColumn}
              certificationsLabel={ui.labels.certificationsColumn}
              credentialLabel={ui.labels.viewCredential}
              credentialAriaLabel={ui.labels.viewCredentialAria}
            />
          </div>
        </section>

        <section id="contact" className="contact-section">
          <div className="wrap">
            <div className="contact2">
              <Reveal>
                <ContactIntro
                  site={site}
                  eyebrow={ui.labels.contactEyebrow}
                  title={ui.labels.contactTitle}
                  text={ui.labels.contactDescription}
                />
              </Reveal>
              <Reveal>
                <ContactForm email={site.email} />
              </Reveal>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap fw">
          <span>
            {ui.labels.copyrightSymbol} {new Date().getFullYear()} {site.name} · {ui.labels.footerRole} ·{" "}
            {ui.labels.footerLocation}
          </span>
          <span className="footer-social">
            <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" />
              {ui.navigation.linkedin}
            </a>
            <a href={site.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" />
              {ui.navigation.github}
            </a>
          </span>
        </div>
      </footer>
    </Shell>
  );
}