"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState, type FormEvent } from "react";
import { collection, stages } from "../archive";
import { GRANA } from "../../Grana";
import Vessel from "../Vessel";
import { home } from "./text";
import s from "./piramide.module.css";

const photos = "/assets/grulani/fuego/";
const order = [5, 1, 2, 0, 3, 6, 4];

function useSun() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const parts = Array.from(root.current!.querySelectorAll<HTMLElement>("[data-foil]"));
    let frame = 0;
    function draw() {
      frame = 0;
      for (const part of parts) {
        if (media.matches) {
          part.style.removeProperty("--light");
          part.style.removeProperty("--travel");
          continue;
        }
        const { top, height, bottom } = part.getBoundingClientRect();
        if (bottom < 0 || top > innerHeight) continue;
        const t = (innerHeight - top) / (innerHeight + height);
        part.style.setProperty("--light", (t * 240 - 78).toFixed(2) + "%");
        part.style.setProperty("--travel", String(t - 0.5));
      }
    }
    function refresh() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    draw();
    media.addEventListener("change", refresh);
    window.addEventListener("resize", refresh);
    window.addEventListener("scroll", refresh, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      media.removeEventListener("change", refresh);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("scroll", refresh);
    };
  }, []);
  return root;
}

function Dot() {
  return <i aria-hidden="true" className={s.dot} data-foil="" />;
}
function Steps() {
  return <div aria-hidden="true" className={s.steps} />;
}
function Text({ copy }: { copy: string[] }) {
  return copy.map((p, i) => <p key={i}>{p}</p>);
}
function Stamp() {
  return <span aria-hidden="true" data-foil="" className={s.stamp} />;
}
function Inquiry({ en }: { en: boolean }) {
  const [draft, setDraft] = useState(false);
  function prepare(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const title = en ? "Grulani catalogue" : "Catálogo de Grulani";
    const request = en
      ? "Hello, could you send me the Grulani catalogue?"
      : "Hola, ¿podrían enviarme el catálogo de Grulani?";
    const url =
      "mailto:hola@grulani.com?subject=" +
      encodeURIComponent(title) +
      "&body=" +
      encodeURIComponent(request + "\n\n" + data.get("name") + "\n" + data.get("email"));
    setDraft(true);
    location.href = url;
  }
  return (
    <form className={s.request} onSubmit={prepare} onInput={() => setDraft(false)}>
      <div>
        <label>
          {en ? "Name" : "Nombre"}
          <input name="name" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          {en ? "Email" : "Correo electrónico"}
          <input name="email" type="email" required autoComplete="email" maxLength={180} />
        </label>
      </div>
      <button className={s.gold} data-foil="">
        {en ? "Request by email" : "Pedir por correo"}
      </button>
      <small role="status">
        {draft &&
          (en
            ? "Send the draft in your email app or write to hola@grulani.com."
            : "Envía el borrador desde tu correo o escribe a hola@grulani.com.")}
      </small>
    </form>
  );
}

