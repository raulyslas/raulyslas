"use client";

import { useEffect, useState } from "react";
import styles from "./monolog.module.css";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "mailto:hola@raulyslas.com" },
];

const proofPoints = [
  {
    value: "0# / 03",
    label: "selected product stories",
  },
  {
    value: "20+",
    label: "years across design, product, brand, advertising, film, and music",
  },
  {
    value: "AI",
    label: "ready product direction and functional proof",
  },
  {
    value: "ES / EN",
    label: "leadership across Mexico, France, and remote teams",
  },
];

const workStories = [
  {
    number: "SS / 03",
    name: "Sanofi",
    theme: "Enterprise AI / Healthcare",
    headline: "GenAI experiences people can trust inside complex systems.",
    body: "Design leadership for regulated healthcare teams where usefulness, adoption, governance, and confidence need to become one clear product experience.",
    proof: "Trust-first AI",
    image: "/assets/elya-cover.jpg",
  },
  {
    number: "SS / 02",
    name: "Iterel",
    theme: "AI venture system / Product build",
    headline: "A strategy, brand, and delivery model for turning ambition into software.",
    body: "A product-led operating system for shaping ideas into working tools, joining business framing, interface design, AI-assisted production, and launch discipline.",
    proof: "Idea to proof",
    image: "/assets/ignicion-cover.jpg",
  },
  {
    number: "SS / 01",
    name: "Cogniself",
    theme: "AI product / Self-knowledge",
    headline: "From assessment logic to a guided experience people can return to.",
    body: "Product strategy, experience design, and prototyping for an AI-guided personal insight product that has to feel clear before it can feel intelligent.",
    proof: "Assessment to guidance",
    image: "/assets/grulani-cover.jpeg",
  },
];

const principles = [
  {
    title: "Listen",
    body: "Read the room, the business, the product logic, and the pressure behind the brief.",
  },
  {
    title: "Frame",
    body: "Turn scattered ambition into a direction the team can share, challenge, and build from.",
  },
  {
    title: "Obsess",
    body: "Push clarity, hierarchy, language, behavior, and visual craft until the product earns trust.",
  },
  {
    title: "Build",
    body: "Stay close enough to implementation to make the idea testable instead of theoretical.",
  },
];

const services = [
  {
    number: "01",
    title: "Product Strategy",
    body: "Define the product logic, user value, decision path, and AI opportunity before teams produce screens.",
  },
  {
    number: "02",
    title: "Experience Design",
    body: "Shape flows, information architecture, interaction systems, interface patterns, and moments of trust.",
  },
  {
    number: "03",
    title: "Brand Strategy",
    body: "Translate the ambition into positioning, language, identity behavior, and a sharper story.",
  },
  {
    number: "04",
    title: "Creative Direction",
    body: "Set the visual standard and composition logic so the product feels considered, not assembled.",
  },
  {
    number: "05",
    title: "Prototype Build",
    body: "Make functional proof with AI-assisted workflows, frontend craft, product copy, and launchable systems.",
  },
  {
    number: "06",
    title: "Team Leadership",
    body: "Lead senior conversations, align stakeholders, mentor designers, and raise the quality of the work.",
  },
];

const process = [
  {
    number: "01",
    title: "Uncover the stakes",
    body: "Start by understanding what the product must change: user behavior, business pressure, trust risk, technical constraint, and cultural signal.",
  },
  {
    number: "02",
    title: "Shape the presence",
    body: "Turn the messy middle into a product narrative, system structure, interaction model, and visual language the team can align around.",
  },
  {
    number: "03",
    title: "Build the proof",
    body: "Move quickly into prototypes, interface systems, and implementation-ready details so the direction can be tested, sold, and shipped.",
  },
];

