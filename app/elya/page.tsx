import type { Metadata } from "next";
import Image from "next/image";
import ElyaPrototype from "./ElyaPrototype";
import styles from "./elya.module.css";

export const metadata: Metadata = {
  title: "Elya — Redesigning healthcare access | Raúl Yslas",
  description:
    "Research, strategy, brand and product design for Elya: a simpler, more human way to access at-home and online healthcare.",
};

const services = [
  "UX research",
  "Product strategy",
  "Information architecture",
  "UX & UI design",
  "Branding",
  "Interaction design",
  "Motion design",
  "Digital marketing",
];

const researchGoals = [
  "Understand how people currently find and book medical attention.",
  "Identify the delays, trust barriers and information gaps in that process.",
  "Test whether telemedicine and at-home visits felt desirable and credible.",
  "Define the habits, motivations and concerns of Elya’s core user.",
];

const productAreas = [
  {
    number: "01",
    title: "Access",
    items: ["Register", "Log in", "Profile"],
  },
  {
    number: "02",
    title: "Find care",
    items: ["At-home visit", "Online visit", "Date & time", "Confirmation"],
  },
  {
    number: "03",
    title: "Care relationship",
    items: ["Doctor profile", "Secure messages", "Follow-up"],
  },
  {
    number: "04",
    title: "Treatment",
    items: ["Diagnosis", "Prescription", "Medication", "Progress"],
  },
  {
    number: "05",
    title: "Account",
    items: ["Visit history", "Payment", "Help", "S.O.S."],
  },
];

const materialPrinciples = [
  {
    title: "Recognisably Elya",
    body: "Cyan, deep blue, warm yellow, generous white space and the original soft dimensional treatment remain the visual foundation.",
  },
  {
    title: "Material, not generic",
    body: "Material 3 supplies behaviour—state layers, focus, elevation, shape and component logic—without replacing the brand with default styling.",
  },
  {
    title: "Trust through clarity",
    body: "Persistent labels, legible contrast, understandable status and one primary decision per view reduce anxiety in a high-stakes journey.",
  },
];

