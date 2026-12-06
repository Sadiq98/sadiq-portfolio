"use client";
import { AnimatePresence, MotionConfig, animate, motion, useInView, useScroll, useSpring } from "framer-motion";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode, type FormEvent } from "react";
import Link from "next/link";
import type { Project } from "@/data/portfolio";
import ui from "@/data/ui.json";
import siteJson from "@/data/site.json";

export function Shell({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function spotMove(e: MouseEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", e.clientX - r.left + "px");
  e.currentTarget.style.setProperty("--my", e.clientY - r.top + "px");
}

export function Spot({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`card spot ${className}`} onMouseMove={spotMove}>{children}</div>;
}

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={false} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.4, ease: "easeOut", onUpdate: (v) => { if (ref.current) ref.current.textContent = Math.round(v) + suffix; } });
    return () => c.stop();
  }, [inView, to, suffix]);
  return <span ref={ref}>0{suffix}</span>;
}

export function RoleRotator({ words }: { words: string[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [paused, words.length]);
  return (
    <span className="rot-wrap">
      <span className="rot" aria-hidden="true">
        <AnimatePresence mode="wait">
          <motion.span key={words[i]} initial={{ y: 14, opacity: 0, filter: "blur(6px)" }} animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            exit={{ y: -14, opacity: 0, filter: "blur(6px)" }} transition={{ duration: 0.35 }}>{words[i]}</motion.span>
        </AnimatePresence>
      </span>
      <span className="sr-only" aria-live="polite">{ui.labels.rolePrefix} {words[i]}.</span>
      <button type="button" className="rot-pause" onClick={() => setPaused((v) => !v)} aria-label={paused ? ui.controls.resumeRole : ui.controls.pauseRole}>{paused ? "▶" : "Ⅱ"}</button>
    </span>
  );
}

export function Header({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const sx = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const toggle = () => {
    const r = document.documentElement;
    const t = r.dataset.theme === "light" ? "dark" : "light";
    r.dataset.theme = t;
    try { localStorage.setItem("theme", t); } catch {}
  };
  return (
    <header className="top">
      <motion.div className="progress" style={{ scaleX: sx }} />
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label={`${siteJson.name}, ${ui.navigation.homeSuffix}`}><span className="mark">{siteJson.initials}</span><span className="brand-copy"><strong>{siteJson.name}</strong><small>{ui.navigation.brandSubline}</small></span></a>
        <nav className="links" aria-label={ui.navigation.primaryNavigation}>{links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}</nav>
        <div className="acts">
          <Link className="btn p hide-s" href="/resume">{ui.navigation.resume}</Link>
          <button className="btn sq" onClick={toggle} aria-label={ui.navigation.toggleTheme}>◐</button>
          <button className="btn sq menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={ui.navigation.menu}>{open ? "✕" : "☰"}</button>
        </div>
      </div>
      {open && <div className="mobile">{links.map((l) => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}<Link href="/resume" onClick={() => setOpen(false)}>{ui.navigation.resume}</Link></div>}
    </header>
  );
}

export function Pipeline({ stages }: { stages: { k: string; t: string; d: string }[] }) {
  const [on, setOn] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setOn((n) => (n + 1) % stages.length), 1800);
    return () => clearInterval(t);
  }, [paused, stages.length]);
  return (
    <div onMouseLeave={() => setPaused(false)}>
      <button type="button" className="btn pipeline-pause" onClick={() => setPaused((v) => !v)} aria-label={paused ? ui.controls.resumePipeline : ui.controls.pausePipeline}>{paused ? ui.controls.resumeStages : ui.controls.pauseStages}</button>
      <div className="pbar" aria-hidden="true"><motion.i animate={{ width: `${((on + 1) / stages.length) * 100}%` }} transition={{ duration: 0.6, ease: "easeOut" }} /></div>
      <ol className="pipe">
        {stages.map((s, i) => (
          <li key={s.k} className="stage" data-on={i === on} onMouseEnter={() => { setPaused(true); setOn(i); }}>
            <span className="num">{String(i + 1).padStart(2, "0")}</span>
            <h3>{s.k}</h3><p className="tech">{s.t}</p><p>{s.d}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

const filters = ui.filters as unknown as readonly (readonly [string, string])[];
export function ProjectGrid({ projects }: { projects: Project[] }) {
  const [f, setF] = useState<string>("all");
  const [selected, setSelected] = useState<Project | null>(null);
  const list = projects.filter((p) => f === "all" || p.cat === f);
  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setSelected(null); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selected]);
  return (
    <>
      <div className="filters" role="group" aria-label={ui.controls.filterProjects}>
        {filters.map(([k, l]) => <button key={k} className="f" aria-pressed={f === k} onClick={() => setF(k)}>{l}</button>)}
      </div>
      <div className="grid2">
        <AnimatePresence mode="popLayout">
          {list.map((p) => (
            <motion.article layout key={p.title} className="card spot proj" onMouseMove={spotMove}
              initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.3 }}>
              <p className="kind">{p.kind}</p>
              <h3>{p.title}</h3>
              <p className="d">{p.desc}</p>
              <ul>{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
              <div className="chips">{p.tags.map((t) => <span className="chip" key={t}>{t}</span>)}</div>
              <button type="button" className="details-btn" onClick={() => setSelected(p)}>{ui.labels.projectDetails} <span aria-hidden="true">→</span></button>
              {p.href && <a className="ext" href={p.href} target="_blank" rel="noopener noreferrer">{p.hrefLabel} ↗</a>}
            </motion.article>
          ))}
        </AnimatePresence>
      </div>
      {selected && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null); }}>
          <motion.div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title" initial={{ opacity: 0, y: 18, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }}>
            <button type="button" className="modal-close" onClick={() => setSelected(null)} aria-label={ui.labels.projectClose}>×</button>
            <p className="kind">{selected.kind}</p>
            <h3 id="project-modal-title">{selected.title}</h3>
            <p className="d">{selected.desc}</p>
            <div className="modal-highlight">
              <h4>{ui.labels.projectHighlights}</h4>
              <ul>{selected.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </div>
            {selected.href && <a className="btn p" href={selected.href} target="_blank" rel="noopener noreferrer">{selected.hrefLabel} ↗</a>}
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
    const n = String(fd.get("name") || "").trim(), m = String(fd.get("email") || "").trim(), t = String(fd.get("message") || "").trim();
    const er: Record<string, string> = {};
    if (n.length < 2) er.name = ui.form.nameError;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m)) er.email = ui.form.emailError;
    if (t.length < 10) er.message = ui.form.messageError;
    setErr(er);
    if (Object.keys(er).length) return;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(ui.form.subject + " " + n)}&body=${encodeURIComponent(t + "\n\n" + m)}`;
    setMsg(`${ui.form.openingEmail} ${email} directly.`);
  }
  return (
    <form onSubmit={onSubmit} noValidate aria-label={ui.form.ariaLabel}>
      <label>{ui.form.name}<input name="name" autoComplete="name" />{err.name && <span className="err">{err.name}</span>}</label>
      <label>{ui.form.email}<input name="email" type="email" autoComplete="email" />{err.email && <span className="err">{err.email}</span>}</label>
      <label>{ui.form.message}<textarea name="message" rows={4} />{err.message && <span className="err">{err.message}</span>}</label>
      <div className="row"><button className="btn p" type="submit">{ui.form.send}</button><a className="btn" href={`mailto:${email}`}>{ui.form.emailDirect}</a></div>
      <p className="ok" role="status">{msg}</p>
    </form>
  );
}

export function PrintButton() {
  return <button className="btn p noprint" onClick={() => window.print()}>{ui.controls.print}</button>;
}
