const currentCases = [
  {
    label: "01 / Enterprise AI",
    title: "Sanofi",
    kicker: "GenAI experience design in healthcare",
    body: "Designing useful AI interactions for complex teams where trust, clarity, governance, and adoption matter as much as the interface.",
    proof: "Senior UX / AI product work",
  },
  {
    label: "02 / Venture system",
    title: "Iterel",
    kicker: "Product, brand, and build strategy",
    body: "A product-led platform for turning ideas into working software faster, pairing strategy, UX, visual systems, and AI-assisted execution.",
    proof: "Own technology / product direction",
  },
  {
    label: "03 / AI product",
    title: "Cogniself",
    kicker: "Self-knowledge interface powered by AI",
    body: "A live product experience that translates assessment logic, personality insight, and generative guidance into something people can actually use.",
    proof: "Product strategy, UX, brand, interface",
  },
];

const archiveProjects = [
  {
    title: "Skood",
    category: "Brand / UX / Growth",
    image: "/assets/skood-cover.jpg",
    description: "A gaming eyewear brand built from market observation into a sharp visual and business system.",
  },
  {
    title: "Elya",
    category: "Healthtech / UX / UI",
    image: "/assets/elya-cover.jpg",
    description: "Healthcare access redesigned from research and flows into a development-ready digital product.",
  },
  {
    title: "ACNUR",
    category: "Campaign / Art Direction",
    image: "/assets/acnur-cover.jpg",
    description: "A social campaign concept giving refugees a safer way to be seen, heard, and supported.",
  },
  {
    title: "Grulani",
    category: "Brand / Product / Web",
    image: "/assets/grulani-cover.jpeg",
    description: "A contemporary mezcal identity rooted in Oaxacan history, craft, and family reserve rituals.",
  },
];

const services = [
  "AI product strategy",
  "UX research",
  "Interface design",
  "Creative direction",
  "Brand systems",
  "Storytelling",
  "Prototype building",
  "Video and audio",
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
        <a className="brand-mark" href="#top" aria-label="Raul Yslas home">
          <span>RYY</span>
        </a>
        <nav className="nav-links">
          <a href="#work">Work</a>
          <a href="#profile">Profile</a>
          <a href="#process">Process</a>
          <a href="mailto:hola@raulyslas.com">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta">
          <span>Paris / Mexico City / Remote</span>
          <span>Senior UX + AI product designer</span>
        </div>
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="nameplate">Raúl Yslas</p>
            <p className="eyebrow">The designer who builds AI products</p>
            <h1>
              I close the gap between ambitious ideas and products people can
              trust.
            </h1>
          </div>
          <aside className="hero-card" aria-label="Raul Yslas profile summary">
            <img src="/assets/raul-portrait.png" alt="Portrait of Raul Yslas" />
            <div>
              <p>
                Full-stack creative with 20+ years across product, brand,
                advertising, music, video, and strategy.
              </p>
              <p>
                Now focused on AI experiences for healthcare, self-knowledge,
                and product teams that need craft and execution in the same
                person.
              </p>
            </div>
          </aside>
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

      <section className="thesis">
        <div className="section-index">00 / Thesis</div>
        <div>
          <h2>
            Great products are often hidden behind weak explanations, slow
            interfaces, and teams split between strategy, design, and build.
          </h2>
          <p>
            My job is to make the thing legible. I research the human problem,
            shape the product story, design the interface, and prototype enough
            of the experience to prove where it should go next.
          </p>
        </div>
      </section>

      <section className="proof-strip" aria-label="Portfolio proof points">
        <div>
          <strong>20+</strong>
          <span>years in creative industries</span>
        </div>
        <div>
          <strong>NN/g</strong>
          <span>UX certified</span>
        </div>
        <div>
          <strong>AI</strong>
          <span>product strategy and design</span>
        </div>
        <div>
          <strong>ES / EN</strong>
          <span>bilingual working fluency</span>
        </div>
      </section>

      <section className="current-work" id="work">
        <div className="section-heading">
          <span className="section-index">01 / Principal cases</span>
          <h2>Recent product work leads the conversation.</h2>
        </div>
        <div className="case-list">
          {currentCases.map((project) => (
            <article className="case-row" key={project.title}>
              <div className="case-number">{project.label}</div>
              <div>
                <h3>{project.title}</h3>
                <p className="case-kicker">{project.kicker}</p>
              </div>
              <p>{project.body}</p>
              <span>{project.proof}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="archive-work" aria-label="Archived brand and campaign work">
        <div className="archive-heading">
          <span className="section-index">02 / Brand archive</span>
          <h2>
            Brand, campaign, and visual systems show the craft underneath.
          </h2>
        </div>
        <div className="project-grid">
          {archiveProjects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-media">
                <img src={project.image} alt={`${project.title} project visual`} />
              </div>
              <div className="project-copy">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="profile" id="profile">
        <div>
          <span className="section-index">03 / Profile</span>
          <h2>Creative director, UX designer, researcher, builder.</h2>
        </div>
        <div className="profile-copy">
          <p>
            I started in music and advertising, moved through art direction,
            branding, innovation consulting, teaching, UX research, and product
            strategy. That path is the point: I can think through the story,
            design the system, and stay close enough to the build to make the
            idea real.
          </p>
          <p>
            Today I use that range on AI-native product work: translating
            complex systems into interfaces, stories, and prototypes that teams
            can trust enough to move.
          </p>
          <div className="experience-cloud" aria-label="Experience highlights">
            {experience.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="services" aria-label="What Raul Yslas can help with">
        <span className="section-index">04 / What I do</span>
        <div className="service-marquee">
          {services.map((service) => (
            <span key={service}>{service}</span>
          ))}
        </div>
      </section>

      <section className="process" id="process">
        <div className="section-heading">
          <span className="section-index">05 / Process</span>
          <h2>Listen deeply. Shape the system. Build the proof.</h2>
        </div>
        <div className="process-grid">
          <article>
            <span>01</span>
            <h3>Find the real problem</h3>
            <p>
              Research, interviews, product context, business pressure, and the
              story people need to understand in seconds.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Make it legible</h3>
            <p>
              Positioning, product narrative, UX architecture, brand behavior,
              and visual direction that can survive real use.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Prototype the future</h3>
            <p>
              Working flows, interface systems, AI interaction patterns, and
              enough fidelity to test decisions before they become expensive.
            </p>
          </article>
        </div>
      </section>

      <footer className="footer">
        <div>
          <img src="/assets/ryy-signature.svg" alt="Raul Yslas signature" />
          <p>Booking selected AI product and portfolio collaborations.</p>
        </div>
        <a href="mailto:hola@raulyslas.com">hola@raulyslas.com</a>
      </footer>
    </main>
  );
}
