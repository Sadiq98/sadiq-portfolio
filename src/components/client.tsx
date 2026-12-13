"use client";
import {
  AnimatePresence,
  MotionConfig,
  animate,
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type FormEvent,
} from "react";
import Image from "next/image";
import type { Project } from "@/data/portfolio";
import {
  site,
  skills,
  projects,
  experience,
  education,
  certifications,
} from "@/data/portfolio";
import ui from "@/data/ui.json";
import siteJson from "@/data/site.json";

type IconName =
  | "arrow"
  | "certificate"
  | "chart"
  | "code"
  | "design"
  | "email"
  | "external"
  | "github"
  | "graduation"
  | "linkedin"
  | "send"
  | "whatsapp";

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    strokeWidth: 1.8,
  };
  let shape: ReactNode;

  switch (name) {
    case "arrow":
      shape = <path {...common} d="M5 12h14m-6-6 6 6-6 6" />;
      break;
    case "certificate":
      shape = <><circle {...common} cx="12" cy="8" r="5" /><path {...common} d="m8.5 12-1 9 4.5-2.5 4.5 2.5-1-9" /><path {...common} d="m10 8 1.4 1.4L14.5 6" /></>;
      break;
    case "chart":
      shape = <><path {...common} d="M4 20h16" /><path {...common} d="M7 16v-5m5 5V5m5 11V9" /></>;
      break;
    case "code":
      shape = <><path {...common} d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-12-4 14" /></>;
      break;
    case "design":
      shape = <><path {...common} d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" /><path {...common} d="m14 7 3 3" /></>;
      break;
    case "email":
      shape = <><rect {...common} x="3" y="5" width="18" height="14" rx="2" /><path {...common} d="m4 7 8 6 8-6" /></>;
      break;
    case "external":
      shape = <><path {...common} d="M13 5h6v6m0-6-9 9" /><path {...common} d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" /></>;
      break;
    case "github":
      shape = <path fill="currentColor" d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1-.68.08-.67.08-.67 1.11.08 1.7 1.14 1.7 1.14.99 1.7 2.6 1.2 3.23.91.1-.71.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.03.75 2.08v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />;
      break;
    case "graduation":
      shape = <><path {...common} d="m2.5 9 9.5-5 9.5 5-9.5 5-9.5-5Z" /><path {...common} d="M6.5 11.2v5.1c3.1 2.4 7.9 2.4 11 0v-5.1M21.5 9v6" /></>;
      break;
    case "linkedin":
      shape = <path fill="currentColor" d="M5.2 3.4a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2ZM3.4 9h3.7v11.6H3.4V9Zm5.9 0h3.5v1.6h.1c.5-.9 1.7-1.9 3.5-1.9 3.8 0 4.5 2.5 4.5 5.7v6.2h-3.7v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9v5.6H9.3V9Z" />;
      break;
    case "send":
      shape = <><path {...common} d="m22 2-7 20-4-9-9-4 20-7Z" /><path {...common} d="M22 2 11 13" /></>;
      break;
    case "whatsapp":
      shape = <><path {...common} d="M20.2 11.7a8.2 8.2 0 0 1-12.1 7.2L3 20l1.2-4.8a8.2 8.2 0 1 1 16-3.5Z" /><path {...common} d="M8.2 7.8c.2-.5.5-.5.8-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.6.7c-.2.2-.2.4-.1.6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.7.8c.3.1.4.3.4.5 0 .3-.2 1.2-.7 1.6-.5.5-1.1.7-1.8.6-1-.1-2.4-.7-3.8-1.9-1.1-1-1.9-2.3-2.1-3.3-.2-1 .2-1.8.6-2.3Z" /></>;
      break;
  }

  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className="icon"
    >
      {shape}
    </svg>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function spotMove(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
  e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
}

