"use client";

import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import styles from "./ServiceBlueprint.module.css";

// Plano de arquitectura de Software a medida (docs/06-motion.md, sección
// 12.2): un piso de grilla con cuatro módulos de vidrio conectados a un
// bloque central apilado, en CSS 3D. Las vistas separan las capas y un
// puntero fino inclina la escena; la inclinación la interpola un bucle
// de requestAnimationFrame que solo corre mientras hay movimiento.

const MAX_TILT = 8;

const views = [
  { id: "plan", label: "Planta" },
  { id: "iso", label: "Isométrica" },
  { id: "exploded", label: "Explosionada" },
] as const;

type View = (typeof views)[number]["id"];

// Iconos lineales de 24 × 24, con el trazo del texto de la tarjeta.
const icons: Record<string, ReactNode> = {
  Interfaz: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8h18M6 6h.01M8.5 6h.01M7 12h4M7 15h3M13 12h4v4h-4z" />
    </>
  ),
  API: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14" />,
  Servicios: (
    <>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1" />
    </>
  ),
  Datos: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v13c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-13M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5" />
    </>
  ),
};

// Posición de cada módulo en el piso (viewBox de 800 × 520): el punto
// donde se apoya la tarjeta (su centro en planta) y del que sale su
// conexión al núcleo.
const modules = [
  { name: "Interfaz", x: 110, y: 330, wire: "M110 330H220V300H312" },
  { name: "API", x: 250, y: 80, wire: "M250 80V130H360V172" },
  { name: "Servicios", x: 600, y: 70, wire: "M600 70V130H440V172" },
  { name: "Datos", x: 700, y: 330, wire: "M700 330H600V300H488" },
];

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

function Floor() {
  const minor: string[] = [];
  const major: string[] = [];
  for (let x = 20; x < 800; x += 20)
    (x % 100 ? minor : major).push(`M${x} 0V520`);
  for (let y = 20; y < 520; y += 20)
    (y % 100 ? minor : major).push(`M0 ${y}H800`);

  return (
    <svg viewBox="0 0 800 520" className={styles.svg} aria-hidden="true">
      <rect className={styles.plate} width="800" height="520" rx="12" />
      <path className={styles.minor} d={minor.join("")} />
      <path className={styles.major} d={major.join("")} />
      <rect className={styles.edgeGlow} width="800" height="520" rx="12" />
      <rect className={styles.edge} width="800" height="520" rx="12" />
      <path
        className={styles.wire}
        d={modules.map(({ wire }) => wire).join("")}
      />
      {modules.map(({ name, x, y }) => (
        <circle key={name} className={styles.joint} cx={x} cy={y} r="5" />
      ))}
      <g className={styles.plaque}>
        <rect x="520" y="430" width="250" height="60" rx="6" />
        <text x="538" y="456">
          ARQUITECTURA DEL SISTEMA
        </text>
        <circle cx="542" cy="472" r="3.5" />
        <text x="552" y="477">
          v1.0.0
        </text>
      </g>
    </svg>
  );
}

export default function ServiceBlueprint() {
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

    // Solo con puntero fino y sin movimiento reducido. En pantallas
    // táctiles el gesto es scroll: la escena no se inclina.
    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !fine.matches || reduced.matches)
        return;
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
    <div className={styles.blueprint}>
      <div
        ref={viewportRef}
        className={styles.viewport}
        role="img"
        aria-label="Arquitectura de un sistema: interfaz, API, servicios y datos conectados a un núcleo central."
      >
        <div ref={sceneRef} className={styles.scene} data-view={view}>
          <div className={styles.floor}>
            <Floor />
          </div>

          {/* Núcleo: tres capas; las dos inferiores con brillo verde. */}
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className={
                index < 2 ? `${styles.slab} ${styles.lit}` : styles.slab
              }
              style={{ "--n": index } as CSSProperties}
            >
              {index === 2 && (
                <Image
                  src="/assets/logos/jump-isologo-verde.svg"
                  alt=""
                  width={2048}
                  height={2048}
                  className={styles.logo}
                />
              )}
            </div>
          ))}

          {/* Módulos: tarjetas que se giran hacia la cámara desde su
              punto de apoyo en el piso. */}
          {modules.map(({ name, x, y }) => (
            <div
              key={name}
              className={styles.card}
              style={{ left: pct(x, 800), top: pct(y, 520) }}
            >
              <span className={styles.cardName}>{name}</span>
              <svg
                className={styles.icon}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                {icons[name]}
              </svg>
            </div>
          ))}
        </div>
      </div>

      {/* Equivalente táctil y de teclado de la inclinación. */}
      <div className={styles.views} role="group" aria-label="Vista del plano">
        {views.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            className={styles.view}
            aria-pressed={view === id}
            onClick={() => setView(id)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
