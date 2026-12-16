"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, useRef, useEffect } from "react";
import { collection, craft, stages } from "./archive";
import Surface, { courtyard } from "./Surface";
import Vessel from "./Vessel";
import s from "./patio.module.css";

const photos = "/assets/grulani/patio/";
const sections = [
  ["origen", "Origen", "Our roots"],
  ["mezcales", "Mezcales", "Mezcals"],
  ["zapoteca", "La botella", "The bottle"],
  ["proceso", "Proceso", "Process"],
  ["contacto", "Contacto", "Contact"],
];

function Arrow({ angle = 0 }: { angle?: number }) {
  return (
    <svg
      aria-hidden="true"
      width="26"
      height="26"
      viewBox="0 0 28 28"
      style={{ transform: "rotate(" + angle + "deg)" }}
    >
      <path d="M3 14h21m-8-8 8 8-8 8" stroke="currentColor" strokeWidth="1.25" fill="none" />
    </svg>
  );
}

function Steps() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 68 20"
      width="68"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.45"
    >
      <path d="M0 17h9v-5h7V7h7V2h22v5h7v5h7v5h9M17 17h7v-5h6V7h8v5h6v5h7" />
      <path d="M31 17h6" strokeWidth="3" />
    </svg>
  );
}

function Landmarks({ lang, close }: { lang: number; close?: () => void }) {
  return (
    <nav aria-label={lang ? "Site navigation" : "Navegación principal"}>
      {sections.map((item) => (
        <a href={"#" + item[0]} key={item[0]} onClick={close}>
          {item[lang + 1]}
        </a>
      ))}
    </nav>
  );
}

function useDepth() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const elements = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-depth]"));
    let raf = 0;
    function paint() {
      raf = 0;
      for (const el of elements) {
        if (media.matches) {
          el.style.removeProperty("--travel");
          continue;
        }
        const { top, height, bottom } = el.getBoundingClientRect();
        if (bottom < 0 || top > innerHeight) continue;
        const t =
          el.id === "inicio"
            ? Math.max(0, -top / height)
            : (innerHeight - height - 2 * top) / (innerHeight + height);
        el.style.setProperty("--travel", String(t));
      }
    }
    function refresh() {
      if (!raf) raf = requestAnimationFrame(paint);
    }
    paint();
    media.addEventListener("change", refresh);
    window.addEventListener("scroll", refresh, { passive: true });
    window.addEventListener("resize", refresh);
    return () => {
      media.removeEventListener("change", refresh);
      window.removeEventListener("scroll", refresh);
      window.removeEventListener("resize", refresh);
      cancelAnimationFrame(raf);
    };
  }, []);
  return root;
}

