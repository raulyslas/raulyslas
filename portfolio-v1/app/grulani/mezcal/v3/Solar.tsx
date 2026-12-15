"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, useRef, useEffect } from "react";
import { collection, craft, stages } from "../archive";
import { motifs } from "../../Plates";
import Vessel from "../Vessel";
import Light from "./Light";
import s from "./solar.module.css";

const photos = "/assets/grulani/solar/";
const patio = "/assets/grulani/patio/";
const chapters = [
  ["origen", "Origen", "Origins"],
  ["mezcales", "Mezcales", "Mezcals"],
  ["botella", "La botella", "The bottle"],
  ["proceso", "Proceso", "Process"],
];

function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M2 12h19M13 4l8 8-8 8" />
    </svg>
  );
}
function Sign() {
  return (
    <svg aria-hidden="true" viewBox="0 0 52 26" width="43" height="22" fill="currentColor">
      <path d="M0 25H10V20H15V15H20V10H25V5H45V20H35V15H40V10H30V25H50V0H20V5H15V10H10V15H5V20H0ZM0 0V10H5V5H10V0ZM15 25H25V15H20V20H15Z" />
    </svg>
  );
}
function Wordmark() {
  return <a className={s.logo} href="#inicio" aria-label="Grulani" />;
}
function Menu({ en, change }: { en: boolean; change: (v: boolean) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();
  const links = chapters.map(([id, es, english]) => (
    <a href={"#" + id} key={id} onClick={close}>
      {en ? english : es}
    </a>
  ));
  const contact = (
    <a className={s.contactLink} onClick={close} href="#contacto">
      {en ? "Contact" : "Contacto"} <Arrow angle={-45} />
    </a>
  );
  return (
    <header className={s.header}>
      <Wordmark />
      <nav aria-label={en ? "Main navigation" : "Navegación principal"}>{links}</nav>
      <div className={s.tools}>
        <div role="group" aria-label={en ? "Language" : "Idioma"}>
          <button lang="es" aria-label="Español" aria-pressed={!en} onClick={() => change(false)}>
            ES
          </button>
          <span aria-hidden="true">/</span>
          <button lang="en" aria-label="English" aria-pressed={en} onClick={() => change(true)}>
            EN
          </button>
        </div>
        {contact}
        <button
          aria-haspopup="dialog"
          className={s.hamburger}
          aria-label={en ? "Menu" : "Menú"}
          onClick={() => ref.current?.showModal()}
        >
          <span />
          <span />
        </button>
      </div>
      <dialog ref={ref} className={s.menu} aria-label={en ? "Menu" : "Menú"}>
        <button onClick={close} aria-label={en ? "Close" : "Cerrar"}>
          ×
        </button>
        <Sign />
        <nav aria-label={en ? "Sections" : "Secciones"}>
          {links}
          {contact}
        </nav>
      </dialog>
    </header>
  );
}

function Origin({ en }: { en: boolean }) {
  return (
    <section id="origen" className={s.origin} aria-labelledby="origin-title">
      <div className={s.portrait}>
        <img
          src={photos + "cosecha.webp"}
          loading="lazy"
          alt={en ? "A jimador among the agaves" : "Un jimador entre los magueyes"}
        />
        <img
          src={photos + "manos.webp"}
          loading="lazy"
          alt={en ? "A grower’s hands" : "Las manos de un agricultor"}
        />
      </div>
      <div className={s.intro}>
        <p className={s.cap}>
          <Sign />
          {en ? "The Hernández family" : "La familia Hernández"}
        </p>
        <h2 id="origin-title">
          {en ? (
            <>
              Five generations.
              <br />
              <em>One place.</em>
            </>
          ) : (
            <>
              Cinco generaciones.
              <br />
              <em>Una tierra.</em>
            </>
          )}
        </h2>
        <p>
          {en ? (
            <>
              In Zapotec, <i>Grulani</i> means “mouth of fire”. Our family’s story began 300 years ago in
              San Baltazar Guélavila, Oaxaca.
            </>
          ) : (
            <>
              En zapoteco, <i>Grulani</i> significa «boca de fuego». La historia de nuestra familia comenzó
              hace 300 años en San Baltazar Guélavila, Oaxaca.
            </>
          )}
        </p>
        <p>
          {en
            ? "Our master mezcalero Leo Hernández walks the fields to select the agaves for the family reserve. We keep part of each distillation in glass jugs buried underground."
            : "El maestro mezcalero Leo Hernández recorre los campos para elegir los magueyes de la reserva familiar. Guardamos parte de cada destilación en damajuanas de vidrio bajo tierra."}
        </p>
        <a className={s.link} href="#proceso">
          {en ? "From field to glass" : "Del campo a la copa"} <Arrow angle={90} />
        </a>
      </div>
    </section>
  );
}

// Follow the bottles from left to right, keyed by their original print sheets.
const lineup = [5, 0, 1, 2, 3, 6, 4].map((plate) => collection.findIndex((item) => item.plate === plate));
function Catalogue({ en }: { en: boolean }) {
  const [index, select] = useState(3);
  const current = collection[lineup[index]];
  const lang = en ? 1 : 0;
  const choose = (step: number) => select((i) => (i + step + collection.length) % collection.length);
  return (
    <section className={s.catalog} id="mezcales" aria-labelledby="catalog-title">
      <div className={s.headline}>
        <p className={s.cap}>
          <Sign />
          {en ? "The family reserve" : "Reserva de la familia"}
        </p>
        <h2 id="catalog-title">
          {en ? (
            <>
              Seven <em>magueyes.</em>
            </>
          ) : (
            <>
              Siete <em>magueyes.</em>
            </>
          )}
        </h2>
      </div>
      <img
        src={photos + "siete.webp?v=cantera"}
        className={s.lineup}
        width="3024"
        height="1249"
        loading="lazy"
        alt={
          en
            ? "The seven bottles of Grulani on stone, with Jabalí at the centre"
            : "Las siete botellas de Grulani sobre piedra, con Jabalí en el centro"
        }
      />
      <div className={s.selection} id="coleccion">
        <div className={s.varieties} role="group" aria-label={en ? "Choose a mezcal" : "Elegir un mezcal"}>
          {lineup.map((id, i) => {
            const agave = collection[id];
            const [ink, first, second] = motifs[agave.plate];
            return (
              <button key={agave.name} aria-pressed={index === i} onClick={() => select(i)}>
                <svg viewBox="52 36 196 148" aria-hidden="true">
                  <path d={first} fill={ink} />
                  <path d={second} fill={agave.plate === 1 ? "#c98840" : "#ae7630"} />
                </svg>
                {agave.name}
              </button>
            );
          })}
        </div>
        <div className={s.case}>
          <div className={s.index}>
            <button aria-label={en ? "Previous mezcal" : "Mezcal anterior"} onClick={() => choose(-1)}>
              <Arrow angle={180} />
            </button>
            <span>
              0{index + 1} <span>/</span> 07
            </span>
            <button aria-label={en ? "Next mezcal" : "Mezcal siguiente"} onClick={() => choose(1)}>
              <Arrow />
            </button>
          </div>
          <div className={s.name} aria-live="polite" aria-atomic="true">
            <h3>{current.name}</h3>
            <em>{current.species ?? (en ? "Wild maguey" : "Maguey silvestre")}</em>
          </div>
          <Vessel en={en} index={lineup[index]} />
          <div className={s.taste}>
            <img
              src={current.art ? patio + current.art + ".webp" : "/assets/grulani/agave.webp"}
              alt=""
              loading="lazy"
            />
            <h4 className={s.cap}>{en ? "Tasting notes" : "Notas de cata"}</h4>
            <p>{current.notes[lang]}</p>
            <a
              className={s.link}
              href={"mailto:hola@grulani.com?subject=" + encodeURIComponent("Grulani · " + current.name)}
            >
              {en ? "Ask about " : "Consultar por "}
              {current.name} <Arrow angle={-45} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Study({ en, process = false }: { en: boolean; process?: boolean }) {
  const [active, select] = useState(0),
    lang = en ? 1 : 0;
  const parts = process ? stages : craft,
    id = process ? "proceso" : "botella";
  const fig = parts[active];
  return (
    <section id={id} aria-labelledby={id + "-title"} className={process ? s.process : s.materials}>
      <div className={s.text}>
        <p className={s.cap}>
          <Sign />
          {process
            ? en
              ? "The process"
              : "El proceso"
            : en
              ? "The Zapoteca bottle"
              : "La botella Zapoteca"}
        </p>
        <h2 id={id + "-title"}>
          {process ? (
            en ? (
              <>
                At the <em>palenque.</em>
              </>
            ) : (
              <>
                En el <em>palenque.</em>
              </>
            )
          ) : en ? (
            <>
              Feet on <em>the ground.</em>
            </>
          ) : (
            <>
              Con los pies <em>en la tierra.</em>
            </>
          )}
        </h2>
        {!process && (
          <p>
            {en
              ? "The stepped oak base stays on the table when you lift the bottle to pour. Its shape recalls a Zapotec pyramid."
              : "Al servir, la base de encino se queda sobre la mesa. Su perfil escalonado recuerda una pirámide zapoteca."}
          </p>
        )}
        <div className={s.rows}>
          {parts.map((part, i) => (
            <div key={part.image}>
              <h3>
                <button
                  aria-expanded={active === i}
                  aria-controls={id + "-" + i}
                  onClick={() => select(i)}
                  aria-disabled={active === i}
                >
                  <small>0{i + 1}</small>
                  {part.title[lang]}
                  <Arrow angle={active === i ? 90 : 0} />
                </button>
              </h3>
              <p id={id + "-" + i} hidden={active !== i}>
                {part.detail[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
      <figure className={s.study}>
        <img key={fig.image} src={patio + fig.image + ".webp"} alt={fig.title[lang]} loading="lazy" />
        <figcaption>{fig.title[lang]}</figcaption>
      </figure>
    </section>
  );
}

function Footer({ en }: { en: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [draft, setDraft] = useState(false);
  const close = () => ref.current?.close();
  return (
    <>
      <section className={s.values} aria-label={en ? "Our roots" : "Nuestras raíces"}>
        <div className={s.land}>
          <img
            src="/assets/grulani/patio/valle.webp"
            loading="lazy"
            alt={en ? "Fields of agave in the valley" : "Los campos de agave del valle"}
          />
          <h2>
            {en ? (
              <>
                To drink from <em>our roots.</em>
              </>
            ) : (
              <>
                Beber de <em>nuestras raíces.</em>
              </>
            )}
          </h2>
        </div>
        <div className={s.three}>
          {(en
            ? [
                [
                  "Handcrafted",
                  "We still use the tools and processes our ancestors used three centuries ago.",
                ],
                [
                  "100% organic",
                  "For more than a century we have grown agaves and replanted native species. From the field to fermentation we use no artificial ingredients.",
                ],
                [
                  "Wild",
                  "Six of our mezcals come from varieties that grow wild around San Baltazar Guélavila.",
                ],
              ]
            : [
                [
                  "Artesanal",
                  "Seguimos los mismos procesos y usamos las mismas herramientas que nuestros antepasados hace tres siglos.",
                ],
                [
                  "100% orgánico",
                  "Llevamos más de un siglo cultivando magueyes y reforestando con especies endémicas. Del cultivo a la fermentación prescindimos de ingredientes artificiales.",
                ],
                [
                  "Silvestre",
                  "Seis de nuestros mezcales provienen de variedades que crecen silvestres en los paisajes de San Baltazar Guélavila.",
                ],
              ]
          ).map(([title, copy], i) => (
            <article key={title}>
              <span className={s.cap}>0{i + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <footer className={s.footer} id="contacto">
        <div className={s.invite}>
          <div>
            <span className={s.cap}>
              <Sign />
              {en ? "Grulani Community" : "Comunidad Grulani"}
            </span>
            <h2>
              {en ? (
                <>
                  Let’s <em>talk.</em>
                </>
              ) : (
                <>Conversemos.</>
              )}
            </h2>
            <p>
              {en
                ? "Join the family’s community to hear about new harvests and special releases."
                : "Escríbenos para formar parte de la comunidad y conocer las próximas cosechas y ediciones de la familia."}
            </p>
            <button className={s.link} onClick={() => ref.current?.showModal()} aria-haspopup="dialog">
              {en ? "Request the catalogue" : "Pedir el catálogo"} <Arrow angle={-45} />
            </button>
          </div>
          <address>
            <a href="mailto:hola@grulani.com">hola@grulani.com</a>
            <a href="tel:+525566962092">México +52 55 6696 2092</a>
            <a href="https://wa.me/34669897164">WhatsApp +34 669 897 164</a>
            <div>
              <a href="https://www.instagram.com/mezcalgrulani/">Instagram</a>
              <a href="https://www.facebook.com/grulani/">Facebook</a>
              <a href="https://twitter.com/mezcalgrulani">X</a>
            </div>
          </address>
        </div>
        <div className={s.end}>
          <Wordmark />
          <span>
            {en
              ? "Made in San Baltazar Guélavila, Oaxaca. Drink responsibly."
              : "Hecho en San Baltazar Guélavila, Oaxaca. Evita el exceso."}
          </span>
          <a href="#inicio" aria-label={en ? "Back to top" : "Volver al inicio"}>
            <Arrow angle={-90} />
          </a>
        </div>
      </footer>
      <dialog className={s.form} ref={ref} aria-labelledby="request-title">
        <button className={s.close} aria-label={en ? "Close" : "Cerrar"} onClick={close}>
          ×
        </button>
        <Sign />
        <h2 id="request-title">{en ? "The catalogue" : "El catálogo"}</h2>
        <p>
          {en
            ? "Your email app will open with a request for the seven mezcals."
            : "Abre un borrador en tu correo para pedir el catálogo de los siete mezcales."}
        </p>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            const data = new FormData(event.currentTarget);
            const body =
              (en
                ? "Please send me the Grulani catalogue."
                : "Me gustaría recibir el catálogo de Grulani.") +
              "\n\n" +
              data.get("name") +
              "\n" +
              data.get("email");
            setDraft(true);
            location.href =
              "mailto:hola@grulani.com?subject=" +
              encodeURIComponent(en ? "Grulani catalogue" : "Catálogo de Grulani") +
              "&body=" +
              encodeURIComponent(body);
          }}
        >
          <label>
            {en ? "Name" : "Nombre"}
            <input name="name" autoComplete="name" maxLength={100} required />
          </label>
          <label>
            {en ? "Email" : "Correo electrónico"}
            <input name="email" type="email" autoComplete="email" maxLength={180} required />
          </label>
          <button className={s.link}>
            {en ? "Prepare email" : "Preparar correo"} <Arrow angle={-45} />
          </button>
          {draft && (
            <p role="status">
              {en
                ? "Send the draft or write directly to hola@grulani.com."
                : "Envía el borrador o escribe a hola@grulani.com."}
            </p>
          )}
        </form>
      </dialog>
    </>
  );
}

export default function Solar() {
  const [en, change] = useState(false);
  useEffect(() => {
    const html = document.documentElement,
      lang = html.lang,
      title = document.title;
    html.lang = en ? "en" : "es";
    document.title = en ? "Grulani · Artisanal mezcal from Oaxaca" : "Grulani · Mezcal artesanal de Oaxaca";
    return () => {
      html.lang = lang;
      document.title = title;
    };
  }, [en]);
  return (
    <div className={s.page} lang={en ? "en" : "es"}>
      <a href="#origen" className={s.skip}>
        {en ? "Skip to content" : "Saltar al contenido"}
      </a>
      <Menu en={en} change={change} />
      <main>
        <section className={s.hero} id="inicio" aria-labelledby="title">
          <Light en={en} />
          <h1 id="title">
            <span className={s.left}>
              <small>{en ? "Artisanal mezcal" : "Mezcal artesanal"}</small>Boca de
            </span>{" "}
            <span className={s.right}>
              <small>{en ? "Oaxaca, Mexico" : "Oaxaca, México"}</small>
              <em>fuego.</em>
            </span>
          </h1>
          <a href="#mezcales" className={s.discover}>
            <span>
              <Arrow angle={90} />
            </span>
            {en ? "Explore mezcals" : "Explorar mezcales"}
          </a>
        </section>
        <Origin en={en} />
        <Catalogue en={en} />
        <Study en={en} />
        <Study en={en} process />
      </main>
      <Footer en={en} />
    </div>
  );
}