export default function ElyaCaseStudy() {
  return (
    <main className={styles.casePage}>
      <header className={styles.caseHeader}>
        <a href="/" aria-label="Back to Raúl Yslas portfolio">
          RY/Y
        </a>
        <span>Elya / Product case</span>
        <a href="#prototype">Interactive prototype ↘</a>
      </header>

      <section className={styles.hero} aria-labelledby="case-title">
        <Image
          alt="Elya healthcare application being used on a phone"
          className={styles.heroImage}
          fill
          priority
          sizes="100vw"
          src="/assets/elya/cover.jpg"
          unoptimized
        />
        <div className={styles.heroShade} />
        <div className={styles.heroTopline}>
          <p>Research / Strategy / Brand / Product</p>
          <p>Healthcare · Mexico</p>
        </div>
        <div className={styles.heroTitle}>
          <p>Elya</p>
          <h1 id="case-title">Redesigning healthcare access.</h1>
          <span>From refining the idea to a development-ready product.</span>
        </div>
      </section>

      <section className={styles.mission} aria-labelledby="mission-title">
        <div className={styles.sectionLabel}>The mission</div>
        <div className={styles.missionCopy}>
          <h2 id="mission-title">
            Care that is available, understandable and human.
          </h2>
          <p>
            Elya’s mission is to facilitate access to healthcare through a
            simple and enjoyable experience: delivering peace of mind through a
            constant connection between doctor and patient, and promoting a
            preventative approach to medicine.
          </p>
          <p>
            The service combines at-home visits and telemedicine at an
            affordable rate, including treatment follow-ups and the information
            a patient needs after speaking with a doctor.
          </p>
        </div>
      </section>

      <section className={styles.roleSection}>
        <div className={styles.roleStatement}>
          <span>My role</span>
          <p>
            I helped turn the team’s vision into a brand, a tangible product and
            an end-to-end experience—from early research and business-model
            exercises to a user-tested, high-fidelity deliverable ready for
            development.
          </p>
        </div>
        <div className={styles.services}>
          <span>Services delivered</span>
          <ul>
            {services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>
      </section>

      <nav className={styles.processRail} aria-label="Elya design process">
        {["Research", "Architecture", "Wireframing", "Testing", "Hi-fi"].map(
          (step, index) => (
            <a href={`#process-${index + 1}`} key={step}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              {step}
            </a>
          ),
        )}
      </nav>

      <section
        className={`${styles.processSection} ${styles.researchSection}`}
        id="process-1"
      >
        <div className={styles.processNumber}>01</div>
        <div className={styles.processHeading}>
          <span>Research</span>
          <h2>Start with how people actually seek care.</h2>
        </div>
        <div className={styles.researchIntro}>
          <p>
            I began with desk and competitive research, followed by a survey of
            around 120 people. The findings shaped a proto-persona and the
            interview guide for 20 discovery conversations about access, trust,
            digital habits and the proof of concept.
          </p>
        </div>
        <div className={styles.metricGrid}>
          <article>
            <strong>120</strong>
            <span>Survey participants</span>
          </article>
          <article>
            <strong>20</strong>
            <span>Discovery interviews</span>
          </article>
          <article>
            <strong>06</strong>
            <span>Concept-proof sessions</span>
          </article>
          <article>
            <strong>20</strong>
            <span>Usability sessions</span>
          </article>
        </div>
        <div className={styles.researchGoals}>
          <span>Research goals</span>
          <ol>
            {researchGoals.map((goal, index) => (
              <li key={goal}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {goal}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className={styles.personaSection} aria-labelledby="persona-title">
        <div className={styles.personaImage}>
          <Image
            alt="Tanya, the representative Elya user persona"
            fill
            sizes="(max-width: 800px) 100vw, 42vw"
            src="/assets/elya/user-persona.jpg"
            unoptimized
          />
        </div>
        <div className={styles.personaCopy}>
          <span>User persona</span>
          <h2 id="persona-title">Tanya, 32.</h2>
          <p className={styles.personaMeta}>
            Brand manager · Mexico City · Time-poor · Digitally confident
          </p>
          <p>
            Tanya uses technology to make daily life more practical. She seeks
            professional help as soon as something feels out of balance, but
            long delays and impersonal consultations often push her toward
            searching online, self-medicating or simply waiting.
          </p>
          <dl className={styles.personaNeeds}>
            <div>
              <dt>Objective</dt>
              <dd>Get professional attention without losing momentum.</dd>
            </div>
            <div>
              <dt>Need</dt>
              <dd>Fast access and enough information to feel reassured.</dd>
            </div>
            <div>
              <dt>Frustration</dt>
              <dd>Slow booking, high prices and cold, abbreviated care.</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className={styles.insightSection} aria-labelledby="insight-title">
        <div className={styles.sectionLabel}>A pivotal insight</div>
        <div className={styles.insightCopy}>
          <h2 id="insight-title">
            Access was only half the problem. People also needed peace of mind.
          </h2>
          <blockquote>
            “Consultations tend to be cold, short and impersonal. You leave
            without really understanding your condition, with a prescription
            full of medicines you know little about—and no chance to ask the
            questions that come later.”
            <cite>Mariana M. · 35</cite>
          </blockquote>
        </div>
        <div className={styles.insightOutcome}>
          <span>Design response</span>
          <ul>
            <li>Warm, empathetic consultation standards.</li>
            <li>Clear information about the condition and treatment.</li>
            <li>Medication support and progress tracking.</li>
            <li>Routine follow-up and continued access to the doctor.</li>
          </ul>
        </div>
      </section>

      <section className={styles.architectureSection} id="process-2">
        <div className={styles.processNumber}>02</div>
        <div className={styles.processHeading}>
          <span>Information architecture</span>
          <h2>Organise the service around a continuing care relationship.</h2>
        </div>
        <p className={styles.architectureIntro}>
          Research insights became an initial information architecture. Card
          sorting with the team and prospective patients helped establish the
          most logical way to move from access, to consultation, to treatment
          and follow-up.
        </p>
        <div className={styles.architectureMap}>
          <div className={styles.architectureRoot}>
            <span className={styles.brandDots} aria-hidden="true" />
            <strong>Elya</strong>
            <small>Patient experience</small>
          </div>
          <div className={styles.architectureBranches}>
            {productAreas.map((area) => (
              <article key={area.number}>
                <span>{area.number}</span>
                <h3>{area.title}</h3>
                <ul>
                  {area.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.wireframeSection} id="process-3">
        <div className={styles.wireframeCopy}>
          <div className={styles.processNumber}>03</div>
          <div className={styles.processHeading}>
            <span>Wireframing & prototyping</span>
            <h2>Draw the service before decorating the interface.</h2>
          </div>
          <p>
            I first mapped the architecture by hand with the team, then moved
            into mid-fidelity screens for six concept-proof sessions. The
            sequence below shows the same booking decision progressing from a
            sketch to a testable structure and then to the original visual
            design.
          </p>
        </div>
        <div className={styles.wireframeImage}>
          <Image
            alt="Elya booking screen evolving from hand sketch to wireframe and final interface"
            fill
            sizes="100vw"
            src="/assets/elya/wireframing.jpg"
            unoptimized
          />
        </div>
      </section>

      <section className={styles.testingSection} id="process-4">
        <div className={styles.processNumber}>04</div>
        <div className={styles.processHeading}>
          <span>User testing & iteration</span>
          <h2>People wanted the soonest useful appointment—not a calendar.</h2>
        </div>
        <blockquote>
          “I would want an appointment for today or tomorrow, not for the next
          month or during the year.”
          <cite>Rebeca M. · 29</cite>
        </blockquote>
        <p>
          A full-month date picker reflected the system, not the patient’s
          urgency. The final flow presents available times for today and the
          coming week first, while keeping the complete calendar available as a
          secondary path.
        </p>
        <div className={styles.iterationPair}>
          <figure>
            <Image
              alt="First Elya date picker design using a full calendar"
              height={674}
              src="/assets/elya/iteration-before.png"
              unoptimized
              width={621}
            />
            <figcaption>First version / calendar first</figcaption>
          </figure>
          <figure>
            <Image
              alt="Iterated Elya date picker prioritising today and the next available dates"
              height={674}
              src="/assets/elya/iteration-after.png"
              unoptimized
              width={621}
            />
            <figcaption>Tested iteration / availability first</figcaption>
          </figure>
        </div>
      </section>

      <section className={styles.hifiSection} id="process-5">
        <div className={styles.processNumber}>05</div>
        <div className={styles.processHeading}>
          <span>Hi-fi & system</span>
          <h2>Keep the visual harmony. Strengthen the interaction grammar.</h2>
        </div>
        <p className={styles.hifiIntro}>
          The refreshed system keeps the original soft depth, luminous cyan,
          deep healthcare blue and warm yellow. Material 3 adds a consistent
          component model, clearer states and accessible behaviour without
          flattening Elya into a generic app.
        </p>
        <div className={styles.materialPrinciples}>
          {materialPrinciples.map((principle, index) => (
            <article key={principle.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
        <div className={styles.originalSystemImage}>
          <Image
            alt="The original Elya application interface system"
            fill
            sizes="100vw"
            src="/assets/elya/app-system.jpg"
            unoptimized
          />
        </div>
      </section>

      <section className={styles.prototypeSection} id="prototype">
        <div className={styles.prototypeIntro}>
          <span>Focused reconstruction / Screen 01</span>
          <h2>The original Elya screen, rebuilt—not reinterpreted.</h2>
          <p>
            This first screen establishes the standard for the rest of the
            product. Its original composition, proportions, colour and soft
            dimensional treatment remain intact. Google Material 3 provides the
            interaction model, accessible states and readable typography.
          </p>
        </div>
        <ElyaPrototype />
      </section>

      <section className={styles.brandSection} aria-labelledby="brand-title">
        <div className={styles.brandIntro}>
          <span>The brand</span>
          <h2 id="brand-title">A name that feels like someone is there.</h2>
          <p>
            Elya is a female name derived from “Elysium”—the Greek vision of a
            place where everyone is happy and healthy. The idea was to
            personify care: a brand that listens, accompanies and helps people
            feel healthier.
          </p>
        </div>
        <div className={styles.brandLogoStage}>
          <div className={styles.brandLogo}>
            <span className={styles.brandDots} aria-hidden="true" />
            <strong>elya</strong>
          </div>
          <p>Healthcare. Wherever you are.</p>
        </div>
      </section>

      <section className={styles.identitySection}>
        <div className={styles.identityCopy}>
          <span>Identity</span>
          <h2>Serious, yet fresh.</h2>
          <p>
            Early colourful directions tested poorly. Feedback moved the
            identity toward a more sober blue foundation while keeping its
            freshness through dimensional surfaces, high contrast, friendly
            illustration and a personal tone of voice.
          </p>
          <div className={styles.palette} aria-label="Elya brand palette">
            <span style={{ background: "#0fc6dc" }}>Cyan</span>
            <span style={{ background: "#2f5d75" }}>Blue</span>
            <span style={{ background: "#ffd665" }}>Yellow</span>
            <span style={{ background: "#f1f6f8" }}>Mist</span>
          </div>
        </div>
        <div className={styles.marketingImage}>
          <Image
            alt="Elya campaign illustrating at-home and online medical care"
            fill
            sizes="(max-width: 900px) 100vw, 60vw"
            src="/assets/elya/marketing.jpg"
            unoptimized
          />
        </div>
      </section>

      <section className={styles.touchpointsSection}>
        <div className={styles.touchpointsCopy}>
          <span>Points of contact</span>
          <h2>From product promise to first real users.</h2>
          <p>
            Research identified the messages that resonated most with potential
            patients. Those findings shaped the landing page and a campaign for
            Google and Facebook—first to test pricing, then to recruit the first
            beta users.
          </p>
        </div>
        <div className={styles.websitePreview}>
          <Image
            alt="Original Elya marketing website"
            height={2048}
            src="/assets/elya/website.jpg"
            unoptimized
            width={901}
          />
        </div>
      </section>

      <section className={styles.outcomeSection}>
        <p>Elya</p>
        <h2>
          A complete healthcare proposition—researched, structured, tested,
          branded and made tangible.
        </h2>
        <a href="/">Next project / Selected work →</a>
      </section>

      <footer className={styles.caseFooter}>
        <span>Raúl Yslas / Product design</span>
        <a href="/">Back to portfolio ↑</a>
      </footer>
    </main>
  );
}
