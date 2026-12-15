import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GRANA, GranaFilters, granaStyle } from "./Grana";
import type { CSSProperties, ReactNode } from "react";
import CaseTabs from "./CaseTabs";
import Bottle from "./Bottle";
import AgaveField from "./AgaveField";
import Profiles from "./Profiles";
import Glyphs from "./Glyphs";
import { Film, Labels, Palette, Study, Composition } from "./Plates";
import s from "./case.module.css";

export const metadata: Metadata = {
  title: "Grulani — A family reserve | Raúl Yslas",
  description:
    "An identity, seven labels and the Zapoteca bottle for Leo Hernández’s family mezcal in Oaxaca.",
  robots: { index: false, follow: false },
};

function Photo({ file, alt }: { file: string; alt: string }) {
  // Native files are already sized and encoded for the static portfolio.
  // eslint-disable-next-line @next/next/no-img-element
  return <img style={granaStyle(file)} loading="lazy" src={`/assets/grulani/${file}.webp`} alt={alt} />;
}

function Plate({ title, note, children }: { title: string; note: string; children: ReactNode }) {
  return (
    <figure className={s.plate}>
      <figcaption>
        <strong>{title}</strong>
        {note}
      </figcaption>
      <div>{children}</div>
    </figure>
  );
}

function Opening({
  folio,
  title,
  lead,
  children,
}: {
  folio: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <>
      <header className={s.chapterHeader}>
        <p className={s.folio}>{folio}</p>
        <h2>{title}</h2>
      </header>
      <div className={s.readingGrid}>
        <p className={s.lead}>{lead}</p>
        <div className={s.bodyCopy}>{children}</div>
      </div>
    </>
  );
}

