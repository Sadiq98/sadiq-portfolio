import type {
  Certification,
  Education,
  Experience,
  SiteProfile,
  SkillCategory,
} from "@/data/portfolio";
import ui from "@/data/ui.json";
import { asset } from "@/lib/assets";

export function ResumeIdentity({ site }: { site: SiteProfile }) {
  return (
    <>
      <h1>{site.name}</h1>
      <p className="rt">{site.title}</p>
      <p>
        {site.location} · {site.email} · {ui.resume.whatsapp}:{" "}
        {site.phoneCountryCode} {site.whatsappPhone} :{" "}
      </p>
      <p>
        <a
          href={asset(site.linkedin)}
          target="_blank"
          rel="noopener noreferrer"
        >
          {site.linkedin.replace("https://", "")}
        </a>
        {" · "}
        <a href={asset(site.github)} target="_blank" rel="noopener noreferrer">
          {site.github.replace("https://", "")}
        </a>
      </p>
    </>
  );
}

type ResumeSectionsProps = {
  summary: string;
  skills: SkillCategory[];
  experience: Experience[];
  education: Education[];
  certifications: Certification[];
};

export function ResumeSections({
  summary,
  skills,
  experience,
  education,
  certifications,
}: ResumeSectionsProps) {
  return (
    <>
      <h2>{ui.resume.summary}</h2>
      <p>{summary}</p>

      <h2>{ui.resume.skills}</h2>
      {skills.map((skill) => (
        <p key={skill.title}>
          <strong>{skill.title}:</strong> {skill.items.join(", ")}
        </p>
      ))}

      <h2>{ui.resume.experience}</h2>
      {experience.map((item) => (
        <div className="item" key={item.co}>
          <div className="jh">
            <h3>
              {item.role}, {item.co} ({item.where})
            </h3>
            <span>{item.when}</span>
          </div>
          <ul>
            {item.bullets.map((bullet) => (
              <li key={bullet.lead}>
                <strong>{bullet.lead}:</strong> {bullet.text}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <h2>{ui.resume.education}</h2>
      {education.map((item) => (
        <p key={item.t}>
          <strong>{item.t}</strong>, {item.d} · {item.when}
          {item.meta ? ` · ${item.meta}` : ""}
        </p>
      ))}

      <h2>{ui.resume.certifications}</h2>
      {certifications.map((item) => (
        <p key={item.t}>
          <strong>{item.t}</strong>, {item.d}
        </p>
      ))}
    </>
  );
}
