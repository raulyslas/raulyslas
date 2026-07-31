import type { Metadata } from "next";
import Link from "next/link";
import styles from "./elya.module.css";

export const metadata: Metadata = {
  title: "Elya — Healthcare, made reachable | Raúl Yslas",
  description:
    "A Material 3 Expressive redesign of Elya, a digital healthcare product that helps patients find, book, and manage care with confidence.",
};

const principles = [
  {
    number: "01",
    title: "Speak human",
    body: "Replace medical-system language with clear choices based on what the patient needs right now.",
  },
  {
    number: "02",
    title: "Show the next step",
    body: "Make every screen resolve uncertainty and reveal one confident action at a time.",
  },
  {
    number: "03",
    title: "Express, then reassure",
    body: "Use shape, color, and scale to feel warm and distinctive without losing clinical trust.",
  },
];

function StatusBar() {
  return (
    <div className={styles.statusBar} aria-hidden="true">
      <span>9:41</span>
      <span className={styles.statusSignals}>● ◒ ▰</span>
    </div>
  );
}

function BottomNav({ active }: { active: "home" | "explore" }) {
  const items = [
    ["home", "⌂", "Home"],
    ["explore", "⌕", "Explore"],
    ["visits", "▦", "Visits"],
    ["profile", "○", "Profile"],
  ] as const;

  return (
    <div className={styles.bottomNav} aria-label="App navigation">
      {items.map(([key, icon, label]) => (
        <div className={key === active ? styles.navActive : ""} key={key}>
          <b>{icon}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function Phone({
  children,
  label,
  className = "",
}: {
  children: React.ReactNode;
  label: string;
  className?: string;
}) {
  return (
    <div className={`${styles.phone} ${className}`} aria-label={label}>
      <div className={styles.phoneScreen}>{children}</div>
    </div>
  );
}

function BrandMark() {
  return <span className={styles.brandMark} aria-hidden="true" />;
}

function WelcomeScreen() {
  return (
    <Phone label="Elya welcome screen" className={styles.welcomePhone}>
      <StatusBar />
      <div className={styles.welcomeContent}>
        <div className={styles.appBrand}>
          <BrandMark />
          <span>elya</span>
        </div>
        <div className={styles.welcomeArt} aria-hidden="true">
          <span className={styles.blobPrimary} />
          <span className={styles.blobYellow} />
          <span className={styles.blobCoral} />
        </div>
        <h3>
          Care, closer
          <br />
          to you.
        </h3>
        <p>
          Talk to trusted doctors, book visits, and keep your health moving
          without the friction.
        </p>
        <div className={styles.primaryButton}>Get started</div>
        <span className={styles.textButton}>I already have an account</span>
      </div>
    </Phone>
  );
}

function HomeScreen() {
  return (
    <Phone label="Elya personal home screen">
      <StatusBar />
      <div className={styles.appContent}>
        <div className={styles.screenTopline}>
          <div>
            <p className={styles.appEyebrow}>Good morning</p>
            <h3>Sofía</h3>
          </div>
          <div className={styles.avatar}>SO</div>
        </div>
        <div className={styles.searchField}>
          <b>⌕</b>
          <span>Search doctors, symptoms…</span>
        </div>
        <div className={styles.checkinCard}>
          <h4>How are you feeling today?</h4>
          <p>Tell us what’s going on and we’ll guide you.</p>
          <span className={styles.smallButton}>Start a check-in</span>
          <span className={styles.cardOrbit} aria-hidden="true" />
        </div>
        <div className={styles.sectionLabel}>
          <h4>Coming up</h4>
          <span>See all</span>
        </div>
        <div className={styles.appointmentCard}>
          <div className={styles.dateBlock}>
            24<small>APR</small>
          </div>
          <div>
            <strong>Dra. Valeria Ortiz</strong>
            <p>General medicine · 10:30</p>
          </div>
          <b>›</b>
        </div>
        <div className={styles.sectionLabel}>
          <h4>Quick actions</h4>
        </div>
        <div className={styles.quickGrid}>
          <div>
            <span>✚</span>
            <strong>Book a visit</strong>
            <small>In-person or online</small>
          </div>
          <div>
            <span>▤</span>
            <strong>My results</strong>
            <small>Labs and documents</small>
          </div>
        </div>
      </div>
      <BottomNav active="home" />
    </Phone>
  );
}

function CareScreen() {
  return (
    <Phone label="Elya care discovery screen">
      <StatusBar />
      <div className={styles.appContent}>
        <div className={styles.screenTopline}>
          <div>
            <p className={styles.appEyebrow}>Find care</p>
            <h3>
              What do you
              <br />
              need today?
            </h3>
          </div>
          <div className={styles.iconButton}>⌕</div>
        </div>
        <div className={styles.chips}>
          <span className={styles.chipActive}>Feeling unwell</span>
          <span>Routine care</span>
          <span>A prescription</span>
          <span>Lab tests</span>
        </div>
        <div className={styles.careGrid}>
          <div className={styles.careCard}>
            <b>◌</b>
            <strong>Talk now</strong>
            <small>A doctor in about 8 min</small>
          </div>
          <div className={styles.careCard}>
            <b>⌖</b>
            <strong>Visit nearby</strong>
            <small>Clinics around you</small>
          </div>
          <div className={styles.careGuide}>
            <strong>Not sure where to start?</strong>
            <small>
              Answer a few simple questions and Elya will suggest the right
              care path.
            </small>
            <b>→</b>
          </div>
        </div>
        <div className={styles.sectionLabel}>
          <h4>Popular specialties</h4>
          <span>View all</span>
        </div>
        <div className={styles.specialtyCard}>
          <div>♡</div>
          <span>
            <strong>General medicine</strong>
            <small>Everyday health concerns</small>
          </span>
          <b>›</b>
        </div>
      </div>
      <BottomNav active="explore" />
    </Phone>
  );
}

function DoctorScreen() {
  return (
    <Phone label="Elya doctor profile and appointment booking screen">
      <StatusBar />
      <div className={styles.doctorHero}>
        <span className={styles.backButton}>‹</span>
        <span className={styles.doctorPortrait} aria-hidden="true" />
      </div>
      <div className={styles.doctorContent}>
        <p className={styles.appEyebrow}>General medicine</p>
        <h3>Dra. Valeria Ortiz</h3>
        <p className={styles.rating}>
          ★ 4.9 <span>· 128 reviews</span>
        </p>
        <div className={styles.doctorFacts}>
          <div>
            <strong>9 yrs</strong>
            Experience
          </div>
          <div>
            <strong>1,240</strong>
            Patients
          </div>
          <div>
            <strong>ES · EN</strong>
            Languages
          </div>
        </div>
        <div className={styles.sectionLabel}>
          <h4>Choose a day</h4>
          <span>April</span>
        </div>
        <div className={styles.dayPicker}>
          {[
            ["TUE", "22"],
            ["WED", "23"],
            ["THU", "24"],
            ["FRI", "25"],
            ["SAT", "26"],
          ].map(([day, date]) => (
            <span className={date === "24" ? styles.dayActive : ""} key={date}>
              {day}
              <b>{date}</b>
            </span>
          ))}
        </div>
        <div className={styles.sectionLabel}>
          <h4>Available times</h4>
        </div>
        <div className={styles.timePicker}>
          <span>09:30</span>
          <span className={styles.timeActive}>10:30</span>
          <span>12:00</span>
        </div>
      </div>
      <div className={styles.bookingButton}>Book for 24 April · 10:30</div>
    </Phone>
  );
}

function ConfirmationScreen() {
  return (
    <Phone label="Elya appointment confirmation screen">
      <StatusBar />
      <div className={styles.confirmationContent}>
        <div className={styles.checkBlob}>
          <span>✓</span>
        </div>
        <h3>
          You’re all set,
          <br />
          Sofía.
        </h3>
        <p>
          Your appointment is confirmed. We’ll remind you before it starts.
        </p>
        <div className={styles.ticket}>
          <div className={styles.ticketDoctor}>
            <div>VO</div>
            <span>
              <strong>Dra. Valeria Ortiz</strong>
              <small>General medicine</small>
            </span>
          </div>
          <div className={styles.ticketGrid}>
            <span>
              Date<strong>Thu, 24 April</strong>
            </span>
            <span>
              Time<strong>10:30 AM</strong>
            </span>
            <span>
              Format<strong>Video visit</strong>
            </span>
            <span>
              Duration<strong>30 minutes</strong>
            </span>
          </div>
        </div>
        <div className={styles.confirmActions}>
          <div className={styles.primaryButton}>Add to calendar</div>
          <div className={styles.tonalButton}>Back to home</div>
        </div>
      </div>
    </Phone>
  );
}

export default function ElyaCaseStudy() {
  return (
    <main className={styles.casePage}>
      <header className={styles.caseHeader}>
        <Link href="/#projects">Raúl Yslas</Link>
        <span>Elya / Digital healthcare</span>
        <Link href="/#projects">Back to work ↙</Link>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p>Product redesign · Material 3 Expressive</p>
          <h1>
            Healthcare,
            <br />
            made reachable.
          </h1>
          <div>
            <p>
              Elya helps people access everyday healthcare. The redesign turns
              a functional but fragmented experience into a clear, warm journey
              from uncertainty to confirmed care.
            </p>
            <dl>
              <div>
                <dt>Role</dt>
                <dd>Product design / Art direction</dd>
              </div>
              <div>
                <dt>Focus</dt>
                <dd>Patient journey / Mobile product</dd>
              </div>
              <div>
                <dt>System</dt>
                <dd>Material 3 Expressive</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className={styles.heroStage}>
          <div className={styles.heroPhoneLeft}>
            <WelcomeScreen />
          </div>
          <div className={styles.heroPhoneCenter}>
            <HomeScreen />
          </div>
          <div className={styles.heroPhoneRight}>
            <CareScreen />
          </div>
        </div>
      </section>

      <section className={styles.contextSection}>
        <p className={styles.caseLabel}>The opportunity</p>
        <h2>
          The original product made healthcare available. The new experience
          makes it feel approachable.
        </h2>
        <div className={styles.contextGrid}>
          <p>
            The earlier interface treated registration, discovery, and booking
            as separate system tasks. It worked, but it asked patients to
            understand the structure of the service before getting help.
          </p>
          <p>
            The redesign begins with intent: how someone feels, what they need,
            and how quickly they need it. The interface then progressively
            reveals the right care path.
          </p>
        </div>
      </section>

      <section className={styles.principlesSection}>
        <div className={styles.sectionIntro}>
          <p className={styles.caseLabel}>Experience principles</p>
          <h2>Expressive enough to feel alive. Structured enough to earn trust.</h2>
        </div>
        <div className={styles.principlesGrid}>
          {principles.map((principle) => (
            <article key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.screenSection}>
        <div className={styles.screenCopy}>
          <p className={styles.caseLabel}>01 / Personal home</p>
          <h2>Organized around the patient’s next need.</h2>
          <p>
            A personal greeting, symptom check-in, upcoming appointment, and
            quick actions create a calm home base without turning health into a
            dense dashboard.
          </p>
        </div>
        <div className={styles.screenStageMint}>
          <HomeScreen />
        </div>
      </section>

      <section className={`${styles.screenSection} ${styles.screenReverse}`}>
        <div className={styles.screenCopy}>
          <p className={styles.caseLabel}>02 / Care discovery</p>
          <h2>Start with how people describe the problem.</h2>
          <p>
            Plain-language needs replace rigid medical categories. Elya can
            still route patients precisely, but the interface no longer makes
            them diagnose themselves first.
          </p>
        </div>
        <div className={styles.screenStageYellow}>
          <CareScreen />
        </div>
      </section>

      <section className={styles.bookingShowcase}>
        <div className={styles.bookingCopy}>
          <p className={styles.caseLabel}>03 / Book with confidence</p>
          <h2>Trust, availability, and commitment in one continuous decision.</h2>
          <p>
            The doctor profile surfaces only the evidence patients need, then
            moves directly into appointment selection and a reassuring
            confirmation.
          </p>
        </div>
        <div className={styles.bookingPhones}>
          <DoctorScreen />
          <ConfirmationScreen />
        </div>
      </section>

      <section className={styles.systemSection}>
        <p className={styles.caseLabel}>Material 3 Expressive</p>
        <div className={styles.systemLead}>
          <h2>A design system with a bedside manner.</h2>
          <p>
            Large type makes choices legible. Tonal surfaces organize without
            heavy borders. Characterful shapes create recognition, while color
            stays semantic and calm across the care journey.
          </p>
        </div>
        <div className={styles.systemGrid}>
          <div className={styles.typeSpecimen}>
            <span>Display</span>
            <strong>Aa</strong>
            <p>Clear hierarchy with a warm, direct voice.</p>
          </div>
          <div className={styles.colorSpecimen}>
            <span className={styles.swatchPrimary} />
            <span className={styles.swatchMint} />
            <span className={styles.swatchYellow} />
            <span className={styles.swatchCoral} />
          </div>
          <div className={styles.shapeSpecimen}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </section>

      <footer className={styles.caseFooter}>
        <p>Next project</p>
        <Link href="/#projects">
          Back to selected work <span>↗</span>
        </Link>
      </footer>
    </main>
  );
}
