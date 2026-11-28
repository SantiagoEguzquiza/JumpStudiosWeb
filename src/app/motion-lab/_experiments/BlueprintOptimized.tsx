"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { labState } from "../_components/lab-motion";
import lab from "../lab.module.css";
import {
  BaseLayer,
  GuideLayer,
  MAX_TILT,
  PartsLayer,
  modules,
  pct,
  views,
  type View,
} from "./Blueprint";
import base from "./Blueprint.module.css";
import styles from "./BlueprintOptimized.module.css";

// C2: el mismo plano que C con optimizaciones que se activan por separado
// para medir su efecto. C se conserva sin cambios como referencia.
const optimizations = [
  {
    id: "direct",
    label: "Transformación directa",
    detail:
      "La inclinación se escribe en el transform de la escena y de las cuatro etiquetas, no en variables heredadas por todo el árbol SVG.",
  },
  {
    id: "strokes",
    label: "Trazos escalables",
    detail: "Sin vector-effect: non-scaling-stroke en las capas 3D.",
  },
  {
    id: "raster",
    label: "Grilla como imagen",
    detail: "La grilla de la base es un fondo SVG repetido, no 64 trazos.",
  },
  {
    id: "contain",
    label: "Contención",
    detail: "contain: strict en el visor y backface-visibility: hidden.",
  },
  {
    id: "notes",
    label: "Etiquetas sin capa completa",
    detail:
      "Las etiquetas se elevan una a una; desaparece una capa 3D transparente del tamaño del plano.",
  },
  {
    id: "compact",
    label: "Plano compacto",
    detail:
      "40rem en lugar de 56rem. Reduce el área que se compone en cada fotograma; cambia el diseño, solo para comparar.",
  },
] as const;

type Optimization = (typeof optimizations)[number]["id"];

function notes(className: string) {
  return modules.map(({ name, x, y }, index) => (
    <span
      key={name}
      className={className}
      style={{ left: pct(x, 800), top: pct(y, 520) }}
      data-note
    >
      <span className={base.noteIndex}>
        {String(index + 1).padStart(2, "0")}
      </span>
      {name}
    </span>
  ));
}

export default function BlueprintOptimized() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const [view, setView] = useState<View>("iso");
  const [enabled, setEnabled] = useState<Record<Optimization, boolean>>({
    // Activadas por defecto solo las que no empeoraron las mediciones.
    direct: false,
    strokes: true,
    raster: false,
    contain: false,
    notes: true,
    compact: false,
  });

  useEffect(() => {
    const viewport = viewportRef.current;
    const scene = sceneRef.current;
    if (!viewport || !scene) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const write = () => {
      const x = `${current.x.toFixed(3)}deg`;
      const y = `${current.y.toFixed(3)}deg`;
      if (viewport.dataset.direct === "true") {
        // Solo cambian cinco elementos; el resto del árbol no se recalcula.
        scene.style.transform = `rotateX(calc(var(--view-rx) + ${y})) rotateZ(calc(var(--view-rz) + ${x}))`;
        // Las etiquetas sueltas conservan su elevación en Z.
        const lift =
          viewport.dataset.notes === "true"
            ? "translateZ(calc(3 * (var(--spread) + var(--lift)) * var(--w) * 0.05)) "
            : "";
        scene.querySelectorAll<HTMLElement>("[data-note]").forEach((note) => {
          note.style.transform = `${lift}rotateZ(calc(-1 * (var(--view-rz) + ${x}))) rotateX(calc(-1 * (var(--view-rx) + ${y}))) translateY(calc(-100% - 8px))`;
        });
      } else {
        scene.style.setProperty("--tilt-x", x);
        scene.style.setProperty("--tilt-y", y);
      }
    };

    const tick = () => {
      current.x += (target.x - current.x) * 0.12;
      current.y += (target.y - current.y) * 0.12;
      write();
      const moving =
        Math.abs(target.x - current.x) > 0.01 ||
        Math.abs(target.y - current.y) > 0.01;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const fine = window.matchMedia("(pointer: fine)");
    const onMove = (event: PointerEvent) => {
      // En pantallas táctiles el gesto es scroll: no se inclina la escena.
      if (event.pointerType === "touch" || !fine.matches || labState().reduced)
        return;
      const rect = viewport.getBoundingClientRect();
      target.x =
        ((event.clientX - rect.left) / rect.width - 0.5) * 2 * MAX_TILT;
      target.y =
        -((event.clientY - rect.top) / rect.height - 0.5) * 2 * MAX_TILT;
      viewport.dataset.hover = "true";
      start();
    };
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

  // Al alternar el modo directo se limpian los estilos del modo anterior.
  const toggle = (id: Optimization) => {
    const scene = sceneRef.current;
    if (id === "direct" && scene) {
      scene.style.removeProperty("transform");
      scene.style.removeProperty("--tilt-x");
      scene.style.removeProperty("--tilt-y");
      scene
        .querySelectorAll<HTMLElement>("[data-note]")
        .forEach((note) => note.style.removeProperty("transform"));
    }
    setEnabled({ ...enabled, [id]: !enabled[id] });
  };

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

      <fieldset className={styles.options}>
        <legend className={styles.legend}>Optimizaciones</legend>
        {optimizations.map(({ id, label, detail }) => (
          <label key={id} className={styles.option}>
            <input
              type="checkbox"
              checked={enabled[id]}
              data-optimization={id}
              onChange={() => toggle(id)}
            />
            <span>
              <span className={styles.optionLabel}>{label}</span>
              <span className={styles.optionDetail}>{detail}</span>
            </span>
          </label>
        ))}
      </fieldset>

      <div
        ref={viewportRef}
        className={`${base.viewport} ${styles.viewport}`}
        role="img"
        aria-label="Plano técnico de un sistema con interfaz, API, servicios y datos, dispuesto en capas de profundidad."
        data-direct={enabled.direct}
        data-strokes={enabled.strokes}
        data-raster={enabled.raster}
        data-contain={enabled.contain}
        data-notes={enabled.notes}
        data-compact={enabled.compact}
      >
        <div ref={sceneRef} className={base.scene} data-view={view}>
          <div
            className={`${base.layer} ${styles.layer}`}
            style={{ "--depth": 0 } as CSSProperties}
          >
            <BaseLayer grid={!enabled.raster} />
            {enabled.raster && <div className={styles.gridImage} />}
          </div>
          <div
            className={`${base.layer} ${styles.layer}`}
            style={{ "--depth": 1 } as CSSProperties}
          >
            <GuideLayer />
          </div>
          <div
            className={`${base.layer} ${styles.layer}`}
            style={{ "--depth": 2 } as CSSProperties}
          >
            <PartsLayer />
          </div>
          {enabled.notes ? (
            notes(`${base.note} ${styles.floating}`)
          ) : (
            <div
              className={`${base.layer} ${styles.layer}`}
              style={{ "--depth": 3 } as CSSProperties}
            >
              {notes(base.note)}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
