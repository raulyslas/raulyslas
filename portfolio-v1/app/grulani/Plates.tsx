"use client";

import { useState } from "react";
import s from "./case.module.css";

export const varieties = ["Espadín", "Coyote", "Jabalí", "Tepeztate", "Lumbre", "Tobalá", "Tobasiche"];
const spreads = ["Cover", "A new tradition", "The range", "The Zapoteca bottle"];
const pages = [1, 3, 4, 6];

export function Picker({
  options,
  name,
  index,
  change,
}: {
  options: string[];
  name: string;
  index: number;
  change: (index: number) => void;
}) {
  return (
    <div className={s.picker}>
      <button
        aria-label={"Previous " + name}
        onClick={() => change((index + options.length - 1) % options.length)}
      >
        ←
      </button>
      <select value={index} aria-label={name} onChange={(e) => change(Number(e.target.value))}>
        {options.map((label, i) => (
          <option key={label} value={i}>
            {label}
          </option>
        ))}
      </select>
      <button aria-label={"Next " + name} onClick={() => change((index + 1) % options.length)}>
        →
      </button>
    </div>
  );
}

function Gallery({ book }: { book: boolean }) {
  const [index, setIndex] = useState(0);
  const options = book ? spreads : varieties;
  const file = book ? "book-" + pages[index] : "label-" + (index + 1);
  return (
    <div className={book ? s.book : s.artwork}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={"/assets/grulani/" + file + ".webp"}
        alt={
          options[index] + (book ? " — Grulani sales booklet" : " — unfolded label with distillation notes")
        }
      />
      <div>
        <Picker name={book ? "booklet page" : "label"} options={options} index={index} change={setIndex} />
        <span aria-live="polite">
          {index + 1} / {options.length}
        </span>
      </div>
    </div>
  );
}

export function Labels() {
  return <Gallery book={false} />;
}
export function Booklet() {
  return <Gallery book />;
}
