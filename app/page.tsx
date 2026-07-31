"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const navItems = [
  { label: "Work", href: "#projects" },
  { label: "Approach", href: "#method" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const manifesto = [
  "AI-ready products are not made by adding intelligence at the end. They need a clear operating model: what the system knows, what the person controls, where trust is earned, and how the interface explains itself.",
  "I work where the brief is still moving. Research, product strategy, narrative, interaction, brand behavior, and code become one connected process for turning ambiguity into decisions.",
  "The output is not just a polished artifact. It is a product state that teams can discuss, test, ship, and evolve.",
];

const opportunityPaths = [
  {
    label: "For product teams",
    title: "A senior partner for the difficult middle.",
    body: "Bring me in when an AI or digital product needs sharper direction, a clearer experience system, or a working proof that can align the room.",
    link: "Discuss a freelance mission",
    href: "mailto:hola@raulyslas.com?subject=Freelance%20product%20design%20mission",
  },
  {
    label: "For hiring teams",
    title: "Design leadership that stays close to the work.",
    body: "I’m interested in senior product design and design leadership roles where strategy, emerging technology, and hands-on product craft genuinely meet.",
    link: "Talk about a role",
    href: "mailto:hola@raulyslas.com?subject=Senior%20product%20design%20role",
  },
];

const projects = [
  {
    number: "01",
    title: "Sanofi",
    type: "Enterprise AI / Healthcare",
    description:
      "GenAI product experience work inside a regulated healthcare context. The challenge is not making AI look impressive; it is making the system understandable, useful, governed, and trusted by people with real responsibilities.",
    signal: "Trust-first AI",
    image: "/assets/elya-cover.jpg",
  },
  {
    number: "02",
    title: "Iterel",
    type: "AI venture system / Product build",
    description:
      "A product-led operating system for turning ambitious ideas into working software. Strategy, brand, interface, and AI-assisted delivery are connected from the beginning so the first proof can carry the idea.",
    signal: "Idea to working product",
    image: "/assets/ignicion-cover.jpg",
  },
  {
    number: "03",
    title: "Cogniself",
    type: "AI product / Self-knowledge",
    description:
      "An AI-guided personal insight experience where assessment logic, model output, interaction design, and tone have to work together before the product can feel credible.",
    signal: "Assessment to guidance",
    image: "/assets/grulani-cover.jpeg",
  },
  {
    number: "04",
    title: "Elya",
    type: "Digital healthcare / Product redesign",
    description:
      "A patient experience redesigned around the moment someone needs care. Material 3 Expressive brings clarity, warmth, and confidence to discovery, doctor selection, and appointment booking.",
    signal: "Healthcare made reachable",
    image: "/assets/elya-cover.jpg",
    href: "/elya",
  },
];

const method = [
  {
    title: "Product Strategy",
    body: "Frame what the product should become, where AI creates value, and what decisions the team needs to share.",
  },
  {
    title: "Experience Systems",
    body: "Design flows, information architecture, interaction behavior, and interface patterns that stay coherent as the product grows.",
  },
  {
    title: "Brand Behavior",
    body: "Translate ambition into a product voice, visual logic, and narrative that makes the work legible to the right people.",
  },
  {
    title: "Prototype Build",
    body: "Create functional proof with code, AI-assisted workflows, product copy, and implementation-ready detail.",
  },
  {
    title: "Design Leadership",
    body: "Lead senior rooms, align messy stakeholders, mentor designers, and raise the quality bar without losing momentum.",
  },
];

const proofRows = [
  {
    project: "Sanofi",
    organization: "Healthcare",
    recognition: "Enterprise GenAI product experience",
    year: "Now",
  },
  {
    project: "20+ years",
    organization: "Design practice",
    recognition: "Product, research, brand, film, music, code",
    year: "Active",
  },
  {
    project: "Global brands",
    organization: "Agency & consulting",
    recognition: "Nike, Coca-Cola, Burger King, Domino’s",
    year: "Earlier",
  },
  {
    project: "20+ countries",
    organization: "Creative practice",
    recognition: "Live performance and cross-cultural audiences",
    year: "Foundation",
  },
];

const foundations = [
  {
    period: "2013 — Consultancy",
    title: "Impactadora",
    role: "Co-founder / Design & Innovation",
    body: "Co-founded a boutique consultancy helping entrepreneurs and organisations use design thinking, research, and creativity to solve business and product challenges. It built my foundation in problem framing, user research, business development, and strategic design.",
    signal: "Human needs ↔ business goals",
  },
  {
    period: "Agency years",
    title: "Flock",
    role: "Creative Art Director",
    body: "Developed communication concepts, innovation proposals, visual direction, and campaign executions for brands including Nike, Coca-Cola, Burger King, and Domino’s. The work trained me to turn strategic pressure into relevant, well-crafted creative solutions.",
    signal: "Strategy ↔ execution",
  },
  {
    period: "Early creative practice",
    title: "Music",
    role: "Producer / Live artist",
    body: "Produced electronic music for different labels and performed in more than 20 countries, developing an early foundation in creative production, audience experience, and cross-cultural communication.",
    signal: "Ideas ↔ audiences",
  },
];

function formatClock(timeZone: string, label: string) {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  });

  return `${label} ${formatter.format(new Date())}`;
}

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [clocks, setClocks] = useState({
    paris: "PAR(FR) --:--",
    mexico: "MEX(MX) --:--",
  });

  useEffect(() => {
    const updateClocks = () => {
      setClocks({
        paris: formatClock("Europe/Paris", "PAR(FR)"),
        mexico: formatClock("America/Mexico_City", "MEX(MX)"),
      });
    };

    updateClocks();
    const interval = window.setInterval(updateClocks, 30_000);

    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    revealItems.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");

    if (!canvas || !context) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const points = Array.from({ length: 70 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.0009,
      vy: (Math.random() - 0.5) * 0.0009,
      phase: index * 0.37,
    }));

    let animationFrame = 0;
    let time = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * pixelRatio);
      canvas.height = Math.floor(rect.height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    };

    const draw = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;

      context.clearRect(0, 0, width, height);
      context.fillStyle = "#050505";
      context.fillRect(0, 0, width, height);

      context.strokeStyle = "rgba(253, 253, 253, 0.06)";
      context.lineWidth = 1;
      for (let column = 1; column < 12; column += 1) {
        const x = (width / 12) * column;
        context.beginPath();
        context.moveTo(x, 0);
        context.lineTo(x, height);
        context.stroke();
      }

      context.strokeStyle = "rgba(0, 0, 255, 0.32)";
      context.lineWidth = 1;
      points.forEach((point, index) => {
        const x = point.x * width;
        const y = point.y * height;
        const next = points[(index + 13) % points.length];
        const nextX = next.x * width;
        const nextY = next.y * height;
        const distance = Math.hypot(nextX - x, nextY - y);

        if (distance < width * 0.24) {
          context.globalAlpha = 1 - distance / (width * 0.24);
          context.beginPath();
          context.moveTo(x, y);
          context.lineTo(nextX, nextY);
          context.stroke();
        }
      });

      context.globalAlpha = 1;
      points.forEach((point, index) => {
        const pulse = Math.sin(time * 0.02 + point.phase) * 0.5 + 0.5;
        context.fillStyle = index % 9 === 0 ? "#0000ff" : "#cecece";
        context.fillRect(
          point.x * width,
          point.y * height,
          2 + pulse * 4,
          2 + pulse * 4,
        );

        if (!prefersReducedMotion) {
          point.x += point.vx;
          point.y += point.vy;

          if (point.x < 0 || point.x > 1) point.vx *= -1;
          if (point.y < 0 || point.y > 1) point.vy *= -1;
        }
      });

      context.fillStyle = "#0000ff";
      context.font =
        "16px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
      context.fillText("SYSTEM STATE / PRODUCT DESIGN LEAD / AI", 18, 34);
      context.fillStyle = "rgba(253, 253, 253, 0.7)";
      context.fillText("AMBIGUITY -> DIRECTION -> EXPERIENCE -> PROOF", 18, 58);

      if (!prefersReducedMotion) {
        time += 1;
        animationFrame = window.requestAnimationFrame(draw);
      }
    };

    resize();
    draw();
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <>
      <header className="studio-header" aria-label="Primary navigation">
        <nav className="studio-nav">
          <a className="button-hover studio-logo" href="#top">
            Raúl Yslas
          </a>
          <span>{clocks.paris}</span>
          <span>{clocks.mexico}</span>
          <ul>
            {navItems.map((item) => (
              <li key={item.label}>
                <a className="button-hover" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="studio-page" id="top">
        <section className="reel-hero" aria-label="Raúl Yslas homepage">
          <div className="reel-frame">
            <canvas ref={canvasRef} aria-hidden="true" />
            <div className="reel-scan" aria-hidden="true" />
            <div className="reel-specs" aria-hidden="true">
              <span>Product Design Lead</span>
              <span>AI / Strategy / Experience</span>
              <span>Paris + Remote</span>
            </div>
          </div>

          <div className="printer-word" aria-label="Raúl Yslas">
            <span>RAUL</span>
            <span>YSLAS</span>
          </div>

          <h1 className="hero-title" data-reveal>
            <span>Product Design Lead</span>
            <span>For Complex AI Systems</span>
            <span>Strategy → Trusted Experience → Shipped Proof</span>
          </h1>
        </section>

        <section className="positioning-section" id="about">
          <div className="positioning-lead" data-reveal>
            <p className="section-label">Open to the right next chapter</p>
            <h2>
              I help teams turn complex AI and product challenges into clear,
              trusted, shippable experiences.
            </h2>
            <p>
              Based in Paris, working internationally in English and Spanish.
              Available for selected freelance missions and senior product
              design opportunities.
            </p>
          </div>

          <div className="opportunity-grid">
            {opportunityPaths.map((path) => (
              <article key={path.label} data-reveal>
                <p>{path.label}</p>
                <h3>{path.title}</h3>
                <div>
                  <span>{path.body}</span>
                  <a className="button-hover" href={path.href}>
                    {path.link} ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="manifesto-section">
          <div className="manifesto-heading" data-reveal>
            <p className="section-label">How I work</p>
            <h2>
              AI-ready product design is not a look. It is a way of operating.
            </h2>
            <a className="button-hover" href="#projects">
              Read the proof
            </a>
          </div>

          <div className="manifesto-text" data-reveal>
            {manifesto.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <section className="interrupt-section" data-reveal>
          <p>From uncertainty to something people can use</p>
          <h2>Make the complex clear. Make the idea real.</h2>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-topline" data-reveal>
            <h2>Selected Projects</h2>
            <a className="button-hover" href="mailto:hola@raulyslas.com">
              Start one
            </a>
          </div>

          <div className="projects-intro" data-reveal>
            <p>
              Selected work at the intersection of product strategy, AI
              behavior, experience systems, interface craft, and
              implementation.
            </p>
          </div>

          <div className="project-list">
            {projects.map((project) => (
              <article className="project-row" key={project.title} data-reveal>
                <span className="project-number">({project.number})</span>
                <div className="project-title">
                  <p>{project.type}</p>
                  <h3>
                    {"href" in project ? (
                      <Link className="button-hover" href={project.href}>
                        {project.title} ↗
                      </Link>
                    ) : (
                      project.title
                    )}
                  </h3>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-media">
                  <img src={project.image} alt={`${project.title} project`} />
                  <span>{project.signal}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="care-section" data-reveal>
          <h2>Senior judgment. Hands-on craft. No gap between the two.</h2>
        </section>

        <section className="proof-section" aria-label="Proof and signals">
          <div className="section-topline" data-reveal>
            <h2>Range & Signals</h2>
            <span>What I bring</span>
          </div>

          <div className="proof-table" data-reveal>
            <div className="proof-row proof-head">
              <span>Project</span>
              <span>Organization</span>
              <span>Signal</span>
              <span>Year</span>
            </div>
            {proofRows.map((row) => (
              <div className="proof-row" key={`${row.project}-${row.year}`}>
                <span>{row.project}</span>
                <span>{row.organization}</span>
                <span>{row.recognition}</span>
                <span>{row.year}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="method-section" id="method">
          <div className="method-heading" data-reveal>
            <p className="section-label">Method</p>
            <h2>Computational thinking, senior design judgment, hands-on build.</h2>
          </div>

          <div className="method-map">
            {method.map((item) => (
              <article key={item.title} data-reveal>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="section-topline" data-reveal>
            <h2>Built Across Disciplines</h2>
            <span>Career foundations</span>
          </div>

          <div className="experience-intro" data-reveal>
            <p>
              Product design is where my experience converges—not where it
              started. Research, business, art direction, performance, and
              production all shape how I understand people and move ideas
              toward reality.
            </p>
          </div>

          <div className="experience-list">
            {foundations.map((item, index) => (
              <article key={item.title} data-reveal>
                <span className="experience-index">0{index + 1}</span>
                <div className="experience-title">
                  <p>{item.period}</p>
                  <h3>{item.title}</h3>
                  <span>{item.role}</span>
                </div>
                <p className="experience-body">{item.body}</p>
                <span className="experience-signal">{item.signal}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contact">
          <p className="section-label" data-reveal>
            Selected freelance missions / Senior roles
          </p>
          <h2 data-reveal>Bring me the difficult middle.</h2>
          <div className="contact-lower" data-reveal>
            <p>
              If you are shaping an ambitious product, untangling an AI
              experience, or looking for a design lead who can connect strategy
              to shipped work, let’s talk.
            </p>
            <div>
              <a
                className="contact-primary"
                href="mailto:hola@raulyslas.com?subject=Let%E2%80%99s%20work%20together"
              >
                Start a conversation ↗
              </a>
              <a
                className="button-hover"
                href="https://www.linkedin.com/in/raulyslas"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>

        <footer className="studio-footer">
          <div>
            <a className="button-hover" href="#top">
              Raúl Yslas
            </a>
            <span>Product Design Lead / AI-ready products</span>
          </div>
          <ul>
            <li>
              <a className="button-hover" href="mailto:hola@raulyslas.com">
                hola@raulyslas.com
              </a>
            </li>
            <li>
              <a className="button-hover" href="https://www.linkedin.com/in/raulyslas">
                LinkedIn
              </a>
            </li>
          </ul>
        </footer>
      </main>
    </>
  );
}