function trapDialogFocus(event: KeyboardEvent, dialog: HTMLElement) {
  if (event.key !== "Tab") return;
  const items = dialog.querySelectorAll<HTMLElement>(
    'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
  );
  if (!items.length) {
    event.preventDefault();
    dialog.focus();
    return;
  }
  if (event.shiftKey && document.activeElement === items[0]) {
    event.preventDefault();
    items[items.length - 1].focus();
  } else if (!event.shiftKey && document.activeElement === items[items.length - 1]) {
    event.preventDefault();
    items[0].focus();
  }
}

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function Counter({
  to,
  suffix = "",
  decimals = 0,
}: {
  to: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals) + suffix;
      },
    });
    return () => c.stop();
  }, [decimals, inView, to, suffix]);
  return <span ref={ref}>{to.toFixed(decimals)}{suffix}</span>;
}

export function ResumeDrawer({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const trigger = triggerRef.current;
    const dialog = dialogRef.current;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialog?.focus();
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (dialog) trapDialogFocus(event, dialog);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", close);
      (trigger ?? previousFocus)?.focus();
    };
  }, [open]);

  return (
    <>
      <button ref={triggerRef} type="button" className={className} onClick={() => setOpen(true)}>
        {children}
      </button>
      {open && (
        <div
          className="resume-drawer-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <motion.aside
            ref={dialogRef}
            className="resume-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={ui.navigation.resumeDialog}
            tabIndex={-1}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 28 }}
          >
            <div className="resume-drawer-bar noprint">
              <div>
                <span className="status-dot" />
                <strong>{ui.navigation.viewResume}</strong>
              </div>
              <div className="resume-actions">
                <button type="button" onClick={() => window.print()}>
                  {ui.controls.print}
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label={ui.navigation.closeResume}
                >
                  ×
                </button>
              </div>
            </div>
            <div className="resume resume-drawer-content">
              <h1>{site.name}</h1>
              <p className="rt">
                {site.title}
              </p>
              <p>
                {site.location} · <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
              <p>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  {site.linkedin.replace("https://", "")}
                </a>
                {" · "}
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  {site.github.replace("https://", "")}
                </a>
              </p>
              <h2>{ui.resume.summary}</h2>
              <p>
                {Array.isArray(site.summary)
                  ? site.summary.join(" ")
                  : site.summary}
              </p>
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
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              ))}
              <h2>{ui.resume.projects}</h2>
              {projects.map((project) => (
                <p key={project.title}>
                  <strong>{project.title} ({project.status ?? project.kind}):</strong> {project.desc}
                </p>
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
            </div>
          </motion.aside>
        </div>
      )}
    </>
  );
}

export function Header({
  links,
}: {
  links: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const toggle = () => {
    const r = document.documentElement;
    const t = r.dataset.theme === "light" ? "dark" : "light";
    r.dataset.theme = t;
    try {
      localStorage.setItem("theme", t);
    } catch {}
  };
  return (
    <header className="top">
      <motion.div className="progress" style={{ scaleX: sx }} />
      <div className="wrap nav">
        <a
          className="brand"
          href="#top"
          aria-label={`${siteJson.name}, ${ui.navigation.homeSuffix}`}
        >
          <Image
            className="brand-avatar"
            src={siteJson.avatar}
            alt=""
            width={44}
            height={44}
            priority
          />
          <span className="brand-copy">
            <strong>{siteJson.name}</strong>
            <small>{ui.navigation.brandSubline}</small>
          </span>
        </a>
        <nav className="links" aria-label={ui.navigation.primaryNavigation}>
          {links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label}
            </a>
          ))}
        </nav>
        <div className="acts">
          <button
            className="btn sq theme-toggle"
            onClick={toggle}
            aria-label={ui.navigation.toggleTheme}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
              <circle
                cx="12"
                cy="12"
                r="3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
          <button
            className="btn sq menu"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? ui.navigation.closeMenu : ui.navigation.menu}
            aria-controls="mobile-navigation"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile" id="mobile-navigation">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

