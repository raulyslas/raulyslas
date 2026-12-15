"use client";
/* eslint-disable @next/next/no-img-element */
import { useState, useEffect, useRef } from "react";
import { motifs } from "../../Plates";
import Vessel from "../Vessel";
import { collection } from "../archive";
import copy from "./muse.json";
import { usePrint } from "./foil";
import s from "./imprenta.module.css";

const photos = "/assets/grulani/imprenta/";
const print = "/assets/grulani/fuego/";
const inks = [5, 0, 1, 2, 3, 6, 4];
const catalogue = inks.map((id) => collection.findIndex((c) => c.plate === id));
function Arrow({ turn = 0 }: { turn?: number }) {
  return (
    <svg
      viewBox="0 0 42 42"
      width="32"
      height="32"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      style={{ transform: "rotate(" + turn + "deg)" }}
    >
      <path d="M1 21h38M23 5l16 16-16 16" />
    </svg>
  );
}
function Gold({ shape }: { shape: string }) {
  return <canvas aria-hidden="true" className={shape} data-oro="" width="384" height="384" />;
}
function Print({ id }: { id: number }) {
  const [ink, path, second] = motifs[id];
  return (
    <svg aria-hidden="true" viewBox="52 36 196 148">
      <path fill={ink} d={path} />
      <path fill="#af7622" d={second} />
    </svg>
  );
}
function Close({ en }: { en: boolean }) {
  return (
    <button
      aria-label={en ? "Close" : "Cerrar"}
      className={s.close}
      onClick={(e) => e.currentTarget.closest("dialog")?.close()}
    >
      <svg
        width="30"
        height="30"
        aria-hidden="true"
        viewBox="0 0 30 30"
        stroke="currentColor"
        strokeWidth="2"
      >
        <path d="M3 3l24 24M3 27L27 3" />
      </svg>
    </button>
  );
}
type Locale = { en: boolean };
function Header({
  en,
  flip,
  open,
}: Locale & { flip: () => void; open: (x: "mezcal" | "community") => void }) {
  const nav = copy[+en].nav;
  const menu = useRef<HTMLDialogElement>(null);
  const hide = () => menu.current?.close();
  const links = (
    <>
      <button
        aria-haspopup="dialog"
        onClick={() => {
          hide();
          open("mezcal");
        }}
      >
        {nav[2]}
      </button>
      <a onClick={hide} href="#productos">
        {nav[1]}
      </a>
      <button
        aria-haspopup="dialog"
        onClick={() => {
          hide();
          open("community");
        }}
      >
        {nav[3]}
      </button>
    </>
  );
  return (
    <header className={s.bar}>
      <a className={s.brand} aria-label={nav[0]} href="#grulani" />
      <nav aria-label={en ? "Navigation" : "Navegación"}>{links}</nav>
      <div>
        <button className={s.lang} lang={en ? "es" : "en"} onClick={flip}>
          {nav[4]}
        </button>
        <button
          aria-label={en ? "Menu" : "Menú"}
          className={s.toggle}
          aria-haspopup="dialog"
          onClick={() => menu.current?.showModal()}
        >
          <span />
          <span />
        </button>
      </div>
      <dialog ref={menu} className={s.menu} aria-label={en ? "Menu" : "Menú"}>
        <Close en={en} />
        <nav>{links}</nav>
      </dialog>
    </header>
  );
}
function Cover({ en }: Locale) {
  const c = copy[+en];
  return (
    <>
      <section data-print="" id="grulani" className={s.cover} aria-labelledby="claim">
        <div className={s.field}>
          <picture>
            <source media="(max-width:680px)" srcSet={photos + "jima-m.webp"} />
            <img
              alt={
                en
                  ? "A jimador at work among the cut agave leaves"
                  : "Un jimador trabaja entre las pencas de maguey recién cortadas"
              }
              src={photos + "jima.webp"}
              width="2048"
              height="2048"
              fetchPriority="high"
            />
          </picture>
        </div>
        <div className={s.poster}>
          <span className={s.hand} role="img" aria-label="Mezcal Artesanal" />
          <h1 id="claim">{c.claim}</h1>
          <a className={s.go} href="#catalogo">
            {c.cta}
            <Arrow turn={45} />
          </a>
        </div>
        <Gold shape={s.dot} />
        <div className={s.indigo} />
        <Gold shape={s.quarter} />
      </section>
      <section className={s.tradition} data-print="" id="tradicion" aria-labelledby="tradition">
        <div className={s.origin}>
          <h2 id="tradition">{c.tradition}</h2>
          <div>
            {c.family.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <img src={print + "san-baltazar.png"} alt="San Baltazar Guelavila, Oaxaca" loading="lazy" />
          </div>
        </div>
        <div className={s.hills}>
          <img
            loading="lazy"
            src={photos + "familia.webp"}
            alt={en ? "The team in the agave fields" : "El equipo en los campos de maguey"}
          />
        </div>
      </section>
      <div className={s.legend} data-print="">
        <div className={s.glyph}>
          <Gold shape={s.emblem} />
        </div>
        <div>
          {c.legend.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </>
  );
}
function Products({ en }: Locale) {
  const c = copy[+en];
  const [i, choose] = useState(3);
  const agave = c.plants[i];
  const change = (step: number) => choose((n) => (n + step + 7) % 7);
  return (
    <section id="productos" className={s.products} aria-labelledby="products">
      <h2 id="products">{c.product}</h2>
      <img
        className={s.all}
        src="/assets/grulani/imprenta/siete.webp"
        width="3024"
        height="1249"
        loading="lazy"
        alt={c.plants.map((x) => x.name).join(", ")}
      />
      <div className={s.catalog} id="catalogo">
        <div role="group" aria-label={c.nav[1]} className={s.rail}>
          {c.plants.map((p, n) => (
            <button onClick={() => choose(n)} aria-pressed={i === n} key={p.name}>
              <Print id={inks[n]} />
              {p.name}
            </button>
          ))}
        </div>
        <div className={s.view}>
          <Vessel en={en} index={catalogue[i]} />
          <div className={s.detail}>
            <div className={s.switcher}>
              <button onClick={() => change(-1)} aria-label={en ? "Previous" : "Anterior"}>
                <Arrow turn={180} />
              </button>
              <span>0{i + 1} / 07</span>
              <button onClick={() => change(1)} aria-label={en ? "Next" : "Siguiente"}>
                <Arrow />
              </button>
            </div>
            <div aria-live="polite" aria-atomic="true">
              <h3>{agave.name}</h3>
              <span>{agave.species}</span>
            </div>
            <div key={i} className={s.notes}>
              <h4>{agave.notes}</h4>
              <p>{agave.taste}</p>
              <details>
                <summary>{agave.botany}</summary>
                <p>{agave.plant}</p>
              </details>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Bottle({ en }: Locale) {
  const c = copy[+en];
  return (
    <section className={s.bottle} data-print="" aria-labelledby="zapoteca">
      <div className={s.zapoteca}>
        <img loading="lazy" src="/assets/grulani/patio/shoulder.webp" alt={c.materials[2]} />
        <h2 id="zapoteca">{c.art}</h2>
      </div>
      <div className={s.story}>
        <div className={s.materials}>
          {["encino", "cedro", "vidrio"].map((f, i) => (
            <figure key={f}>
              <img loading="lazy" src={print + f + ".png"} alt="" />
              <figcaption>{c.materials[i]}</figcaption>
            </figure>
          ))}
        </div>
        <div>
          {c.vessel.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      <div className={s.foot}>
        <div>
          <h3>{c.base}</h3>
          <p>{c.roots}</p>
        </div>
        <img loading="lazy" src="/assets/grulani/patio/foot.webp" alt={c.materials[0]} />
        <Gold shape={s.rivet} />
      </div>
    </section>
  );
}
function Roots({ en }: Locale) {
  const c = copy[+en];
  return (
    <section className={s.roots} data-print="" aria-labelledby="roots">
      <div className={s.region}>
        <img
          src={photos + "camino.webp"}
          alt={en ? "Harvest in San Baltazar Guelavila" : "Cosecha en San Baltazar Guelavila"}
          loading="lazy"
        />
        <div>
          <h2 id="roots">{c.drink}</h2>
          <p>{c.land}</p>
        </div>
      </div>
      <div className={s.values}>
        {c.values.map(([v, p], i) => (
          <article key={v}>
            <img src={photos + ["cocido", "penca", "sierra"][i] + ".webp"} alt="" loading="lazy" />
            <h3>{v}</h3>
            <p>{p}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
type Panel = "mezcal" | "community" | "history";
function Reading({ en, panel, show }: Locale & { panel: Panel; show: (next: Panel) => void }) {
  const c = copy[+en],
    community = panel === "community",
    history = panel === "history";
  return (
    <>
      <Close en={en} />
      <img
        className={s.lead}
        alt=""
        src={photos + (community ? "pared" : history ? "familia" : "semilla") + ".webp"}
      />
      <div className={s.reading}>
        <h2 id="reading">{community ? c.community : history ? c.history : c.mezcal}</h2>
        {(community ? c.about : history ? c.story : [c.intro]).map((p) => (
          <p key={p}>{p}</p>
        ))}
        {!history && (
          <>
            <h3>{community ? c.benefit : c.process}</h3>
            {(community ? c.benefits : c.steps).map(([v, p]) => (
              <details key={v}>
                <summary>{v}</summary>
                <p>{p}</p>
              </details>
            ))}
            {!community && (
              <button className={s.go} onClick={() => show("history")}>
                {c.history}
                <Arrow />
              </button>
            )}
          </>
        )}
        <a
          className={s.go}
          href={community ? "#contacto" : "#catalogo"}
          onClick={(e) => e.currentTarget.closest("dialog")?.close()}
        >
          {community ? c.contact[0] : c.cta}
          <Arrow turn={45} />
        </a>
      </div>
    </>
  );
}
function Contact({ en, open }: Locale & { open: () => void }) {
  const c = copy[+en],
    t = c.contact;
  return (
    <footer data-print="" id="contacto" className={s.contact}>
      <div className={s.reach}>
        <h2>{t[0]}</h2>
        <p>{t[1]}</p>
        <address>
          <a href={"mailto:" + t[2]}>{t[2]}</a>
          <a href="tel:+525566962092">{t[3]}</a>
          <a href="https://wa.me/34669897164">{t[4]}</a>
        </address>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          location.href =
            "mailto:" +
            t[2] +
            "?subject=" +
            encodeURIComponent(c.title) +
            "&body=" +
            encodeURIComponent(data.get("name") + "\n" + data.get("email"));
        }}
      >
        <h3>{t[5]}</h3>
        <label>
          {t[6]}
          <input type="text" name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          {t[7]}
          <input type="email" name="email" autoComplete="email" required maxLength={200} />
        </label>
        <button className={s.go} title={en ? "Prepare email" : "Preparar correo"}>
          {c.submit}
          <Arrow turn={-45} />
        </button>
      </form>
      <div className={s.proud}>
        <span>{c.proud}</span>
        <img loading="lazy" src={print + "san-baltazar.png"} alt="San Baltazar Guelavila, Oaxaca" />
      </div>
      <div className={s.end}>
        <a href="#grulani" className={s.up} aria-label={c.nav[0]}>
          <Gold shape={s.emblem} />
        </a>
        <p>{c.drinkSafe}</p>
        <nav aria-label={en ? "Footer" : "Pie de página"}>
          {c.legal.slice(0, 2).map((text) => (
            <a key={text} href={"mailto:" + t[2] + "?subject=" + encodeURIComponent(text)}>
              {text}
            </a>
          ))}
          <button onClick={open} aria-haspopup="dialog">
            {c.legal[2]}
          </button>
        </nav>
      </div>
    </footer>
  );
}
export default function Imprenta() {
  const [en, language] = useState(false),
    [panel, setPanel] = useState<Panel | null>(null);
  const root = usePrint();
  const modal = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const lang = document.documentElement.lang,
      title = document.title,
      c = copy[+en];
    document.documentElement.lang = en ? "en" : "es";
    document.title = c.nav[0] + " · " + c.claim;
    return () => {
      document.documentElement.lang = lang;
      document.title = title;
    };
  }, [en]);
  useEffect(() => {
    if (panel && modal.current) {
      modal.current.showModal();
      modal.current.scrollTop = 0;
      modal.current.querySelector("button")?.focus({ preventScroll: true });
    }
  }, [panel]);
  return (
    <div ref={root} className={s.print} lang={en ? "en" : "es"}>
      <a className={s.skip} href="#tradicion">
        {en ? "Skip to content" : "Saltar al contenido"}
      </a>
      <Header en={en} flip={() => language(!en)} open={setPanel} />
      <main>
        <Cover en={en} />
        <Products en={en} />
        <Bottle en={en} />
        <Roots en={en} />
      </main>
      <Contact en={en} open={() => setPanel("history")} />
      <dialog className={s.panel} aria-labelledby="reading" ref={modal} onClose={() => setPanel(null)}>
        {panel && <Reading en={en} panel={panel} show={setPanel} />}
      </dialog>
    </div>
  );
}