const archiveProjects = [
  {
    title: "Elya",
    category: "Healthtech / UX / Interface",
    image: "/assets/elya-cover.jpg",
  },
  {
    title: "ACNUR",
    category: "Campaign / Art Direction",
    image: "/assets/acnur-cover.jpg",
  },
  {
    title: "Grulani",
    category: "Brand / Product / Web",
    image: "/assets/grulani-cover.jpeg",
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

const faqs = [
  {
    question: "What kind of teams do you help?",
    answer:
      "Teams with meaningful product ambition, unclear experience direction, and a need for senior design leadership that can still make.",
  },
  {
    question: "Do you only design, or also build?",
    answer:
      "I lead the design direction and stay hands-on with prototypes, interface systems, product copy, AI-assisted implementation, and the details that make the work real.",
  },
  {
    question: "Where does AI fit?",
    answer:
      "AI is treated as product material, not decoration: interaction model, user trust, business value, guardrails, and proof of usefulness.",
  },
];

export default function MonologVersion() {
  const [aboutOpen, setAboutOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-monolog-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(styles.visible);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = aboutOpen || menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [aboutOpen, menuOpen]);

  const closeOverlays = () => {
    setAboutOpen(false);
    setMenuOpen(false);
  };

  return (
    <main className={styles.siteShell} id="top">
      <header className={styles.navbar} aria-label="Monolog version navigation">
        <a className={styles.navbarBrand} href="#top" onClick={closeOverlays}>
          <span>RYY</span>
          <span>Raúl Yslas</span>
        </a>
        <nav className={styles.navbarLinks}>
          <button type="button" onClick={() => setAboutOpen(true)}>
            About
          </button>
          <a href="#work" onClick={closeOverlays}>
            Work
          </a>
          <a href="#process" onClick={closeOverlays}>
            Process
          </a>
          <a href="mailto:hola@raulyslas.com" onClick={closeOverlays}>
            Contact
          </a>
        </nav>
        <button
          className={styles.menuToggle}
          type="button"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span>{menuOpen ? "Close" : "Menu"}</span>
          <span aria-hidden="true">{menuOpen ? "×" : "+"}</span>
        </button>
      </header>

      <div
        className={`${styles.menuOverlay} ${menuOpen ? styles.open : ""}`}
        aria-hidden={!menuOpen}
      >
        <div className={styles.menuPanel}>
          <div className={styles.menuKicker}>Navigation</div>
          <div className={styles.menuList}>
            {navItems.map((item) => (
              <a key={item.label} href={item.href} onClick={closeOverlays}>
                <span>{item.label}</span>
                <span aria-hidden="true">→</span>
              </a>
            ))}
          </div>
          <div className={styles.menuNote}>
            <span>Current focus</span>
            <p>
              Design leadership for AI-ready products that need sharper
              strategy, clearer systems, and working proof.
            </p>
          </div>
        </div>
      </div>

      <button
        className={`${styles.modalBackdrop} ${aboutOpen ? styles.open : ""}`}
        type="button"
        aria-label="Close about panel"
        onClick={() => setAboutOpen(false)}
      />
      <aside
        className={`${styles.aboutModal} ${aboutOpen ? styles.open : ""}`}
        aria-hidden={!aboutOpen}
        aria-label="About Raúl Yslas"
      >
        <div className={styles.aboutModalHead}>
          <span>About</span>
          <button type="button" onClick={() => setAboutOpen(false)}>
            Close
          </button>
        </div>
        <div className={styles.aboutModalBody}>
          <p className={styles.aboutIntro}>
            I am Raúl Yslas, a design lead for teams building products that
            need to be understood, trusted, and shipped.
          </p>
          <p>
            My background crosses advertising, brand, UX, product strategy,
            teaching, music, film, and AI-assisted product building. That range
            is useful when the work needs more than a polished interface.
          </p>
          <div className={styles.principleGrid}>
            {principles.map((principle) => (
              <article key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.body}</p>
              </article>
            ))}
          </div>
          <div className={styles.experienceLine} aria-label="Experience highlights">
            {experience.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </aside>

      <section className={styles.heroSection}>
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy} data-monolog-reveal>
            <p className={styles.eyebrow}>
              For teams whose ambition has outgrown the current experience
            </p>
            <h1>
              I design AI-ready product experiences that finally reflect what
              you can build.
            </h1>
          </div>
          <div className={styles.heroAside} data-monolog-reveal>
            <p>
              Design lead, product strategist, creative director, and builder
              for complex products that need to feel clear before they can feel
              intelligent.
            </p>
            <a href="#work">See selected work</a>
          </div>
        </div>

        <div className={styles.heroBottom}>
          {proofPoints.map((point) => (
            <div key={point.value}>
              <strong>{point.value}</strong>
              <span>{point.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className={styles.worksHome} id="work">
        <div className={styles.worksHeader} data-monolog-reveal>
          <p className={styles.sectionIndex}>01 / Work</p>
          <h2>Success stories for products with real stakes.</h2>
        </div>

        <div className={styles.storyList}>
          {workStories.map((story) => (
            <article className={styles.storyCard} key={story.name} data-monolog-reveal>
              <div className={styles.storyMedia}>
                <img src={story.image} alt={`${story.name} project texture`} />
              </div>
              <div className={styles.storyContent}>
                <div className={styles.storyMeta}>
                  <span>{story.number}</span>
                  <span>{story.theme}</span>
                </div>
                <h3>{story.name}</h3>
                <p>{story.headline}</p>
              </div>
              <div className={styles.storyProof}>
                <strong>{story.proof}</strong>
                <p>{story.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.problemSection} id="about">
        <div className={styles.problemIntro} data-monolog-reveal>
          <p className={styles.sectionIndex}>02 / The problem</p>
          <h2>
            The product is ambitious. The experience has not caught up yet.
          </h2>
        </div>
        <div className={styles.problemCopy} data-monolog-reveal>
          <p>
            Strong teams often know what they are building before they know how
            to make people understand it. Strategy, interface, brand,
            prototype, AI behavior, and technical reality split into different
            conversations.
          </p>
          <p>
            My role is to close that distance: lead the direction, raise the
            craft, align the room, and make enough of the product to prove the
            idea.
          </p>
        </div>
      </section>

      <section className={styles.gapHome} aria-label="Positioning statement">
        <div className={styles.gapSticky}>
          <div className={styles.gapGridLines} aria-hidden="true" />
          <div className={`${styles.gapMedia} ${styles.gapMediaOne}`} aria-hidden="true">
            <img src="/assets/acnur-cover.jpg" alt="" />
          </div>
          <div className={`${styles.gapMedia} ${styles.gapMediaTwo}`} aria-hidden="true">
            <img src="/assets/grulani-cover.jpeg" alt="" />
          </div>
          <div className={`${styles.gapMedia} ${styles.gapMediaThree}`} aria-hidden="true">
            <img src="/assets/elya-cover.jpg" alt="" />
          </div>
          <div className={styles.gapCenter} data-monolog-reveal>
            <span>I close</span>
            <span>that gap</span>
            <p>
              Between ambition and clarity. Between design and build. Between
              what the product could become and what people can understand now.
            </p>
          </div>
        </div>
      </section>

      <section className={styles.servicesHome} id="services">
        <div className={styles.servicesHeading} data-monolog-reveal>
          <p className={styles.sectionIndex}>03 / Services</p>
          <h2>What I help teams shape, sharpen, and build.</h2>
        </div>
        <div className={styles.serviceList}>
          {services.map((service) => (
            <article key={service.title} data-monolog-reveal>
              <span>{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.processHome} id="process">
        <div className={styles.processHeading} data-monolog-reveal>
          <p className={styles.sectionIndex}>04 / Process</p>
          <h2>From hidden stakes to working proof.</h2>
        </div>
        <div className={styles.processList}>
          {process.map((step) => (
            <article key={step.title} data-monolog-reveal>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.archiveHome} aria-label="Selected archive">
        <div className={styles.archiveHeading} data-monolog-reveal>
          <p className={styles.sectionIndex}>05 / Archive</p>
          <h2>Earlier work across product, brand, and campaigns.</h2>
        </div>
        <div className={styles.archiveGrid}>
          {archiveProjects.map((project) => (
            <article key={project.title} data-monolog-reveal>
              <img src={project.image} alt={`${project.title} visual`} />
              <div>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.faqHome} aria-label="Frequently asked questions">
        <div className={styles.faqHeading} data-monolog-reveal>
          <p className={styles.sectionIndex}>06 / FAQ</p>
          <h2>Useful before we talk.</h2>
        </div>
        <div className={styles.faqList}>
          {faqs.map((faq, index) => (
            <details key={faq.question} open={index === 0} data-monolog-reveal>
              <summary>
                <span>{faq.question}</span>
                <span aria-hidden="true">+</span>
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className={styles.ctaHome}>
        <div className={styles.ctaMedia} aria-hidden="true">
          <img src="/assets/ignicion-cover.jpg" alt="" />
        </div>
        <div className={styles.ctaContent} data-monolog-reveal>
          <p className={styles.sectionIndex}>07 / Contact</p>
          <h2>
            <span>Let’s build</span>
            <span>a product</span>
            <span>that people</span>
            <span>trust</span>
          </h2>
          <a href="mailto:hola@raulyslas.com">Tell me what you are building</a>
        </div>
      </section>

      <footer className={styles.footer}>
        <div>
          <span>Raúl Yslas</span>
          <span>Design Lead / AI-ready products</span>
        </div>
        <a href="/">Back to current version</a>
      </footer>
    </main>
  );
}