function Story({ lang, process = false }: { lang: number; process?: boolean }) {
  const [step, choose] = useState(0);
  const [collapsed, collapse] = useState(false);
  const parts = process ? stages : craft,
    id = process ? "proceso" : "zapoteca",
    current = parts[step];
  return (
    <section className={process ? s.process : s.craft} id={id} aria-labelledby={id + "-title"}>
      <div className={s.closeup} data-depth="">
        <img
          key={current.image}
          data-subject={current.image}
          src={photos + current.image + ".webp"}
          alt={current.title[lang]}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className={s.story}>
        <span className={s.kicker}>
          <Steps />
          {process ? (lang ? "The process" : "El proceso") : lang ? "The bottle" : "La botella"}
        </span>
        <h2 id={id + "-title"}>
          {process ? (
            lang ? (
              <>
                At the <em>palenque</em>
              </>
            ) : (
              <>
                En el <em>palenque</em>
              </>
            )
          ) : (
            <>
              La <em>Zapoteca</em>
            </>
          )}
        </h2>
        <div className={s.lines}>
          {parts.map(({ image, title, detail }, i) => (
            <div key={image}>
              <h3>
                <button
                  aria-controls={id + i}
                  aria-expanded={step === i && !collapsed}
                  onClick={() => {
                    collapse(i === step && !collapsed);
                    choose(i);
                  }}
                >
                  <small>0{i + 1}</small>
                  {title[lang]}
                  <span aria-hidden="true">{i === step && !collapsed ? "−" : "+"}</span>
                </button>
              </h3>
              <p hidden={step !== i || collapsed} id={id + i}>
                {detail[lang]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Patio() {
  const [lang, setLang] = useState(0);
  const [index, select] = useState(0);
  const [shown, show] = useState(0);
  const [lighting, enableLight] = useState(false);
  const item = collection[index],
    en = lang === 1;
  const menu = useRef<HTMLDialogElement>(null);
  const root = useDepth();
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: no-preference)");
    const sync = () => enableLight(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const html = document.documentElement;
    const previous = html.lang;
    html.lang = en ? "en" : "es";
    const old = document.title;
    document.title = en ? "Grulani · Artisanal mezcal from Oaxaca" : "Grulani · Mezcal artesanal de Oaxaca";
    return () => {
      html.lang = previous;
      document.title = old;
    };
  }, [en]);
  useEffect(() => {
    if (index === shown) return;
    let current = true;
    const picture = new Image();
    picture.src = courtyard("mezcal-" + item.plate);
    picture
      .decode()
      .then(() => {
        if (current) show(index);
      })
      .catch(() => {
        if (current && picture.naturalWidth) show(index);
      });
    return () => {
      current = false;
    };
  }, [index, shown, item.plate]);
  function cycle(dir: number) {
    select((i) => (i + dir + collection.length) % collection.length);
  }
  const language = (
    <button
      className={s.language}
      aria-label={en ? "Cambiar a español" : "Switch to English"}
      onClick={() => setLang(1 - lang)}
    >
      <span data-active={!en}>ES</span>
      <i aria-hidden="true" />
      <span data-active={en}>EN</span>
    </button>
  );
  return (
    <div ref={root} lang={en ? "en" : "es"} className={s.site}>
      <a className={s.skip} href="#contenido">
        {en ? "Skip to content" : "Saltar al contenido"}
      </a>
      <header className={s.header}>
        <a className={s.logo} href="#inicio" aria-label="Grulani" />
        <Landmarks lang={lang} />
        <div>
          {language}
          <button
            className={s.hamburger}
            aria-haspopup="dialog"
            aria-label={en ? "Open menu" : "Abrir menú"}
            onClick={() => menu.current?.showModal()}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <dialog className={s.menu} ref={menu} aria-label={en ? "Menu" : "Menú"}>
        <div>
          <span className={s.logo} />
          <button aria-label={en ? "Close menu" : "Cerrar menú"} onClick={() => menu.current?.close()}>
            ×
          </button>
        </div>
        <Landmarks lang={lang} close={() => menu.current?.close()} />
        <Steps />
      </dialog>
      <main id="contenido">
        <section
          className={s.hero}
          aria-labelledby="nombre"
          id="inicio"
          data-depth=""
          onPointerMove={(event) => {
            if (!lighting || event.pointerType !== "mouse") return;
            const el = event.currentTarget;
            const beam = Math.max(0, 1 - Math.abs(event.clientX / el.clientWidth - 0.73) * 2.1);
            el.style.setProperty("--beam", String(beam));
          }}
          onPointerLeave={(e) => e.currentTarget.style.removeProperty("--beam")}
        >
          <div className={s.patio}>
            <img
              key={"base" + shown}
              src={courtyard("mezcal-" + collection[shown].plate)}
              fetchPriority="high"
              alt={
                (en ? "Bottle of " : "Botella de ") +
                collection[shown].name +
                (en ? " on a stone plinth in the sun" : " sobre una base de piedra al sol")
              }
            />
            {lighting && (
              <div className={s.surface} aria-hidden="true">
                <img
                  alt=""
                  aria-hidden="true"
                  key={"light" + shown}
                  className={s.highlight}
                  fetchPriority="low"
                  src={courtyard("luz-" + collection[shown].plate)}
                />
              </div>
            )}
            {lighting && <Surface />}
          </div>
          <div className={s.lead}>
            <div className={s.kicker}>
              <Steps />
              {en ? "Artisanal mezcal" : "Mezcal artesanal"}
              <span>·</span> Oaxaca
            </div>
            <h1 id="nombre">
              {en ? (
                <>Contemporary <span>legend</span></>
              ) : (
                <>Leyenda <span>Contemporánea.</span></>
              )}
            </h1>
            <p>
              {en
                ? "The Hernández family reserve. Five generations of mezcal makers in San Baltazar Guélavila."
                : "La reserva de la familia Hernández. Cinco generaciones de maestros mezcaleros en San Baltazar Guélavila."}
            </p>
            <a className={s.explore} href="#mezcales">
              {en ? "Explore our mezcals" : "Explorar los mezcales"}
              <Arrow angle={45} />
            </a>
          </div>
          <a className={s.down} href="#origen">
            <Arrow angle={90} />
            {en ? "Our roots" : "Nuestro origen"}
          </a>
          <div className={s.switcher} role="group" aria-label={en ? "Featured mezcal" : "Mezcal destacado"}>
            <button aria-label={en ? "Previous mezcal" : "Mezcal anterior"} onClick={() => cycle(-1)}>
              <Arrow angle={180} />
            </button>
            <a href="#mezcales" aria-live="polite" aria-atomic="true">
              <small>0{index + 1} / 07</small>
              <span>{item.name}</span>
            </a>
            <button aria-label={en ? "Next mezcal" : "Mezcal siguiente"} onClick={() => cycle(1)}>
              <Arrow />
            </button>
          </div>
        </section>
        <section id="origen" aria-labelledby="familia" className={s.origin}>
          <div className={s.valley} data-depth="">
            <img
              src={photos + "valle.webp"}
              alt={en ? "Agave fields in Oaxaca" : "Campos de maguey en Oaxaca"}
              loading="lazy"
            />
          </div>
          <div className={s.history}>
            <span className={s.mark} aria-hidden="true" />
            <h2 id="familia">
              {en ? (
                <>
                  A new <em>tradition.</em>
                </>
              ) : (
                <>
                  Una nueva <em>tradición.</em>
                </>
              )}
            </h2>
            <p>
              {en ? (
                <>
                  <i lang="es">Grulani</i> means “mouth of fire” in Zapotec. In San Baltazar Guélavila,
                  Oaxaca, Leo Hernández chooses the magueyes for the family reserve. Part of each
                  distillation rests underground in glass for over a year.
                </>
              ) : (
                <>
                  En zapoteco, <i>Grulani</i> significa «boca de fuego». En San Baltazar Guélavila, Oaxaca,
                  Leo Hernández elige los magueyes para la reserva familiar. Una parte de cada destilación
                  se guarda bajo tierra, en vidrio, durante más de un año.
                </>
              )}
            </p>
          </div>
        </section>
        <section className={s.catalog} id="mezcales" aria-labelledby="catalogo">
          <div className={s.heading}>
            <span className={s.kicker}>
              <Steps />
              {en ? "The collection" : "La colección"}
            </span>
            <h2 id="catalogo">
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
          <div className={s.rail} role="group" aria-label={en ? "Choose a maguey" : "Elige un maguey"}>
            {collection.map((agave, i) => (
              <button key={agave.name} aria-pressed={i === index} onClick={() => select(i)}>
                {agave.name}
              </button>
            ))}
          </div>
          <div className={s.display}>
            <div className={s.notes} aria-live="polite" aria-atomic="true">
              <div key={index}>
                <img
                  src={item.art ? photos + item.art + ".webp" : "/assets/grulani/agave.webp"}
                  alt=""
                  loading="lazy"
                />
                <h3>{item.name}</h3>
                <small>{item.species || (en ? "Unclassified maguey" : "Maguey sin clasificar")}</small>
                <p>{item.notes[lang]}</p>
              </div>
            </div>
            <Vessel en={en} index={index} />
          </div>
        </section>
        <Story lang={lang} />
        <Story lang={lang} process />
      </main>
      <footer className={s.footer} id="contacto">
        <span className={s.kicker}>
          <Steps />
          {en ? "Contact" : "Contacto"}
        </span>
        <h2>{en ? "Let’s talk." : "Hablemos."}</h2>
        <a className={s.email} href="mailto:hola@grulani.com">
          hola@grulani.com <Arrow angle={-45} />
        </a>
        <div>
          <a
            href="#inicio"
            className={s.logo}
            aria-label={en ? "Grulani, back to top" : "Grulani, volver al inicio"}
          />
          <p>San Baltazar Guélavila, Oaxaca · México</p>
          <a className={s.up} href="#inicio" aria-label={en ? "Back to top" : "Volver al inicio"}>
            <Arrow angle={-90} />
          </a>
        </div>
        <small>
          {en
            ? "For adults only. Please drink responsibly."
            : "Exclusivo para mayores de edad. Disfruta con responsabilidad."}
        </small>
      </footer>
    </div>
  );
}
