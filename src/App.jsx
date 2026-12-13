const GITHUB = "https://github.com/ahmedinsamir43-lab";

// Optional: your public e-mail address, e.g. "contact@samir-ahmedin.de".
// If left empty, no e-mail button is shown.
const CONTACT_EMAIL = "";
// Optional: LinkedIn profile URL
const LINKEDIN = "";

const projects = [
  {
    id: "tms",
    nr: "01",
    title: "TMS & Route Optimizer",
    tagline: "Transport & fleet management",
    description:
      "Dispatcher platform with tour optimization by driving time, distance or total cost. Dashboard, live map, order management, Gantt-based dispatching, automatic daily planning (VRP), control tower and a mobile driver app.",
    stack: ["FastAPI", "Google OR-Tools", "Next.js", "TypeScript", "Google Cloud Run"],
    image: "/img/tms.webp",
    live: "https://route-optimizer-t7az2hr33q-ey.a.run.app/",
    repo: `${GITHUB}/route-optimizer`,
    status: "Live-Demo",
  },
  {
    id: "leitstand",
    nr: "02",
    title: "Intralogistics Control Center",
    tagline: "Material flow simulation of a pre-assembly line",
    description:
      "Browser-based discrete-event simulation of an automotive cockpit pre-assembly: plan the hall layout on a grid, simulate line supply via kanban and tugger train, and analyze KPIs such as output, lead time and line stoppages caused by missing parts in real time.",
    stack: ["React", "TypeScript", "Vite", "Discrete-Event Simulation", "Playwright"],
    image: "/img/leitstand.webp",
    live: "https://ahmedinsamir43-lab.github.io/factorytwin/",
    repo: `${GITHUB}/factorytwin`,
    status: "Live-Demo",
  },
  {
    id: "coldchain",
    nr: "03",
    title: "ColdChain Control",
    tagline: "Cold-chain & routing engine for pharma logistics",
    description:
      "Demonstrator for GDP-compliant shipments in clinical trials: booking, multi-leg cold chain with hold-time budget, data logger telemetry, predictive alerts, role-based views and a tamper-evident audit trail.",
    stack: ["Next.js", "TypeScript", "OSRM / OpenStreetMap", "Vitest", "Vercel"],
    image: "/img/coldchain.webp",
    live: "https://t-pulse-liart.vercel.app/",
    repo: `${GITHUB}/T-Pulse`,
    status: "Live-Demo",
  },
  {
    id: "makrivo",
    nr: "04",
    title: "MAKRIVO AI",
    tagline: "AI nutrition tracker for Android",
    description:
      "Mobile app with onboarding and calorie plan, barcode scanner (Open Food Facts), the German food composition database (BLS) and AI photo recognition of meals via Claude Vision. All data stays local in SQLite.",
    stack: ["React Native", "Expo", "TypeScript", "SQLite", "Cloudflare Worker"],
    phones: ["/img/makrivo-dashboard.webp", "/img/makrivo-photo.webp"],
    live: null,
    repo: `${GITHUB}/makrivo-ai`,
    status: "In development",
  },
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

function ProjectCard({ p }) {
  const href = p.live || p.repo;
  return (
    <article className={`project ${p.phones ? "project--phones" : ""}`} id={p.id}>
      <a className="project__media" href={href} target="_blank" rel="noreferrer" aria-label={`Open ${p.title}`}>
        {p.image && <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" />}
        {p.phones && (
          <div className="phones">
            {p.phones.map((src) => (
              <img key={src} src={src} alt={`Screenshot of ${p.title}`} loading="lazy" />
            ))}
          </div>
        )}
      </a>
      <div className="project__body">
        <div className="project__meta">
          <span className="project__nr">{p.nr}</span>
          <span className={`badge ${p.live ? "badge--live" : ""}`}>{p.status}</span>
        </div>
        <h3>{p.title}</h3>
        <p className="project__tagline">{p.tagline}</p>
        <p className="project__desc">{p.description}</p>
        <ul className="stack">
          {p.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="project__actions">
          {p.live && (
            <a className="btn btn--primary" href={p.live} target="_blank" rel="noreferrer">
              Open project <Arrow />
            </a>
          )}
          <a className="btn" href={p.repo} target="_blank" rel="noreferrer">
            <GitHubIcon /> Code on GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

export default function App() {
  return (
    <>
      <header className="nav">
        <a href="#top" className="nav__logo">samir-ahmedin.de</a>
        <nav>
          <a href="#projects">Projects</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
          <a className="nav__icon" href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon size={20} /></a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <p className="eyebrow">Industrial Engineer · B.Eng. Mechanical Engineering</p>
          <h1>Samir Ahmedin</h1>
          <p className="hero__lead">
            I bring supply chain and production logistics together with software: tools that automate
            planning, transport and material flow and make them measurable.
          </p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#projects">View projects</a>
            <a className="btn" href={GITHUB} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
          </div>
          <ul className="hero__index">
            {projects.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>
                  <span>{p.nr}</span> {p.title}
                </a>
              </li>
            ))}
          </ul>
        </section>

        <section id="projects" className="section">
          <div className="section__head">
            <h2>Projects</h2>
            <p>Applications I built across logistics, production and mobile, all with simulated data and open source code.</p>
          </div>
          <div className="projects">
            {projects.map((p) => (
              <ProjectCard key={p.id} p={p} />
            ))}
          </div>
        </section>

        <section id="about" className="section profile">
          <div className="section__head">
            <h2>About</h2>
            <p>
              Industrial engineer (B.Eng., focus on mechanical engineering) from Berliner Hochschule für
              Technik. Hands-on experience at Mercedes-Benz AG, including CKD central shipping for
              powertrain and a bachelor's thesis on the automated analysis of delivery call-offs in
              production supply.
            </p>
          </div>
          <ul className="skills">
            {skills.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </section>

        <section id="contact" className="section contact">
          <h2>Contact</h2>
          <p>Interested in a project or working together? I look forward to hearing from you.</p>
          <div className="hero__actions">
            {CONTACT_EMAIL && (
              <a className="btn btn--primary" href={`mailto:${CONTACT_EMAIL}`}>Send an e-mail</a>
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
