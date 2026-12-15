"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useState } from "react";
import type { createStudio } from "../studio";
import { collection } from "./archive";
import s from "./patio.module.css";

type Model = Awaited<ReturnType<typeof createStudio>>;
function Turn({ reverse = false }: { reverse?: boolean }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 26 26"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      style={{ transform: reverse ? "scaleX(-1)" : undefined }}
    >
      <path d="M8 16C-1 13 3 7 13 7s15 7 3 10m3-4-4 4 5 3" />
    </svg>
  );
}

export default function Vessel({ index, en }: { index: number; en: boolean }) {
  const { plate, name } = collection[index];
  const node = useRef<HTMLCanvasElement>(null);
  const view = useRef<Model>(undefined);
  const [scene, setScene] = useState<Model>();
  const [ready, setReady] = useState<number>();
  const [failed, setFailed] = useState(false);
  const [raised, setRaised] = useState(false);
  const [back, setBack] = useState(false);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  useEffect(() => {
    const canvas = node.current!;
    const ctl = new AbortController();
    function fallback() {
      if (!ctl.signal.aborted) {
        ctl.abort();
        view.current = undefined;
        setFailed(true);
      }
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        import("../studio")
          .then(({ createStudio }) => createStudio(canvas, ctl.signal))
          .then((v) => {
            if (!ctl.signal.aborted) {
              view.current = v;
              setScene(v);
            }
          })
          .catch(fallback);
      },
      { rootMargin: "450px" },
    );
    io.observe(canvas);
    canvas.addEventListener("webglcontextlost", fallback);
    return () => {
      io.disconnect();
      ctl.abort();
      canvas.removeEventListener("webglcontextlost", fallback);
      view.current = undefined;
    };
  }, []);
  useEffect(() => {
    if (!scene) return;
    let current = true;
    scene
      .variety(plate)
      .then((ok) => {
        if (ok && current) setReady(plate);
      })
      .catch(() => {
        if (current) setFailed(true);
      });
    return () => {
      current = false;
    };
  }, [scene, plate]);
  // Keep the current frame and controls until the replacement ink has loaded.
  const visible = !!scene && ready !== undefined && !failed;
  const displayed = collection.find((item) => item.plate === ready)?.name ?? name;
  function lift() {
    view.current?.raise(!raised);
    setRaised(!raised);
    setBack(false);
  }
  function reset() {
    view.current?.reset();
    setRaised(false);
    setBack(false);
  }
  function turn(dir: number) {
    view.current?.move(dir * 0.45, 0);
  }
  const label = en
    ? "Drag or use the arrow keys to turn, space to lift, Home to reset."
    : "Arrastra o usa las flechas para girar, espacio para levantar e Inicio para restablecer.";
  return (
    <div
      className={s.vessel}
      data-vessel={failed ? "still" : visible ? (ready === plate ? "ready" : "changing") : "loading"}
    >
      <div className={s.stage}>
        {!visible && (
          <img
            className={s.still}
            loading="lazy"
            src={`/assets/grulani/fuego/bottle-${plate}.webp`}
            alt={"Grulani " + name}
          />
        )}
        <canvas
          ref={node}
          role="img"
          aria-label={displayed + ". " + label}
          aria-hidden={!visible}
          tabIndex={visible ? 0 : -1}
          onPointerDown={(e) => {
            if (!visible || !e.isPrimary || e.button !== 0) return;
            drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onLostPointerCapture={() => (drag.current = null)}
          onPointerMove={(e) => {
            const last = drag.current;
            if (!last || last.id !== e.pointerId) return;
            view.current?.move((e.clientX - last.x) * 0.012, (e.clientY - last.y) * 0.007);
            last.x = e.clientX;
            last.y = e.clientY;
          }}
          onKeyDown={(e) => {
            switch (e.key) {
              case "ArrowLeft":
                turn(-1);
                break;
              case "ArrowRight":
                turn(1);
                break;
              case "ArrowUp":
                view.current?.move(0, 0.15);
                break;
              case "ArrowDown":
                view.current?.move(0, -0.15);
                break;
              case " ":
                lift();
                break;
              case "Home":
                reset();
                break;
              default:
                return;
            }
            e.preventDefault();
          }}
        />
        {visible && (
          <>
            <button
              className={s.rotateLeft}
              aria-label={en ? "Rotate left" : "Girar a la izquierda"}
              onClick={() => turn(-1)}
            >
              <Turn reverse />
            </button>
            <button
              className={s.rotateRight}
              aria-label={en ? "Rotate right" : "Girar a la derecha"}
              onClick={() => turn(1)}
            >
              <Turn />
            </button>
          </>
        )}
      </div>
      <div className={s.controls}>
        {visible ? (
          <>
            <button
              aria-pressed={back}
              onClick={() => {
                scene.view(back ? "bottle" : "back");
                setBack(!back);
              }}
            >
              {back ? (en ? "Front" : "Frente") : en ? "Back label" : "Ver dorso"}
            </button>
            <button aria-pressed={raised} onClick={lift}>
              {raised ? (en ? "Set down" : "Apoyar botella") : en ? "Lift bottle" : "Separar la base"}
            </button>
            <button onClick={reset}>{en ? "Reset" : "Reiniciar"}</button>
          </>
        ) : (
          <span role="status">
            {failed
              ? en
                ? "Still view"
                : "Vista estática"
              : en
                ? "Loading 3D view…"
                : "Cargando vista 3D…"}
          </span>
        )}
      </div>
    </div>
  );
}
