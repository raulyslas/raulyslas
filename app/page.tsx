const proofPoints = [
  {
    value: "20+",
    label: "years across design, brand, product, advertising, music, and film",
  },
  {
    value: "Sanofi",
    label: "GenAI experience design in a regulated healthcare environment",
  },
  {
    value: "NN/g",
    label: "UX certified, with research and product judgment behind the craft",
  },
  {
    value: "ES / EN",
    label: "bilingual leadership across Mexico, France, and remote teams",
  },
];

const activeWork = [
  {
    number: "01",
    name: "Sanofi",
    context: "Enterprise AI / Healthcare",
    role: "Design leadership for GenAI product experiences",
    body: "Shaping useful AI interactions where trust, clarity, adoption, and governance matter as much as the interface.",
  },
  {
    number: "02",
    name: "Iterel",
    context: "Venture system / AI build",
    role: "Product direction, brand system, and execution model",
    body: "Building a product-led way to turn ambitious ideas into working software faster, with strategy, design, and AI-assisted delivery moving together.",
  },
  {
    number: "03",
    name: "Cogniself",
    context: "AI product / Self-knowledge",
    role: "Product strategy, experience design, and prototype build",
    body: "Turning assessment logic and generative guidance into a clear product experience people can understand, trust, and use.",
  },
];

const leadershipMoves = [
  {
    label: "Listen",
    title: "Find the real stakes",
    body: "Start with the pressure around the product: users, business goals, technical reality, and what the team has not been able to say clearly yet.",
  },
  {
    label: "Direct",
    title: "Shape the story and system",
    body: "Turn ambiguity into product direction, interface architecture, brand behavior, and a shared standard for what good looks like.",
  },
  {
    label: "Make",
    title: "Build the proof",
    body: "Stay hands-on with flows, prototypes, AI interactions, copy, and visual systems so decisions become tangible before they become expensive.",
  },
];

const archiveProjects = [
  {
    title: "Elya",
    category: "Healthtech / UX / UI",
    image: "/assets/elya-cover.jpg",
    description:
      "Healthcare access translated from research and flows into a development-ready product experience.",
  },
  {
    title: "ACNUR",
    category: "Campaign / Art direction",
    image: "/assets/acnur-cover.jpg",
    description:
      "A social campaign concept built around visibility, protection, and a stronger public signal.",
  },
  {
    title: "Grulani",
    category: "Brand / Product / Web",
    image: "/assets/grulani-cover.jpeg",
    description:
      "A mezcal identity rooted in Oaxacan history, craft, materiality, and family reserve rituals.",
  },
  {
    title: "Skood",
    category: "Brand / UX / Growth",
    image: "/assets/skood-cover.jpg",
    description:
      "A gaming eyewear brand shaped from market observation into a sharp visual and business system.",
  },
];

const capabilities = [
  "Design leadership",
  "AI product strategy",
  "UX research",
  "Interface systems",
  "Creative direction",
  "Functional prototypes",
  "Brand behavior",
  "Product storytelling",
];

