import { useEffect, useRef, useState } from "react";
import { initCodeField } from "./heroFx.js";

const GITHUB = "https://github.com/ahmedinsamir43-lab";

// Optional: your public e-mail address, e.g. "contact@samir-ahmedin.de".
// If left empty, no e-mail button is shown.
const CONTACT_EMAIL = "samir.ahmedin@gmx.de";
// Optional: LinkedIn profile URL
const LINKEDIN = "";

const projects = [
  {
    id: "tms",
    title: "TMS & Route Optimizer",
    tagline: "Transport & fleet management",
    description:
      "Dispatcher platform with tour optimization by driving time, distance or total cost. Dashboard, live map, order management, Gantt-based dispatching, automatic daily planning (VRP), control tower and a mobile driver app.",
    stack: ["FastAPI", "Google OR-Tools", "Next.js", "TypeScript", "Cloud Run"],
    tags: ["web", "mobile"],
    video: "/video/tms.mp4",
    poster: "/video/tms.jpg",
    live: "https://route-optimizer-t7az2hr33q-ey.a.run.app/",
    repo: `${GITHUB}/route-optimizer`,
    status: "Live demo",
  },
  {
    id: "nexus",
    title: "NEXUS Control Center",
    tagline: "3D digital twin & control center for a distribution center",
    description:
      "Interactive 3D digital twin of a fictional distribution center with drill-down from the whole site to single components. Animated material flow, live KPIs, incident management, automated shift reports with target vs. actual KPIs and a rule-based assistant, all on simulated demo data.",
    stack: ["React", "TypeScript", "Three.js", "React Three Fiber", "Tailwind CSS"],
    tags: ["web", "simulation"],
    video: "/video/nexus.mp4",
    poster: "/video/nexus.jpg",
    live: "https://ahmedinsamir43-lab.github.io/nexus-control-center/",
    repo: `${GITHUB}/nexus-control-center`,
    status: "Live demo",
  },
  {
    id: "coldchain",
    title: "ColdChain Control",
    tagline: "Cold-chain & routing engine for pharma logistics",
    description:
      "GDP-compliant shipments in clinical trials: booking, multi-leg cold chain with hold-time budget, data logger telemetry, predictive alerts and a tamper-evident audit trail.",
    stack: ["Next.js", "TypeScript", "OSRM", "Vercel"],
    tags: ["web"],
    video: "/video/coldchain.mp4",
    poster: "/video/coldchain.jpg",
    live: "https://t-pulse-liart.vercel.app/",
    repo: `${GITHUB}/T-Pulse`,
    status: "Live demo",
  },
  {
    id: "dayplanner",
    title: "dayplanner",
    tagline: "Day planner with to-do list & timeboxing",
    description:
      "Plan days and weeks as a to-do list or in time blocks: tasks are dragged into the week calendar and taken times are avoided. Work and private spaces, calendar import from screenshots or .ics files and Notion-style collections. Works offline, all data stays in the browser. Currently a beta that is still being tested.",
    stack: ["Next.js", "TypeScript", "IndexedDB", "PWA", "Tesseract.js"],
    tags: ["web"],
    video: "/video/dayplanner.mp4",
    poster: "/video/dayplanner.jpg",
    // Hosted on this site: the static build of the day-planner repo in public/dayplanner.
    live: "/dayplanner/",
    repo: `${GITHUB}/day-planner`,
    status: "Beta · live demo",
  },
  {
    id: "makrivo",
    title: "MAKRIVO AI",
    tagline: "AI nutrition tracker for Android",
    description:
      "Calorie plan, barcode scanner (Open Food Facts) and AI photo recognition of meals via Claude Vision. All data stays local in SQLite.",
    stack: ["React Native", "Expo", "TypeScript", "SQLite"],
    tags: ["mobile"],
    video: "/video/makrivo.mp4",
    poster: "/video/makrivo.jpg",
    live: null,
    repo: `${GITHUB}/makrivo-ai`,
    status: "In daily use",
    inUse: true,
  },
];

const filters = [
  { id: "all", label: "All" },
  { id: "web", label: "Web app" },
  { id: "mobile", label: "Mobile app" },
  { id: "simulation", label: "Simulation" },
];

const skills = [
  "Supply Chain Management",
  "Production Logistics",
  "Transport & Route Planning",
  "Material Flow Simulation",
  "Data Analytics & Automation",
  "Python / FastAPI",
  "TypeScript / React / Next.js",
  "Cloud Deployment",
];

function GitHubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4 12L12 4M6 4h6v6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/** Fades elements in as they scroll into view. */
function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]:not(.is-visible), [data-stagger]:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.08 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

/** Autoplaying, muted, looping preview that only plays while visible. */
function PreviewVideo({ src, poster, title }) {
  const ref = useRef(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      aria-label={`Preview of ${title}`}
    />
  );
}

function ProjectCard({ p, index }) {
  const href = p.live || p.repo;
  return (
    <article className="card" id={p.id} style={{ "--i": index }}>
      <a className="card__media" href={href} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
        <PreviewVideo src={p.video} poster={p.poster} title={p.title} />
        <span className="card__open">
          {p.live ? "Open project" : "View code"} <Arrow />
        </span>
      </a>
      <div className="card__body">
        <div className="card__meta">
          <span className={`badge ${p.live || p.inUse ? "badge--live" : ""}`}>
            {(p.live || p.inUse) && <i className="dot" />} {p.status}
          </span>
        </div>
        <h3>{p.title}</h3>
        <p className="card__tagline">{p.tagline}</p>
        <p className="card__desc">{p.description}</p>
        <ul className="stack">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="card__actions">
          {p.live && (
            <a className="btn btn--primary" href={p.live} target="_blank" rel="noreferrer">
              Open project <Arrow />
            </a>
          )}
          <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
            <GitHubIcon /> Code
          </a>
        </div>
      </div>
    </article>
  );
}

function Hero() {
  const backdropRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => initCodeField(backdropRef.current, canvasRef.current), []);

  return (
    <section className="hero">
      <div className="hero__backdrop" ref={backdropRef} aria-hidden="true">
        <canvas ref={canvasRef} />
      </div>

      <div className="hero__intro">
        <p className="hero__role" data-fx-clear>Industrial engineer, B.Eng. in mechanical engineering</p>
        <h1 data-fx-clear data-fx-left>Samir Ahmedin</h1>
        <p className="hero__lead" data-fx-clear>
          I bring supply chain and production logistics together with software: tools that automate
          planning, transport and material flow and make them measurable.
        </p>
        <div className="hero__actions" data-fx-clear>
          <a className="btn btn--primary" href="#projects">View projects</a>
          <a className="btn" href={GITHUB} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
        </div>
      </div>

    </section>
  );
}

export default function App() {
  const [filter, setFilter] = useState("all");
  const shown = projects.filter((p) => filter === "all" || p.tags.includes(filter));
  useReveal();

  return (
    <>
      <header className="nav">
        <a href="#top" className="nav__logo">
          <img className="nav__avatar" src="/img/samir.jpg" alt="Samir Ahmedin" width="32" height="32" />
          samir-ahmedin.de
        </a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href={`mailto:${CONTACT_EMAIL}`}>Contact</a>
          <a className="nav__icon" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon size={20} />
          </a>
        </nav>
      </header>

      <main id="top">
        <Hero />

        <section id="projects" className="section">
          <div className="section__head" data-reveal>
            <h2>Selected projects</h2>
            <p>Applications I built across logistics, production, planning and mobile, all with simulated data and open source code.</p>
          </div>
          <div className="filters" role="tablist" aria-label="Filter projects" data-reveal>
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`filter ${filter === f.id ? "is-active" : ""}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="grid" key={filter} data-stagger>
            {shown.map((p, i) => (
              <ProjectCard key={p.id} p={p} index={i} />
            ))}
          </div>
        </section>

        <section id="about" className="section">
          <div className="section__head" data-reveal>
            <h2>About</h2>
            <p>
              Industrial engineer (B.Eng., focus on mechanical engineering) from Berliner Hochschule für
              Technik. Hands-on experience at Mercedes-Benz AG, including CKD central shipping for
              powertrain and a bachelor's thesis on the automated analysis of delivery call-offs in
              production supply.
            </p>
          </div>
          <ul className="skills" data-reveal>
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section id="contact" className="section contact" data-reveal>
          <h2>Contact</h2>
          <p>Interested in a project or working together? I look forward to hearing from you.</p>
          <div className="hero__actions">
            {CONTACT_EMAIL && (
              <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            )}
            {LINKEDIN && (
              <a className="btn" href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn <Arrow /></a>
            )}
            <a className="btn" href={GITHUB} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={22} /></a>
        <span>© {new Date().getFullYear()} Samir Ahmedin</span>
      </footer>
    </>
  );
}