const filters = ui.filters as unknown as readonly (readonly [string, string])[];
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [f, setF] = useState<string>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const projectDialogRef = useRef<HTMLDivElement>(null);
  const projectTriggerRef = useRef<HTMLElement | null>(null);

  const list = projects.filter(
    (p) => f === "all" || p.cat?.toLowerCase() === f.toLowerCase()
  );

  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    const dialog = projectDialogRef.current;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    dialog?.querySelector<HTMLElement>("button")?.focus();

    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
        return;
      }
      if (dialog) trapDialogFocus(event, dialog);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", close);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", close);
      (projectTriggerRef.current ?? previousFocus)?.focus();
    };
  }, [selected]);

  const toSlug = (val?: string, fallback = "default") =>
    val?.trim().toLowerCase().replace(/\s+/g, "-") || fallback;

  const getLinkLabel = (p: Project) =>
    p.hrefLabel ||
    (p.href ? p.href.replace(/^https?:\/\//, "").replace(/\/$/, "") : p.kind);

  return (
    <>
      <div
        className="filters"
        role="group"
        aria-label={ui.controls.filterProjects}
      >
        {filters.map(([k, l]) => (
          <button
            key={k}
            type="button"
            className="f"
            aria-pressed={f === k}
            onClick={() => setF(k)}
          >
            {l}
          </button>
        ))}
      </div>

      <div className="grid2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => {
            const linkLabel = getLinkLabel(p);
            const catSlug = toSlug(p.cat, "frontend");
            const statusSlug = toSlug(p.status, "production");

            return (
              <motion.article
                layout
                key={p.title}
                className="card spot proj"
                onMouseMove={spotMove}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                {p.status && (
                  <span
                    className={`project-status project-status-float ${statusSlug}`}
                  >
                    {p.status}
                  </span>
                )}

                <div
                  className={`project-preview preview-${catSlug}`}
                  aria-hidden="true"
                >
                  <div className="preview-browser">
                    <i />
                    <i />
                    <i />
                    <span>{linkLabel}</span>
                  </div>

                  {catSlug === "ux" ? (
                    <div className="preview-stories">
                      <span />
                      <span />
                      <span />
                      <strong className="preview-title">{p.title}</strong>
                    </div>
                  ) : (
                    <div className="preview-shell">
                      <span className="preview-sidebar" />
                      <div className="preview-main">
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="preview-chart">
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                      <strong className="preview-title">{p.title}</strong>
                    </div>
                  )}
                  {p.image && (
                    <img
                      src={p.image}
                      alt=""
                      className="preview-img"
                      loading="lazy"
                      onError={(event) => {
                        event.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                </div>

                <div className="project-card-head">
                  <p className="kind">{p.kind}</p>
                </div>

                <h3>{p.title}</h3>
                <p className="project-summary">{p.desc}</p>

                <div className="chips">
                  {p.tags.map((t) => (
                    <span className="chip" key={t}>
                      {t}
                    </span>
                  ))}
                </div>

                <div className="row">
                  <button
                    type="button"
                    className="details-btn"
                    onClick={(event) => {
                      projectTriggerRef.current = event.currentTarget;
                      setSelected(p);
                    }}
                  >
                    {ui.labels.projectDetails} <Icon name="arrow" size={15} />
                  </button>

                  {p.href && (
                    <a
                      className="ext"
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {linkLabel} <Icon name="external" size={14} />
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </div>

      {selected && (
        <div
          className="modal-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelected(null);
          }}
        >
          <motion.div
            ref={projectDialogRef}
            className="project-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            tabIndex={-1}
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
          >
            <button
              type="button"
              className="modal-close"
              onClick={() => setSelected(null)}
              aria-label={ui.labels.projectClose}
            >
              ×
            </button>

            <p className="kind">{selected.kind}</p>
            {selected.status && (
              <span
                className={`project-status modal-status ${toSlug(
                  selected.status,
                  "production"
                )}`}
              >
                {selected.status}
              </span>
            )}

            <h3 id="project-modal-title">{selected.title}</h3>
            <p className="d">{selected.desc}</p>

            {selected.points?.length > 0 && (
              <div className="modal-highlight">
                <h4>{ui.labels.projectHighlights}</h4>
                <ul>
                  {selected.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            )}

            {selected.href && (
              <a
                className="btn p"
                href={selected.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {getLinkLabel(selected)} <Icon name="external" size={16} />
              </a>
            )}
          </motion.div>
        </div>
      )}
    </>
  );
}



export function ContactForm({ email }: { email: string }) {
  const [err, setErr] = useState<Record<string, string>>({});
  const [msg, setMsg] = useState("");
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const n = String(fd.get("name") || "").trim(),
      m = String(fd.get("email") || "").trim(),
      t = String(fd.get("message") || "").trim();
    const er: Record<string, string> = {};
    if (n.length === 0) er.name = ui.form.nameRequired;
    else if (n.length < 2) er.name = ui.form.nameError;
    if (m.length === 0) er.email = ui.form.emailRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) er.email = ui.form.emailError;
    if (t.length === 0) er.message = ui.form.messageRequired;
    else if (t.length < 10) er.message = ui.form.messageError;
    setErr(er);
    if (Object.keys(er).length) return;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(ui.form.subject + " " + n)}&body=${encodeURIComponent(t + "\n\n" + m)}`;
    setMsg(`${ui.form.openingEmail} ${email} directly.`);
  }
  return (
    <form onSubmit={onSubmit} noValidate aria-label={ui.form.ariaLabel}>
      <label>
        {ui.form.name}
        <input name="name" autoComplete="name" required aria-invalid={Boolean(err.name)} aria-describedby={err.name ? ui.form.nameErrorId : undefined} />
        {err.name && <span className="err" id={ui.form.nameErrorId}>{err.name}</span>}
      </label>
      <label>
        <span className="form-label"><Icon name="email" size={15} />{ui.form.email}</span>
        <input name="email" type="email" autoComplete="email" required aria-invalid={Boolean(err.email)} aria-describedby={err.email ? ui.form.emailErrorId : undefined} />
        {err.email && <span className="err" id={ui.form.emailErrorId}>{err.email}</span>}
      </label>
      <label>
        {ui.form.message}
        <textarea name="message" rows={4} required aria-invalid={Boolean(err.message)} aria-describedby={err.message ? ui.form.messageErrorId : undefined} />
        {err.message && <span className="err" id={ui.form.messageErrorId}>{err.message}</span>}
      </label>
      <div className="row">
        <button className="btn p" type="submit">
          <Icon name="send" size={16} />{ui.form.send}
        </button>
        <a
          className="btn whatsapp-link"
          href={`${site.whatsapp}?text=${encodeURIComponent(ui.form.whatsappMessage)}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => {
            const form = event.currentTarget.closest("form");
            if (!form) return;
            const values = new FormData(form);
            const details = [
              String(values.get("name") || "").trim() &&
                `${ui.form.name}: ${String(values.get("name")).trim()}`,
              String(values.get("email") || "").trim() &&
                `${ui.form.email}: ${String(values.get("email")).trim()}`,
              String(values.get("message") || "").trim() &&
                `${ui.form.message}: ${String(values.get("message")).trim()}`,
            ].filter(Boolean);
            const message = [ui.form.whatsappMessage, ...details].join("\n\n");
            event.currentTarget.href = `${site.whatsapp}?text=${encodeURIComponent(message)}`;
          }}
        >
          <Icon name="whatsapp" size={17} />{ui.form.whatsapp}
        </a>
      </div>
      <p className="ok" role="status">
        {msg}
      </p>
    </form>
  );
}

export function PrintButton() {
  return (
    <button className="btn p noprint" onClick={() => window.print()}>
      {ui.controls.print}
    </button>
  );
}
