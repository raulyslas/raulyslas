"use client";

import { useEffect, useRef, useState } from "react";
import { Picker, varieties } from "./Plates";
import type { createStudio } from "./studio";
import s from "./bottle.module.css";

type Studio = Awaited<ReturnType<typeof createStudio>>;

export default function Bottle() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Studio>(undefined);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");
  const [index, setIndex] = useState(0);
  const [raised, setRaised] = useState(false);
  const [detail, setDetail] = useState<"bottle" | "back" | "stopper">("bottle");
  const [zoom, setZoom] = useState(false);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);

  useEffect(() => {
    const node = canvas.current!;
    const controller = new AbortController();
    function fallback() {
      if (controller.signal.aborted) return;
      controller.abort();
      scene.current = undefined;
      setStatus("fallback");
    }
    node.addEventListener("webglcontextlost", fallback);
    import("./studio")
      .then(({ createStudio }) => createStudio(node, controller.signal))
      .then(async (view) => {
        if (!view || controller.signal.aborted) return;
        const requested = new URLSearchParams(location.search).get("agave");
        const selected = varieties.findIndex(
          (name) =>
            name
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .toLowerCase() === requested,
        );
        if (selected > 0 && (await view.variety(selected))) {
          if (controller.signal.aborted) return;
          setIndex(selected);
        }
        if (controller.signal.aborted) return;
        scene.current = view;
        setStatus("ready");
      })
      .catch(fallback);
    return () => {
      node.removeEventListener("webglcontextlost", fallback);
      controller.abort();
      scene.current = undefined;
    };
  }, []);

  function show(next: typeof detail) {
    scene.current?.view(next);
    setDetail(next);
    setZoom(false);
  }
  function lift() {
    setDetail("bottle");
    scene.current?.raise(!raised);
    setRaised(!raised);
    setZoom(false);
  }
  function reset() {
    setDetail("bottle");
    scene.current?.reset();
    setRaised(false);
    setZoom(false);
  }
  return (
    <div data-bottle={status} className={s.viewer}>
      <div className={s.stage} data-close={zoom || detail !== "bottle"}>
        {status !== "ready" && (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={raised ? "/assets/grulani/separated.webp" : "/assets/grulani/espadin.webp"}
            alt={
              raised
                ? "Archival render of the Zapoteca above its oak base"
                : "Original photograph of the Espadín bottle"
            }
          />
        )}
        <canvas
          ref={canvas}
          hidden={status !== "ready"}
          role="img"
          tabIndex={status === "ready" ? 0 : -1}
          aria-label={`Interactive ${varieties[index]} bottle. Drag or use arrow keys to turn, space to lift, Home to reset.`}
          onPointerDown={(e) => {
            if (!e.isPrimary || e.button !== 0) return;
            drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
            e.currentTarget.setPointerCapture(e.pointerId);
          }}
          onLostPointerCapture={() => {
            drag.current = null;
          }}
          onPointerMove={(e) => {
            const from = drag.current;
            if (!from || e.pointerId !== from.id) return;
            scene.current?.move((e.clientX - from.x) * 0.012, (e.clientY - from.y) * 0.007);
            from.x = e.clientX;
            from.y = e.clientY;
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowLeft") scene.current?.move(-0.3, 0);
            else if (e.key === "ArrowRight") scene.current?.move(0.3, 0);
            else if (e.key === "ArrowUp") scene.current?.move(0, 0.14);
            else if (e.key === "ArrowDown") scene.current?.move(0, -0.14);
            else if (e.key === " ") lift();
            else if (e.key === "Home") reset();
            else return;
            e.preventDefault();
          }}
        />
        {status === "ready" && (
          <>
            <div className={s.fade} aria-hidden="true" />
            <span className={s.hint}>Drag to turn</span>
            <div className={s.details}>
              {(["back", "stopper"] as const).map((item) => {
                const name =
                  item === detail ? "View bottle" : item === "back" ? "Back label" : "View stopper";
                return (
                  <button type="button" key={item} onClick={() => show(item === detail ? "bottle" : item)}>
                    {name}
                  </button>
                );
              })}
            </div>
            <div className={s.tools}>
              <button type="button" aria-label="Reset view" title="Reset view" onClick={reset}>
                ↺
              </button>
              <button
                type="button"
                aria-label={zoom ? "Zoom out" : "Zoom in"}
                title={zoom ? "Zoom out" : "Zoom in"}
                onClick={() => {
                  scene.current?.magnify(!zoom);
                  setZoom(!zoom);
                }}
              >
                {zoom ? "−" : "+"}
              </button>
            </div>
          </>
        )}
      </div>
      <div className={s.controls}>
        {status === "ready" ? (
          <Picker
            options={varieties}
            name="agave"
            index={index}
            change={(i) => {
              const current = scene.current;
              current
                ?.variety(i)
                .then((applied) => {
                  if (applied && scene.current === current) setIndex(i);
                })
                .catch(() => {
                  if (scene.current === current) setStatus("fallback");
                });
            }}
          />
        ) : (
          <span role="status">{status === "loading" ? "Loading 3D view…" : "Archive views"}</span>
        )}
        <button className={s.lift} type="button" onClick={lift} disabled={status === "loading"}>
          <span aria-hidden="true">{raised ? "↓" : "↑"}</span>
          {status === "fallback"
            ? raised
              ? "Show photo"
              : "Show base"
            : raised
              ? "Replace bottle"
              : "Lift bottle"}
        </button>
      </div>
    </div>
  );
}
