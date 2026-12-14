"use client";

import { Children, type ReactNode, useEffect, useRef, useState } from "react";
import s from "./case.module.css";

const tabs = [
  ["introduction", "Introduction"],
  ["identity", "Identity"],
  ["materials", "Materials & labels"],
  ["bottle", "The bottle"],
  ["launch", "Launch"],
];

export default function CaseTabs({ children }: { children: ReactNode }) {
  const [selected, select] = useState(0);
  const bar = useRef<HTMLDivElement>(null);
  const [scroll, setScroll] = useState({ left: false, right: false });

  useEffect(() => {
    const row = bar.current!;
    const edges = () =>
      setScroll({
        left: row.scrollLeft > 2,
        right: row.scrollWidth - row.clientWidth - row.scrollLeft > 2,
      });
    function sync() {
      const hash = location.hash.slice(1);
      const index = tabs.findIndex(([id]) => id === hash);
      if (hash === "top" || hash === "case-tabs") {
        document.getElementById(hash)?.scrollIntoView();
        return;
      }
      select(Math.max(0, index));
      requestAnimationFrame(() => {
        if (index < 0) return window.scrollTo(0, 0);
        const button = row.children[index] as HTMLElement;
        row.scrollLeft = button.offsetLeft + (button.offsetWidth - row.clientWidth) / 2;
        row.parentElement!.parentElement!.scrollIntoView({ block: "start" });
      });
    }
    const observer = new ResizeObserver(edges);
    observer.observe(row);
    row.addEventListener("scroll", edges, { passive: true });
    window.addEventListener("hashchange", sync);
    sync();
    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", edges);
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  function activate(i: number, keyboard = false) {
    const hash = "#" + tabs[i][0];
    if (location.hash !== hash) location.assign(hash);
    else bar.current?.parentElement?.parentElement?.scrollIntoView();
    if (keyboard) (bar.current?.children[i] as HTMLElement)?.focus({ preventScroll: true });
  }
  const id = tabs[selected][0];
  return (
    <section aria-label="Grulani case study sections">
      <div className={s.tabBar} id="case-tabs">
        {scroll.left && (
          <button
            className={s.earlier}
            aria-label="Earlier sections"
            onClick={() => bar.current?.scrollBy({ left: -230 })}
          >
            ‹
          </button>
        )}
        <div className={s.tabList} ref={bar} role="tablist" aria-label="Case study sections">
          {tabs.map(([key, title], i) => (
            <button
              key={key}
              type="button"
              role="tab"
              id={key + "-tab"}
              aria-selected={i === selected}
              aria-controls={key + "-panel"}
              tabIndex={i === selected ? 0 : -1}
              onClick={() => activate(i)}
              onKeyDown={(e) => {
                const next = {
                  ArrowRight: (i + 1) % tabs.length,
                  ArrowLeft: (i + tabs.length - 1) % tabs.length,
                  Home: 0,
                  End: tabs.length - 1,
                };
                if (Object.hasOwn(next, e.key)) {
                  e.preventDefault();
                  activate(next[e.key as keyof typeof next], true);
                }
              }}
            >
              {title}
            </button>
          ))}
        </div>
        {scroll.right && (
          <button
            className={s.later}
            aria-label="More sections"
            onClick={() => bar.current?.scrollBy({ left: 230 })}
          >
            ›
          </button>
        )}
      </div>
      <div
        className={s.tabPanel}
        key={id}
        role="tabpanel"
        id={id + "-panel"}
        aria-labelledby={id + "-tab"}
        tabIndex={0}
      >
        {Children.toArray(children)[selected]}
      </div>
    </section>
  );
}
