const fs = require("node:fs");
const path = require("node:path");
require("@next/env").loadEnvConfig(process.cwd());
const managedReadme = path.join(__dirname, "..", "README.md");
const managedResume = path.join(__dirname, "..", "public", "resume.pdf");

if (
  fs.existsSync(managedReadme) &&
  fs.readFileSync(managedReadme, "utf8").includes("<!-- career-sync:profile:start -->")
) {
  if (!fs.existsSync(managedResume)) {
    throw new Error("Career Sync profile is present, but public/resume.pdf is missing");
  }
  console.log("Using the Career Sync-managed resume PDF.");
  process.exit(0);
}

const portfolio = require("../src/data/portfolio.json");
const ui = require("../src/data/ui.json");

function requiredPublicEnv(name) {
  const value = process.env[name]?.trim();
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

const site = {
  name: requiredPublicEnv("NEXT_PUBLIC_SITE_NAME"),
  title: ui.labels.heroRole,
  location: requiredPublicEnv("NEXT_PUBLIC_SITE_LOCATION"),
  email: requiredPublicEnv("NEXT_PUBLIC_EMAIL"),
  phoneCountryCode: requiredPublicEnv("NEXT_PUBLIC_PHONE_COUNTRY_CODE"),
  whatsappPhone: requiredPublicEnv("NEXT_PUBLIC_WHATSAPP_PHONE"),
  callPhone: requiredPublicEnv("NEXT_PUBLIC_CALL_PHONE"),
  linkedin: requiredPublicEnv("NEXT_PUBLIC_LINKEDIN_URL"),
  github: requiredPublicEnv("NEXT_PUBLIC_GITHUB_URL"),
  summary: ui.labels.heroSummary,
};

const lines = [];

function add(type, text, gapBefore = 0) {
  const value = String(text)
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/·/g, " | ")
    .replace(/[^\x20-\x7e]/g, "");
  const size = type === "name" ? 18 : type === "subtitle" ? 11 : type === "heading" ? 12 : type === "subheading" ? 10 : 9;
  const maxLength = type === "name" ? 48 : 94;
  const words = value.split(/\s+/);
  let current = "";

  for (const word of words) {
    const next = current ? `${current} ${word}` : word;
    if (next.length > maxLength && current) {
      lines.push({ type, text: current, size, gapBefore: current === words[0] ? gapBefore : 0 });
      current = word;
    } else {
      current = next;
    }
  }
  if (current) lines.push({ type, text: current, size, gapBefore: lines.length === 0 || lines[lines.length - 1].type !== type ? gapBefore : 0 });
}

function section(title) {
  add("heading", title, 8);
}

add("name", site.name);
add("subtitle", site.title);
add("body", `${site.location} | ${site.email} | ${ui.resume.whatsapp}: ${site.phoneCountryCode} ${site.whatsappPhone} | ${ui.resume.call}: ${site.phoneCountryCode} ${site.callPhone}`);
add("body", `${site.linkedin} | ${site.github}`);
section(ui.resume.summary.toUpperCase());
add("body", Array.isArray(site.summary) ? site.summary.join(" ") : site.summary);
section(ui.resume.skills.toUpperCase());
const resumeSkills = portfolio.skills.filter(
  (skill) => skill.icon !== "UP" && !skill.title.toLowerCase().includes("upskilling")
);
for (const skill of resumeSkills) add("body", `${skill.title}: ${skill.items.join(", ")}`);
section(ui.resume.experience.toUpperCase());
for (const experience of portfolio.experience) {
  add("subheading", `${experience.role} | ${experience.co} | ${experience.when}`, 3);
  add("body", experience.where);
  for (const bullet of experience.bullets) add("body", `- ${bullet.lead}: ${bullet.text}`);
}
section(ui.resume.projects.toUpperCase());
for (const project of portfolio.projects) {
  add("subheading", `${project.title} | ${project.kind}`, 3);
  add("body", project.desc);
  for (const point of project.points) add("body", `- ${point.lead}: ${point.text}`);
  add("body", `${ui.resume.technologies}: ${project.tags.join(", ")}`);
}
section(ui.resume.education.toUpperCase());
for (const education of portfolio.education) {
  add("subheading", `${education.t} | ${education.when}`, 3);
  add("body", education.d);
  if (education.meta) add("body", education.meta);
}
section(ui.resume.certifications.toUpperCase());
for (const certification of portfolio.certifications) {
  add("subheading", `${certification.t} | ${certification.d}`, 3);
  add("body", certification.href);
}

const pages = [[]];
let y = 748;
for (const line of lines) {
  y -= line.gapBefore;
  const lineHeight = line.size + 4;
  if (y - lineHeight < 48) {
    pages.push([]);
    y = 748;
  }
  pages[pages.length - 1].push({ ...line, y });
  y -= lineHeight;
}

function escapePdfText(value) {
  return value.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
}

const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  `<< /Type /Pages /Kids [${pages.map((_, index) => `${5 + index * 2} 0 R`).join(" ")}] /Count ${pages.length} >>`,
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
];

for (let index = 0; index < pages.length; index += 1) {
  const pageNumber = 5 + index * 2;
  const contentNumber = pageNumber + 1;
  const commands = pages[index].map((line) => {
    const font = line.type === "body" ? "F1" : "F2";
    return `BT /${font} ${line.size} Tf 50 ${line.y} Td (${escapePdfText(line.text)}) Tj ET`;
  }).join("\n");
  objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNumber} 0 R >>`);
  objects.push(`<< /Length ${Buffer.byteLength(commands, "ascii")} >>\nstream\n${commands}\nendstream`);
}

let pdf = "%PDF-1.4\n";
const offsets = [0];
for (let index = 0; index < objects.length; index += 1) {
  offsets.push(Buffer.byteLength(pdf, "ascii"));
  pdf += `${index + 1} 0 obj\n${objects[index]}\nendobj\n`;
}
const xrefOffset = Buffer.byteLength(pdf, "ascii");
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

const output = path.join(__dirname, "..", "public", "resume.pdf");
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, pdf, "ascii");
console.log(`Generated ${output}`);