const experience = [
  "Sanofi",
  "WANDR",
  "Supplr",
  "Miami Ad School",
  "Flock Isobar",
  "McCann",
  "JWT",
  "Independent",
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="topbar" aria-label="Primary navigation">
        <a className="brand-lockup" href="#top" aria-label="Raul Yslas home">
          <span>Raúl Yslas</span>
          <span>Design Lead</span>
        </a>
        <nav className="nav-links">
          <a href="#work">Work</a>
          <a href="#profile">Profile</a>
          <a href="#process">Process</a>
          <a href="mailto:hola@raulyslas.com">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-kicker">
          <span>Paris / Mexico City / Worldwide</span>
          <span>Design leadership / AI product / Hands-on build</span>
        </div>
        <div className="hero-main">
          <div className="hero-copy">
            <p className="eyebrow">Design lead for AI-ready products</p>
            <h1>Design leadership for teams building what comes next.</h1>
            <p className="hero-deck">
              I help teams turn complex ideas into clear product direction, then
              stay close enough to design, prototype, and build the experience
              with taste and speed.
            </p>
          </div>
          <div className="hero-system" aria-hidden="true">
            <span className="system-mark">RYY</span>
            <div className="system-grid">
              <span>Lead</span>
              <span>Design</span>
              <span>Build</span>
              <span>AI</span>
            </div>
          </div>
        </div>
        <div className="hero-actions">
          <a className="primary-link" href="#work">
            See selected work
          </a>
          <a className="secondary-link" href="mailto:hola@raulyslas.com">
            Start a conversation
          </a>
        </div>
      </section>

      <section className="gap-section" aria-label="Positioning">
        <p className="section-index">00 / The gap</p>
        <div className="gap-copy">
          <h2>
            Ambitious teams rarely need more screens. They need someone who can
            lead the thinking, protect the craft, and make the product real.
          </h2>
          <p>
            My work sits where strategy, experience, brand, and execution meet.
            I can lead the room, set the direction, and still get into the
            details that make a product feel trustworthy.
          </p>
        </div>
      </section>

      <section className="proof-strip" aria-label="Portfolio proof points">
        {proofPoints.map((point) => (
          <div key={point.value}>
            <strong>{point.value}</strong>
            <span>{point.label}</span>
          </div>
        ))}
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <p className="section-index">01 / Current proof</p>
          <h2>AI-ready work with real product stakes.</h2>
        </div>
        <div className="work-list">
          {activeWork.map((project) => (
            <article className="work-row" key={project.name}>
              <span className="work-number">{project.number}</span>
              <div>
                <p>{project.context}</p>
                <h3>{project.name}</h3>
              </div>
              <div>
                <strong>{project.role}</strong>
                <p>{project.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-section" id="profile">
        <div className="profile-statement">
          <p className="section-index">02 / Profile</p>
          <h2>Full-stack creative, design leader, product builder.</h2>
        </div>
        <div className="profile-copy">
          <p>
            I came up through music, advertising, art direction, branding,
            innovation consulting, teaching, UX research, and product strategy.
            That range is not decoration. It is how I lead: I can translate
            business pressure into a story, turn the story into a system, and
            turn the system into something people can use.
          </p>
          <p>
            LinkedIn recommendations point to the same pattern: visual craft,
            strategic range, creative judgment, and a high bar for quality. The
            current focus is AI-ready product work for teams that need both
            leadership and execution.
          </p>
          <div className="experience-line" aria-label="Experience highlights">
            {experience.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-heading compact">
          <p className="section-index">03 / How I lead</p>
          <h2>Direction first. Execution close behind.</h2>
        </div>
        <div className="process-stack">
          {leadershipMoves.map((move) => (
            <article key={move.label}>
              <span>{move.label}</span>
              <h3>{move.title}</h3>
              <p>{move.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="capabilities-section" aria-label="Capabilities">
        <p className="section-index">04 / Capabilities</p>
        <div className="capability-grid">
          {capabilities.map((capability) => (
            <span key={capability}>{capability}</span>
          ))}
        </div>
      </section>

      <section className="archive-section" aria-label="Selected archive">
        <div className="archive-heading">
          <p className="section-index">05 / Archive</p>
          <h2>The brand and campaign work still matters. It proves the eye.</h2>
        </div>
        <div className="archive-grid">
          {archiveProjects.map((project) => (
            <article className="archive-item" key={project.title}>
              <div className="archive-media">
                <img src={project.image} alt={`${project.title} project visual`} />
              </div>
              <div className="archive-copy">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <span>{project.description}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div>
          <p className="footer-mark">RYY</p>
          <p>Design lead for AI-ready products.</p>
        </div>
        <a href="mailto:hola@raulyslas.com">hola@raulyslas.com</a>
      </footer>
    </main>
  );
}