export default function Piramide() {
  const root = useSun();
  const [en, language] = useState(false);
  const [index, select] = useState(0);
  const [open, toggle] = useState(false);
  const [community, showCommunity] = useState(false);
  const modal = useRef<HTMLDialogElement>(null);
  const lang = en ? 1 : 0,
    c = home[lang],
    item = collection[index];
  useEffect(() => {
    const html = document.documentElement,
      previous = html.lang,
      title = document.title;
    html.lang = en ? "en" : "es";
    document.title = "Grulani · " + c.tradition;
    return () => {
      html.lang = previous;
      document.title = title;
    };
  }, [en, c]);
  function more(group: boolean) {
    toggle(false);
    showCommunity(group);
    const dialog = modal.current!;
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  return (
    <div
      ref={root}
      lang={en ? "en" : "es"}
      className={s.page}
      style={{ "--red": GRANA } as React.CSSProperties}
    >
      <a className={s.skip} href="#tradicion">
        {en ? "Skip to content" : "Saltar al contenido"}
      </a>
      <header id="grulani" className={s.head}>
        <div className={s.trim}>
          <a href="#catalogo" aria-label={en ? "Browse mezcals" : "Ver mezcales"}>
            <svg
              aria-hidden="true"
              width="23"
              height="23"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M1 3h4l3 13h11l3-10H6M9 10h11" />
              <circle cx="10" cy="20" r="1.3" />
              <circle cx="18" cy="20" r="1.3" />
            </svg>
          </a>
        </div>
        <nav aria-label={en ? "Main" : "Principal"}>
          <a className={s.top} href="#grulani" onClick={() => toggle(false)} aria-current="page">
            {c.nav[0]}
          </a>
          <div id="enlaces" data-open={open}>
            <button onClick={() => more(false)} aria-haspopup="dialog">
              {c.nav[1]}
            </button>
            <a href="#catalogo" onClick={() => toggle(false)}>
              {c.nav[2]}
            </a>
            <button onClick={() => more(true)} aria-haspopup="dialog">
              {c.nav[3]}
            </button>
          </div>
          <button lang={en ? "es" : "en"} className={s.lang} onClick={() => language(!en)}>
            {en ? "Español" : "English"}
          </button>
          <button
            className={s.menu}
            aria-label={en ? "Menu" : "Menú"}
            aria-expanded={open}
            aria-controls="enlaces"
            onClick={() => toggle(!open)}
          >
            {open ? (
              "×"
            ) : (
              <svg width="26" height="18" viewBox="0 0 26 18" aria-hidden="true">
                <path d="M0 4H26M0 14H26" stroke="currentColor" strokeWidth="2" />
              </svg>
            )}
          </button>
        </nav>
      </header>
      <main>
        <section aria-labelledby="nombre" className={s.cover} data-foil="">
          <div className={s.field}>
            <img
              src={photos + "jimador.jpg"}
              fetchPriority="high"
              alt={en ? "A jimador harvests agave in Oaxaca" : "Un jimador cosecha maguey en Oaxaca"}
            />
            <Stamp />
          </div>
          <h1 id="nombre">
            <span className={s.logo} data-foil="">
              <span className={s.sr}>Grulani · Mezcal artesanal</span>
            </span>
          </h1>
        </section>
        <section id="tradicion" className={s.tradition}>
          <span className={s.corner} />
          <span className={s.sun} data-foil="" />
          <span className={s.moon} data-foil="" />
          <Dot />
          <div className={s.copy}>
            <h2>{c.tradition}</h2>
            <Text copy={c.origin} />
          </div>
          <div className={s.rise}>
            <Steps />
            <Dot />
          </div>
        </section>
        <section id="leyenda" className={s.legend}>
          <div className={s.family} data-foil="" role="group" aria-label={c.catalogue}>
            {order.map((id, i) => (
              <a
                href="#catalogo"
                key={id}
                onClick={() => select(id)}
                style={{ "--layer": Math.abs(3 - i) } as React.CSSProperties}
              >
                <img
                  src={photos + "row-" + collection[id].plate + ".webp"}
                  alt={collection[id].name}
                  width="654"
                  height="872"
                />
              </a>
            ))}
          </div>
          <div className={s.copy}>
            <h2>{c.legend}</h2>
            <Text copy={c.mexico} />
          </div>
          <Dot />
          <h2>{c.catalogue}</h2>
          <a className={s.gold} href="#catalogo" data-foil="">
            {c.visit}
          </a>
        </section>
        <section id="catalogo" aria-labelledby="zapoteca-title" className={s.catalogue}>
          <div className={s.rail} role="group" aria-label={en ? "Select a mezcal" : "Elige un mezcal"}>
            {collection.map((agave, i) => (
              <button key={i} aria-pressed={i === index} onClick={() => select(i)}>
                {agave.name}
              </button>
            ))}
          </div>
          <div className={s.split} id="zapoteca">
            <div className={s.gallery}>
              <div className={s.object}>
                <Vessel en={en} index={index} />
                <div className={s.notes} aria-live="polite">
                  <h3>{item.name}</h3>
                  <i>{item.species || (en ? "Wild maguey" : "Maguey silvestre")}</i>
                  <p>{item.notes[lang]}</p>
                </div>
              </div>
            </div>
            <div className={s.wall}>
              <div className={s.art}>
                <Dot />
                <h2 id="zapoteca-title">{c.art}</h2>
                <Text copy={c.zapotec} />
              </div>
              <div className={s.samples}>
                {["encino", "cedro", "vidrio"].map((id, i) => (
                  <figure key={id}>
                    <img src={photos + id + ".png"} width="100" height="100" loading="lazy" alt="" />
                    <figcaption>{c.materials[i]}</figcaption>
                  </figure>
                ))}
              </div>
              <div className={s.foot}>
                <Dot />
                <h2>{c.foot}</h2>
                <p>{c.roots}</p>
              </div>
            </div>
          </div>
        </section>
        <section className={s.roots} id="raices">
          <Steps />
          <div className={s.copy}>
            <h2>{c.drink}</h2>
            <p>{c.spirit}</p>
          </div>
          <div className={s.values}>
            {c.values.map(([title, text]) => (
              <article key={title}>
                <Steps />
                <Dot />
                <Stamp />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="contacto" className={s.contact}>
          <Steps />
          <Dot />
          <h2>{c.contact}</h2>
          <p>{c.invitation}</p>
          <div className={s.addresses}>
            {[
              ["mailto:hola@grulani.com", "hola@grulani.com", "M3 6H21V19H3ZM3 6L12 13L21 6"],
              [
                "tel:+525566962092",
                "México +52 55 6696 2092",
                "M5 3L9 3L11 8L8 10Q10 14 14 16L16 13L21 15V19Q20 22 15 20Q5 16 3 6Z",
              ],
              [
                "https://wa.me/34669897164",
                "WhatsApp +34 669 897 164",
                "M4 20L5 16A9 9 0 1 1 9 20L4 21ZM8 9Q9 15 15 16",
              ],
            ].map(([href, name, path]) => (
              <a href={href} key={href}>
                <svg
                  aria-hidden="true"
                  width="34"
                  height="34"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <path d={path} />
                </svg>
                {name}
              </a>
            ))}
          </div>
          <p>{c.form}</p>
          <Inquiry en={en} key={lang} />
        </section>
      </main>
      <footer className={s.footer}>
        <Steps />
        <Dot />
        <a href="#grulani" aria-label={en ? "Back to top" : "Volver al inicio"}>
          <Stamp />
        </a>
        <strong>{c.proud}</strong>
        <img
          alt="San Baltazar Guélavila, Oaxaca"
          src={photos + "san-baltazar.png"}
          width="600"
          height="58"
        />
        <div>
          <a href="https://www.facebook.com/grulani/">Facebook</a>
          <a href="https://www.instagram.com/mezcalgrulani/">Instagram</a>
          <a href="https://twitter.com/mezcalgrulani">Twitter</a>
        </div>
        <p>{c.responsible}</p>
        <div>
          <button onClick={() => more(false)}>Blog</button>
          <a href="mailto:hola@grulani.com?subject=Aviso%20de%20privacidad">
            {en ? "Request privacy notice" : "Solicitar aviso de privacidad"}
          </a>
          <a href="mailto:hola@grulani.com?subject=Terminos%20y%20condiciones">
            {en ? "Request terms and conditions" : "Solicitar términos y condiciones"}
          </a>
        </div>
      </footer>
      <dialog
        className={s.dialog}
        aria-labelledby="more-title"
        ref={modal}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <div>
          <button
            className={s.close}
            aria-label={en ? "Close" : "Cerrar"}
            onClick={() => modal.current?.close()}
          >
            ×
          </button>
          <h2 id="more-title">{c.nav[community ? 3 : 1]}</h2>
          {community ? (
            <>
              <img
                src="/assets/grulani/patio/valle.webp"
                alt={en ? "The agave fields" : "Los campos de agave"}
              />
              <Text copy={c.community} />
            </>
          ) : (
            <>
              <p>{c.intro}</p>
              {stages.map((step) => (
                <article key={step.image}>
                  <img loading="lazy" alt="" src={"/assets/grulani/patio/" + step.image + ".webp"} />
                  <div>
                    <h3>{step.title[lang]}</h3>
                    <p>{step.detail[lang]}</p>
                  </div>
                </article>
              ))}
            </>
          )}
          <a
            className={s.gold}
            href={community ? "#contacto" : "#catalogo"}
            onClick={() => modal.current?.close()}
          >
            {community ? c.contact : c.visit}
          </a>
        </div>
      </dialog>
    </div>
  );
}
