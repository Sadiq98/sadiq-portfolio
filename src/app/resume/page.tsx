import type { Metadata } from "next";
import Link from "next/link";
import { CopyEmailButton, PrintButton } from "@/components/client";
import { ResumeIdentity, ResumeSections } from "@/components/resume-sections";
import {
  site,
  resumeSkills,
  experience,
  education,
  certifications,
} from "@/data/portfolio";
import ui from "@/data/ui.json";
import seo from "@/data/seo.json";

export const metadata: Metadata = {
  title: seo.resumeTitle,
  description: `${seo.resumeDescriptionPrefix} ${site.name}, ${site.title}.`,
  alternates: { canonical: "/resume" },
};

export default function Resume() {
  return (
    <main className="resume">
      <div className="bar noprint">
        <Link href="/">{ui.resume.back}</Link>
        <div className="resume-actions">
          <a
            className="btn p noprint"
            href="/resume.pdf"
            download={ui.controls.resumeDownloadFilename.replace(
              "{name}",
              site.name.replace(/\s+/g, "-"),
            )}
          >
            {ui.controls.downloadPdf}
          </a>
          <PrintButton />
        </div>
      </div>

      <ResumeIdentity site={site} />
      <div className="resume-contact-actions noprint">
        <CopyEmailButton email={site.email} />
      </div>
      <ResumeSections
        summary={Array.isArray(site.summary) ? site.summary.join(" ") : site.summary}
        skills={resumeSkills}
        experience={experience}
        education={education}
        certifications={certifications}
      />
    </main>
  );
}
