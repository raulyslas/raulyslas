const proofPoints = [
  {
    value: "20+",
    label: "years across design, brand, product, advertising, music, and film",
  },
  {
    value: "Sanofi",
    label: "GenAI experience design in a regulated healthcare context",
  },
  {
    value: "NN/g",
    label: "certified UX practice behind the creative direction",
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
    body: "Shaping trustworthy AI interactions for complex teams where adoption, governance, clarity, and usefulness need to move together.",
  },
  {
    number: "02",
    name: "Iterel",
    context: "Venture system / AI build",
    role: "Product direction, brand system, and execution model",
    body: "Building a product-led operating system for turning ambitious ideas into working software with strategy, design, and AI-assisted delivery connected from day one.",
  },
  {
    number: "03",
    name: "Cogniself",
    context: "AI product / Self-knowledge",
    role: "Product strategy, experience design, and prototype build",
    body: "Turning assessment logic and generative guidance into a clear experience people can understand, trust, and return to.",
  },
];

const services = [
  {
    number: "01",
    title: "AI product direction",
    body: "Frame the opportunity, define the user value, and decide what the product should become before teams start producing screens.",
  },
  {
    number: "02",
    title: "Experience systems",
    body: "Shape flows, interaction patterns, information architecture, visual language, and interface behavior into one coherent product system.",
  },
  {
    number: "03",
    title: "Brand and story",
    body: "Translate the ambition into language, presence, narrative, and proof so people understand why the product matters.",
  },
  {
    number: "04",
    title: "Prototype and build",
    body: "Stay hands-on with functional prototypes, AI-assisted implementation, product copy, and high-fidelity execution.",
  },
];

const process = [
  {
    label: "Listen",
    title: "Find what is actually at stake.",
    body: "Research the people, pressure, business context, and hidden assumptions around the product.",
  },
  {
    label: "Frame",
    title: "Turn ambiguity into direction.",
    body: "Define the story, product logic, hierarchy, system behavior, and the decisions the team needs to share.",
  },
  {
    label: "Make",
    title: "Build until the idea becomes testable.",
    body: "Move from abstract strategy into flows, prototypes, interface systems, and AI interaction details.",
  },
  {
    label: "Sharpen",
    title: "Raise the standard before launch.",
    body: "Tighten language, visual craft, edge cases, product coherence, and the moments where trust is won or lost.",
  },
];

const archiveProjects = [
  {
    title: "Elya",
    category: "Healthtech / UX / UI",
    image: "/assets/elya-cover.jpg",
  },
  {
    title: "ACNUR",
    category: "Campaign / Art direction",
    image: "/assets/acnur-cover.jpg",
  },
  {
    title: "Grulani",
    category: "Brand / Product / Web",
    image: "/assets/grulani-cover.jpeg",
  },
  {
    title: "Skood",
    category: "Brand / UX / Growth",
    image: "/assets/skood-cover.jpg",
  },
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
          <span>RYY</span>
          <span>Raúl Yslas</span>
        </a>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#services">Services</a>
          <a href="#process">Process</a>
          <a href="mailto:hola@raulyslas.com">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta">
          <span>Design lead / AI-ready products</span>
          <span>Paris + Mexico City / Working worldwide</span>
        </div>

        <div className="hero-statement">
          <p className="eyebrow">
            For teams whose ambition has outgrown their current experience
          </p>
          <h1>
            I lead the design of products that need to be understood, trusted,
            and built.
          </h1>
        </div>

        <div className="hero-lower">
          <div className="hero-note">
            <p>
              I work where strategy, product, brand, interface, and execution
              meet. I can lead the room, shape the system, and still get close
              enough to build the proof.
            </p>
            <div className="hero-actions">
              <a className="primary-link" href="#work">
                See current proof
              </a>
              <a className="secondary-link" href="mailto:hola@raulyslas.com">
                Start a conversation
              </a>
            </div>
          </div>

          <div className="hero-composition" aria-hidden="true">
            <div className="composition-panel">
              <span>Lead</span>
              <span>Design</span>
              <span>Build</span>
              <span>AI</span>
            </div>
            <div className="composition-mark">RYY</div>
          </div>
        </div>
      </section>

      <section className="media-strip" aria-label="Selected visual archive">
        {archiveProjects.map((project) => (
          <figure key={project.title}>
            <img src={project.image} alt={`${project.title} project visual`} />
            <figcaption>
              <span>{project.title}</span>
              <span>{project.category}</span>
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="gap-section" id="about">
        <p className="section-index">00 / The gap</p>
        <div className="gap-copy">
          <h2>The problem is rarely taste. It is translation.</h2>
          <p>
            Strong teams often know what they are building before they know how
            to make people feel it. The product, story, interface, prototype,
            and technical reality drift into separate conversations. That gap
            slows decisions and weakens trust.
          </p>
          <p>
            My value is closing that gap: setting direction with senior
            judgment, then executing enough of the experience to make the path
            visible.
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

      <section className="closing-gap" aria-label="Positioning statement">
        <span>I close</span>
        <span>the gap</span>
        <p>
          Between ambition and clarity. Between design and build. Between what
          a product could become and what people can understand today.
        </p>
      </section>

      <section className="work-section" id="work">
        <div className="section-heading">
          <p className="section-index">01 / Current proof</p>
          <h2>Work with product stakes, not just portfolio polish.</h2>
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

      <section className="profile-section">
        <div className="profile-lead">
          <p className="section-index">02 / Profile</p>
          <h2>Design leader, full-stack creative, product builder.</h2>
        </div>
        <div className="profile-copy">
          <p>
            I came up through music, advertising, art direction, branding,
            innovation consulting, teaching, UX research, and product strategy.
            That path is the point. I do not separate the idea from the craft or
            the craft from execution.
          </p>
          <p>
            LinkedIn references point to the same pattern: strong visual craft,
            strategic range, high standards, and the ability to move across
            disciplines without losing the core idea.
          </p>
          <div className="experience-line" aria-label="Experience highlights">
            {experience.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <p className="section-index">03 / What I can help with</p>
          <h2>Leadership when the product needs direction and hands.</h2>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article key={service.title}>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-heading process-heading">
          <p className="section-index">04 / Process</p>
          <h2>Listen deeply. Frame sharply. Make it real.</h2>
        </div>
        <div className="process-track">
          {process.map((step) => (
            <article key={step.label}>
              <span>{step.label}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="archive-section">
        <div className="archive-heading">
          <p className="section-index">05 / Archive</p>
          <h2>The older work proves the eye. The current work proves the role.</h2>
        </div>
        <div className="archive-grid">
          {archiveProjects.map((project) => (
            <article key={project.title}>
              <img src={project.image} alt={`${project.title} project visual`} />
              <div>
                <p>{project.category}</p>
                <h3>{project.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <p className="section-index">06 / Contact</p>
        <h2>Build a product presence that finally matches the ambition.</h2>
        <a href="mailto:hola@raulyslas.com">Tell me what you are building</a>
      </section>

      <footer className="footer">
        <span>Raúl Yslas / Design Lead</span>
        <a href="mailto:hola@raulyslas.com">hola@raulyslas.com</a>
      </footer>
    </main>
  );
}
