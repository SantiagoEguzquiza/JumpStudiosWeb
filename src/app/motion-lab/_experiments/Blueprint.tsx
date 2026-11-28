"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { labState } from "../_components/lab-motion";
import lab from "../lab.module.css";
import styles from "./Blueprint.module.css";

// Plano técnico en capas con CSS 3D. Las vistas cambian por CSS
// (propiedades registradas con transición); la inclinación con el puntero
// la interpola un bucle de requestAnimationFrame que solo corre mientras
// hay movimiento y escribe variables CSS, sin renderizar React.

export const MAX_TILT = 8;

export const views = [
  { id: "plan", label: "Planta" },
  { id: "iso", label: "Isométrica" },
  { id: "exploded", label: "Explosionada" },
] as const;

export type View = (typeof views)[number]["id"];

export const modules = [
  { name: "Interfaz", x: 100, y: 110, width: 180, height: 100 },
  { name: "API", x: 330, y: 110, width: 140, height: 100 },
  { name: "Servicios", x: 520, y: 110, width: 180, height: 100 },
  { name: "Datos", x: 330, y: 300, width: 140, height: 110 },
];

export const pct = (value: number, total: number) =>
  `${(value / total) * 100}%`;

// grid=false omite la grilla para que C2 pueda dibujarla como imagen.
export function BaseLayer({ grid = true }: { grid?: boolean }) {
  const minor: string[] = [];
  const major: string[] = [];
  for (let x = 20; x < 800; x += 20)
    (x % 100 ? minor : major).push(`M${x} 0V520`);
  for (let y = 20; y < 520; y += 20)
    (y % 100 ? minor : major).push(`M0 ${y}H800`);
  const ticks: string[] = [];
  for (let x = 40; x <= 760; x += 20)
    ticks.push(`M${x} 20v${x % 100 ? 6 : 12}`);

  return (
    <svg viewBox="0 0 800 520" className={styles.svg} aria-hidden="true">
      <rect className={styles.plate} width="800" height="520" />
      {grid && <path className={styles.minor} d={minor.join("")} />}
      {grid && <path className={styles.major} d={major.join("")} />}
      <rect className={styles.frame} x="20" y="20" width="760" height="480" />
      <path className={styles.frame} d={ticks.join("")} />
      {[100, 200, 300, 400, 500, 600, 700].map((x) => (
        <text key={x} className={styles.ruler} x={x} y="46">
          {x}
        </text>
      ))}
      <g className={styles.titleBlock}>
        <rect x="560" y="440" width="220" height="60" />
        <path d="M560 460H780M680 460V500" />
        <text x="572" y="455">
          JUMP STUDIOS
        </text>
        <text x="572" y="484">
          PLANO 01
        </text>
        <text x="692" y="484">
          ARQUITECTURA
        </text>
      </g>
    </svg>
  );
}

export function GuideLayer() {
  return (
    <svg viewBox="0 0 800 520" className={styles.svg} aria-hidden="true">
      <path className={styles.guide} d="M400 60V470M60 260H740" />
      <circle className={styles.guide} cx="400" cy="260" r="170" />
      <path className={styles.dimension} d="M100 86H700M100 80v12M700 80v12" />
      <text className={styles.ruler} x="400" y="78">
        600
      </text>
    </svg>
  );
}

export function PartsLayer() {
  return (
    <svg viewBox="0 0 800 520" className={styles.svg} aria-hidden="true">
      <path
        className={styles.wire}
        d="M280 160H330M470 160H520M400 210V300M610 210V355H470"
      />
      {modules.map(({ name, x, y, width, height }) => (
        <g key={name}>
          <rect
            className={name === "API" ? styles.moduleAccent : styles.module}
            x={x}
            y={y}
            width={width}
            height={height}
          />
          <path
            className={styles.detail}
            d={`M${x + 16} ${y + 24}h${width / 2}M${x + 16} ${y + 44}h${width / 3}`}
          />
        </g>
      ))}
      {[
        [330, 160],
        [520, 160],
        [400, 300],
        [470, 355],
      ].map(([cx, cy]) => (
        <circle
          key={`${cx}-${cy}`}
          className={styles.joint}
          cx={cx}
          cy={cy}
          r="5"
        />
      ))}
    </svg>
  );
}

export default function Blueprint() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>("iso");

  useEffect(() => {
    const viewport = viewportRef.current;
    const scene = sceneRef.current;
    if (!viewport || !scene) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const tick = () => {
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;
      scene.style.setProperty("--tilt-x", `${current.x.toFixed(3)}deg`);
      scene.style.setProperty("--tilt-y", `${current.y.toFixed(3)}deg`);
      const moving =
        Math.abs(target.x - current.x) > 0.01 ||
        Math.abs(target.y - current.y) > 0.01;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Solo con puntero fino y sin movimiento reducido.
    const fine = window.matchMedia("(pointer: fine)");
    const onMove = (event: PointerEvent) => {
      if (!fine.matches || labState().reduced) return;
      const rect = viewport.getBoundingClientRect();
      target.x =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2 * MAX_TILT;
      target.y =
        -((event.clientY - rect.top) / rect.height - 0.5) * 2 * MAX_TILT;
      viewport.dataset.hover = "true";
      start();
    };
    // Al salir, la escena vuelve suavemente a su estado inicial.
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      viewport.dataset.hover = "false";
      start();
    };

    viewport.addEventListener("pointermove", onMove);
    viewport.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      viewport.removeEventListener("pointermove", onMove);
      viewport.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <div className={lab.controls} role="group" aria-label="Vista del plano">
        {views.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={lab.control}
            aria-pressed={view === id}
            onClick={() => setView(id)}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        ref={viewportRef}
        className={styles.viewport}
        role="img"
        aria-label="Plano técnico de un sistema con interfaz, API, servicios y datos, dispuesto en capas de profundidad."
      >
        <div ref={sceneRef} className={styles.scene} data-view={view}>
          <div
            className={styles.layer}
            style={{ "--depth": 0 } as CSSProperties}
          >
            <BaseLayer />
          </div>
          <div
            className={styles.layer}
            style={{ "--depth": 1 } as CSSProperties}
          >
            <GuideLayer />
          </div>
          <div
            className={styles.layer}
            style={{ "--depth": 2 } as CSSProperties}
          >
            <PartsLayer />
          </div>
          <div
            className={styles.layer}
            style={{ "--depth": 3 } as CSSProperties}
          >
            {modules.map(({ name, x, y }, index) => (
              <span
                key={name}
                className={styles.note}
                style={{ left: pct(x, 800), top: pct(y, 520) }}
              >
                <span className={styles.noteIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