function Summary({ results, items }: { results?: boolean; items: [string, string][] }) {
  return (
    <section className={s.caseResults}>
      <h3 className={s.folio}>{results ? "Results" : "At a glance"}</h3>
      <dl>
        {items.map(([name, text]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function Story({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className={s.splitLeadSection}>
      <h3 className={s.folio}>{title}</h3>
      <p className={s.lead}>{lead}</p>
      <div className={s.bodyCopy}>{children}</div>
    </section>
  );
}

export default function Grulani() {
  if (process.env.NEXT_PUBLIC_GRULANI_PREVIEW !== "1") notFound();

  return (
    <div data-grulani-case id="top" className={s.page} style={{ "--grana": GRANA } as CSSProperties}>
      <GranaFilters />
      <a className={s.skip} href="#case-tabs">
        Skip to case study sections
      </a>
      <header className={s.siteHeader} aria-label="Case study navigation">
        <Link href="/" className={s.signature} aria-label="Raúl Yslas portfolio" />
        <Link className={s.portfolio} href="/">
          Portfolio <span aria-hidden="true">↗</span>
        </Link>
      </header>
      <main id="case-content">
        <section className={s.hero} aria-labelledby="case-title">
          <AgaveField />
          <div className={s.heroOpening}>
            <aside className={s.heroIdentity}>
              <span className={s.wordmark} role="img" aria-label="Grulani" />
              <span className={s.rule} />
              <p>2017–2018</p>
            </aside>
            <h1 id="case-title">
              A bottle for five generations
              <br className={s.break} /> of mezcal makers
            </h1>
          </div>
        </section>

        <CaseTabs>
          <article className={s.tabChapter}>
            <div className={s.chapterHeroMedia}>
              <Bottle />
            </div>
            <Opening
              folio="01 / Introduction"
              title="The family reserve."
              lead="When Leo Hernández asked me to design Grulani, he was getting ready to share a mezcal his family had kept for themselves."
            >
              <p>
                Leo is a fifth-generation maestro mezcalero in San Baltazar Guelavila, Oaxaca. His family
                grows its own agave and makes mezcal at its palenque, the place where the agave is cooked,
                milled, fermented and distilled.
              </p>
              <p>
                We started with a question. How could someone picking up a bottle for the first time
                recognize the family behind it? My work took me from the shape of the agave to the piece of
                oak that stays on the table when you pour.
              </p>
            </Opening>
            <Summary
              results
              items={[
                ["500+", "Shapes collected and drawn for a visual alphabet."],
                ["10", "Bottle sketches we selected for digital exploration."],
                ["7", "Agave varieties in the original range, each with its own label."],
                ["1", "Zapoteca bottle with a separate oak base."],
              ]}
            />
            <section className={s.opportunities}>
              <p className={s.folio}>Contributions</p>
              <h3>From the first workshop to the first pour.</h3>
              <ol role="list">
                <li>
                  <h4>Creative direction</h4>
                  <p>
                    I researched the category and led a workshop with Grulani to define the brand’s position
                    and voice. We called the idea “Contemporary legend.”
                  </p>
                </li>
                <li>
                  <h4>Visual identity</h4>
                  <p>
                    I drew the mark, developed the palette and created the graphic alphabet and handwritten
                    lettering for the labels.
                  </p>
                </li>
                <li>
                  <h4>Product design</h4>
                  <p>
                    I consulted an archaeologist about vessel forms and worked with an industrial designer
                    to turn the sketches into bottle prototypes.
                  </p>
                </li>
                <li>
                  <h4>Launch</h4>
                  <p>
                    I carried the identity through the packaging, stationery and Grulani’s first website.
                  </p>
                </li>
              </ol>
            </section>
            <Plate title="Grulani Tepeztate" note="Two bottle sizes and the presentation box.">
              <Photo
                file="tepeztate"
                alt="Two Tepeztate bottles with turquoise stepped motifs beside an ivory presentation box"
              />
            </Plate>
          </article>

          <article className={s.tabChapter}>
            <Opening
              folio="02 / Identity"
              title="Fire in the shape of an agave."
              lead="I started with the name. Grulani means “fiery mouth” in Zapotec. I wanted to see how much of that idea I could draw."
            >
              <p>
                I looked for ways Mexican artists had drawn fire and agave. In two Aztec glyphs I found the
                same gesture, a set of points rising from a circle. I could draw a flame inside a pair of
                leaves and keep that circle at the heart of both.
              </p>
            </Opening>
            <Plate
              title="Oaxaca"
              note="Three images from my research into Mexican craft, plants and pictorial writing."
            >
              <Study name="origin">
                <Photo file="mask" alt="Mosaic mask made of small pieces of turquoise" />
                <Photo file="agave" alt="Engraved study of an agave rosette" />
                <Photo file="flame" alt="Fire drawn as a branching glyph" />
              </Study>
            </Plate>
            <Summary
              items={[
                ["Scope", "Name, symbol, wordmark and lettering."],
                ["Role", "Research, drawing and art direction."],
                ["Key decisions", "Keep the circular center and reduce the leaves to a single outline."],
                ["Result", "One mark that works in ink, foil and wood."],
              ]}
            />
            <Plate
              title="Drawing the mark"
              note="I kept the flame’s three points, the two outer leaves and the circle where they meet."
            >
              <Glyphs />
            </Plate>
            <Plate
              title="The signature"
              note="The original animation traces the emblem from the center out."
            >
              <Film file="emblem" label="Grulani emblem animation" />
            </Plate>
            <Story title="Scale" lead="The smallest version of the mark sits under your thumb.">
              <p>
                On the stopper, the grain of the oak runs straight through the drawing. The open space
                between the two leaves keeps them distinct from the flame, even at this size.
              </p>
            </Story>
            <Plate title="Oak and paper" note="The emblem on the stopper and the seal across the neck.">
              <div className={s.pair}>
                <Photo
                  file="stopper"
                  alt="Close-up of the fire and agave emblem pressed into the wooden stopper"
                />
                <Photo file="seal" alt="Paper seal with the Grulani wordmark crossing the glass neck" />
              </div>
            </Plate>
          </article>

          <article className={s.tabChapter}>
            <Opening
              folio="03 / Materials & labels"
              title="A palette you can hold."
              lead="I wanted each color to have a physical reference. I started with the red of cochineal and the black of charcoal."
            >
              <p>
                Indigo and jade gave me a blue and a green. Unbleached cotton set the tone for the paper,
                and gold picked out one part of each design. Each agave variety got its own combination of
                shape and color.
              </p>
            </Opening>
            <figure className={s.materialStudy}>
              <Palette />
              <figcaption>Select a material to see its color in the original palette.</figcaption>
            </figure>
            <Summary
              items={[
                ["Scope", "Color, print, lettering and label layouts."],
                ["Role", "I built the alphabet and designed the labels."],
                ["Key decisions", "Give each variety a motif and leave room for the maker’s notes."],
                ["Result", "Seven labels that read as a family."],
              ]}
            />
            <Story
              title="A visual alphabet"
              lead="A stair, a circle, a notch. Changing one part of a drawing gave me a new label."
            >
              <p>
                I traced shapes from Zapotec and Maya art and from the geometric patterns of Mudéjar
                architecture in Mexico. I drew more than 500 of them on the same grid. That way, the end of
                a stair could meet the edge of a circle without leaving a gap.
              </p>
            </Story>
            <Plate title="The building blocks" note="A selection from the original alphabet.">
              <Study name="alphabet">
                <div
                  className={s.alphabet}
                  role="img"
                  aria-label="Twenty-eight motifs changing from charcoal to the Grulani palette"
                />
              </Study>
            </Plate>
            <Plate
              title="Compositions"
              note="The original animation pairs shapes from the alphabet. Choose an agave to see how its pieces fit together. Espadín combines an indigo stair with a gold quarter circle."
            >
              <Study name="composition">
                <Film file="alphabet" label="Original label combinations" />
                <Composition />
              </Study>
            </Plate>
            <Story
              title="The label"
              lead="The front tells you which agave you’re holding. Turn the bottle and you can read how Leo made it."
            >
              <p>
                The print layouts leave space for the oven, the mill, the still and the size of the batch. I
                designed the lettering to sit alongside the maker’s signature and chose agave paper and
                natural pigments for the label.
              </p>
            </Story>
            <Plate title="Print artwork" note="Compare the seven original layouts.">
              <Labels />
            </Plate>
            <Plate title="Tobalá" note="The green cross meets a quarter circle on the finished bottle.">
              <Study name="detail">
                <Photo
                  file="tobala"
                  alt="Detail of the Tobalá paper label, green stepped cross and metallic quarter circle"
                />
              </Study>
            </Plate>
          </article>

          <article className={s.tabChapter}>
            <Opening
              folio="04 / The bottle"
              title="What stays on the table."
              lead="When you lift the Zapoteca to pour a glass, its oak base stays behind. That small separation is the idea I wanted the bottle to express."
            >
              <p>
                The family traces its history in Oaxaca back three centuries. I borrowed the stepped outline
                of a Zapotec pyramid for the oak base. It anchors the bottle to the table, a reminder of the
                ground where the family grows its agave. The glass has a flat foot of its own so you can set
                it down between pours.
              </p>
            </Opening>
            <Plate
              title="The Zapoteca"
              note="Interactive reconstruction of the design. Turn it to see the narrow profile, then lift the glass off the oak."
            >
              <Bottle />
            </Plate>
            <Summary
              items={[
                ["Scope", "Silhouette, stopper, label and removable base."],
                ["Role", "I sketched the forms and developed them with an industrial designer."],
                ["Key decisions", "Pair an oval glass body with a carved wooden seat."],
                ["Result", "A vessel you can lift away from its base and set down on its own."],
              ]}
            />
            <Story title="Proportions" lead="I started by counting curves.">
              <p>
                After speaking with an archaeologist, I drew the outlines of pre-Hispanic vessels and
                studied where one curve gave way to the next. From hundreds of sketches, the client and I
                narrowed the field to ten. An industrial designer helped me turn them into three-dimensional
                studies.
              </p>
            </Story>
            <Plate
              title="Vessels"
              note="I followed the curve from the lip to the shoulder and from the shoulder to the foot."
            >
              <Study name="vessels">
                <Film file="clay" label="Shaping a vessel by hand" />
                <Photo file="vessel" alt="A painted clay vessel with a long neck and a rounded belly" />
                <Photo file="section" alt="Hand-drawn Zapoteca outline with construction guides" />
              </Study>
            </Plate>
            <Plate
              title="On paper"
              note="A cleaned redraw of the early pencil studies, alongside the four original views of the Zapoteca."
            >
              <Study name="pencil">
                <Photo file="pencil" alt="Restored studies of necks, shoulders and vessel proportions" />
                <Photo
                  file="drawing"
                  alt="The Zapoteca from above, in perspective, face-on and in profile"
                />
              </Study>
            </Plate>
            <Plate
              title="January 2018"
              note="Select a drawing to compare seven profiles from the original presentation. Watch the shoulders, the depth of the body and the shape of the foot."
            >
              <Profiles />
            </Plate>
            <Story
              title="The oak base"
              lead="Oak feeds the ovens at the palenque. I wanted the same wood in the hand and on the table."
            >
              <p>
                We tried different profiles for the stopper and considered stone, ceramic and cork. Oak gave
                the stopper and the base a common grain. Between them, the blown glass leaves the mezcal
                visible around a narrow strip of paper.
              </p>
            </Story>
            <Plate title="Stopper studies" note="Five variations in width, taper and height.">
              <Photo file="closures" alt="A row of five wood and cork stopper prototypes" />
            </Plate>
            <Plate title="Jabalí" note="The wooden foot under the oval bottle, with the presentation box.">
              <Photo
                file="jabali"
                alt="An overhead view of the Jabalí bottle on its oak foot beside its box"
              />
            </Plate>
          </article>

          <article className={s.tabChapter}>
            <Opening
              folio="05 / Launch"
              title="From the shelf to the screen."
              lead="The brief for the first website was an online brochure. I started with the moment someone opens the box."
            >
              <p>
                On the outside you see a small seal in the color of the agave. Slide the box open and you
                find that color again on the label. On the website I enlarged those same details until they
                framed a page.
              </p>
            </Opening>
            <Summary
              items={[
                ["Scope", "Presentation boxes and first website."],
                ["Role", "Art direction, packaging and web design."],
                ["Key decisions", "Use the label motifs to frame the family story."],
                ["Result", "A single sequence from the maker to the range to the individual bottle."],
              ]}
            />
            <Plate title="Presentation box" note="The pull tab and seal repeat the turquoise of Tepeztate.">
              <Photo file="box" alt="A turquoise pull tab on a partially opened Grulani presentation box" />
            </Plate>
            <Plate
              title="Paper and foil"
              note="The color changes with the agave. The paper, gold and blind impression on the stopper tie the bottles together."
            >
              <Study name="details">
                <Photo file="coyote" alt="Woven fibers in the Coyote label beside the metallic motif" />
                <Photo file="lumbre" alt="Two Lumbre bottles and their matching presentation box" />
              </Study>
            </Plate>
            <Story
              title="The first website"
              lead="A long page let me tell the story in the order I would tell it across a table."
            >
              <p>
                The family comes first. The bottles appear together so you can compare them, then one lifts
                off its base to show how the pieces fit together.
              </p>
              <p>
                <a href="/grulani/mezcal/v4/">
                  <u>Leyenda Contemporánea. Visit Grulani</u> ↗
                </a>
              </p>
              <p>
                <a href="/grulani/mezcal/v3/">
                  <u>Visit the stone courtyard</u> ↗
                </a>
              </p>
              <p>
                <a href="/grulani/mezcal/v2/">
                  <u>Explore the stepped design</u> ↗
                </a>
              </p>
              <p>
                <a href="/grulani/mezcal/">
                  <u>Explore the new Grulani website</u> ↗
                </a>
              </p>
            </Story>
            <Plate title="Digital brochure" note="Scroll through the archived design.">
              <div
                data-lenis-prevent
                className={s.web}
                tabIndex={0}
                role="region"
                aria-label="Original Grulani website"
              >
                <Photo
                  file="web"
                  alt="The first website with its agave masthead, family of bottles and exploded Zapoteca"
                />
              </div>
            </Plate>
            <aside className={s.outcomeNote}>
              <h3>A place for the bottle to come back to.</h3>
              <p>
                The detail I keep coming back to is the empty piece of oak. Even when the bottle is halfway
                around the table, you know exactly where it belongs.
              </p>
            </aside>
          </article>
        </CaseTabs>
      </main>
      <footer className={s.footer}>
        <a className={s.signature} href="#top" aria-label="Raúl Yslas — back to top" />
        <p>
          I’m open to design leadership and selected freelance engagements where the focus is defining how
          an intelligent product works with people.
        </p>
        <a href="mailto:hola@raulyslas.com">hola@raulyslas.com ↗</a>
        <a href="https://www.linkedin.com/in/raulyslas" rel="noreferrer" target="_blank">
          LinkedIn ↗
        </a>
      </footer>
    </div>
  );
}
