"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ProcessFlow.module.css";

// Diagrama de «Cómo trabajamos» (docs/06-motion.md, secciones 12.1 y
// 12.10): una necesidad se analiza, se estructura, se desarrolla y
// termina en una solución. Una
// sola línea de tiempo de Web Animations API mueve el gráfico y la
// leyenda de etapas. El marcado es el estado final: sin JavaScript o con
// movimiento reducido se ve la solución completa.

const DURATION = 7000;
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

type Line = [x: number, y: number, angle: number, length: number];
type State = "static" | "playing" | "paused" | "done";

const stages = [
  { title: "Necesidad", from: 0, to: 0.22 },
  { title: "Análisis y estructuración", from: 0.22, to: 0.48 },
  { title: "Desarrollo e integración", from: 0.48, to: 0.74 },
  { title: "Solución funcional", from: 0.74, to: 1 },
];

// Fragmentos dispersos (la necesidad). Los ocho primeros se convierten en
// la estructura; el resto se descarta durante el análisis.
const fragments: { from: Line; to: Line | null }[] = [
  { from: [150, 190, -24, 56], to: [400, 140, 0, 320] },
  { from: [214, 158, 38, 44], to: [400, 233, 0, 320] },
  { from: [268, 236, -62, 62], to: [400, 327, 0, 320] },
  { from: [176, 300, 12, 48], to: [400, 420, 0, 320] },
  { from: [236, 352, 71, 58], to: [240, 280, 90, 280] },
  { from: [126, 384, -40, 40], to: [347, 280, 90, 280] },
  { from: [300, 300, 28, 52], to: [453, 280, 90, 280] },
  { from: [196, 248, -8, 66], to: [560, 280, 90, 280] },
  { from: [118, 252, 54, 34], to: null },
  { from: [290, 182, -36, 38], to: null },
  { from: [250, 410, 18, 30], to: null },
  { from: [160, 140, 80, 28], to: null },
  { from: [312, 386, -70, 34], to: null },
  { from: [210, 312, 46, 26], to: null },
];

const modules = [
  { x: 293, y: 186, accent: false },
  { x: 507, y: 186, accent: false },
  { x: 400, y: 280, accent: true },
  { x: 293, y: 373, accent: false },
  { x: 507, y: 373, accent: false },
];

const connectors = [
  "M400 254V186H328",
  "M400 254V186H472",
  "M400 306V373H328",
  "M400 306V373H472",
];

const line = ([x, y, angle, length]: Line) =>
  `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${length}, 1)`;
const lineAttr = ([x, y, angle, length]: Line) =>
  `translate(${x} ${y}) rotate(${angle}) scale(${length} 1)`;
const at = (x: number, y: number, scale = 1) =>
  `translate(${x}px, ${y}px) scale(${scale})`;

function build(root: HTMLElement): Animation[] {
  const timing: KeyframeAnimationOptions = {
    duration: DURATION,
    fill: "both",
  };
  const all: Animation[] = [];
  const add = (element: Element | null, keyframes: Keyframe[]) => {
    if (element) all.push(element.animate(keyframes, timing));
  };
  const each = (selector: string) => root.querySelectorAll(selector);

  add(root.querySelector("[data-backdrop]"), [
    { transform: "translateY(0)", easing: "linear" },
    { transform: "translateY(-16px)" },
  ]);
  add(root.querySelector("[data-input]"), [
    { strokeDashoffset: 1, offset: 0 },
    { strokeDashoffset: 0, offset: 0.06 },
    { strokeDashoffset: 0, offset: 1 },
  ]);

  each("[data-fragment]").forEach((element, index) => {
    const { from, to } = fragments[index];
    const drift: Line = [from[0] + 6, from[1] - 4, from[2] + 8, from[3]];
    if (!to) {
      add(element, [
        { transform: line(from), opacity: 0, offset: 0 },
        { transform: line(from), opacity: 0.6, offset: 0.06 },
        { transform: line(drift), opacity: 0.6, offset: 0.24 },
        {
          transform: line([from[0] - 24, from[1], from[2], from[3]]),
          opacity: 0,
          offset: 0.34,
        },
        { transform: line(from), opacity: 0, offset: 1 },
      ]);
      return;
    }
    add(element, [
      { transform: line(from), opacity: 0, offset: 0 },
      { transform: line(from), opacity: 1, offset: 0.06 },
      { transform: line(drift), opacity: 1, offset: 0.24, easing: EASE },
      { transform: line(to), opacity: 1, offset: 0.4 + index * 0.008 },
      { transform: line(to), opacity: 1, offset: 0.76 },
      { transform: line(to), opacity: 0.2, offset: 0.86 },
      { transform: line(to), opacity: 0.2, offset: 1 },
    ]);
  });

  // Análisis: una línea de lectura recorre la estructura y la máscara
  // revela las guías de construcción a su paso.
  add(root.querySelector("[data-scan]"), [
    { transform: "translateX(230px)", opacity: 0, offset: 0 },
    { transform: "translateX(230px)", opacity: 0, offset: 0.26 },
    { transform: "translateX(230px)", opacity: 1, offset: 0.28, easing: EASE },
    { transform: "translateX(570px)", opacity: 1, offset: 0.44 },
    { transform: "translateX(570px)", opacity: 0, offset: 0.47 },
    { transform: "translateX(570px)", opacity: 0, offset: 1 },
  ]);
  add(root.querySelector("[data-guides]"), [
    { clipPath: "inset(0 100% 0 0)", opacity: 1, offset: 0 },
    { clipPath: "inset(0 100% 0 0)", opacity: 1, offset: 0.28, easing: EASE },
    { clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.44 },
    { clipPath: "inset(0 0% 0 0)", opacity: 1, offset: 0.76 },
    { clipPath: "inset(0 0% 0 0)", opacity: 0, offset: 0.84 },
    { clipPath: "inset(0 0% 0 0)", opacity: 0, offset: 1 },
  ]);

  each("[data-module]").forEach((element, index) => {
    const { x, y } = modules[index];
    const start = 0.5 + index * 0.025;
    add(element, [
      { transform: at(x, y + 14, 0.6), opacity: 0, offset: 0 },
      {
        transform: at(x, y + 14, 0.6),
        opacity: 0,
        offset: start,
        easing: EASE,
      },
      { transform: at(x, y), opacity: 1, offset: start + 0.08 },
      { transform: at(x, y), opacity: 1, offset: 0.78 },
      { transform: at(x, y), opacity: 0.2, offset: 0.86 },
      { transform: at(x, y), opacity: 0.2, offset: 1 },
    ]);
  });
  each("[data-connector]").forEach((element, index) => {
    const start = 0.6 + index * 0.015;
    add(element, [
      // Opacidad 0 hasta empezar: Firefox deja un punto en el extremo de
      // un trazo con desplazamiento completo.
      { strokeDashoffset: 1, opacity: 0, offset: 0 },
      { strokeDashoffset: 1, opacity: 0, offset: start },
      { strokeDashoffset: 1, opacity: 1, offset: start + 0.001, easing: EASE },
      { strokeDashoffset: 0, opacity: 1, offset: start + 0.06 },
      { strokeDashoffset: 0, opacity: 1, offset: 0.78 },
      { strokeDashoffset: 0, opacity: 0.2, offset: 0.86 },
      { strokeDashoffset: 0, opacity: 0.2, offset: 1 },
    ]);
  });

  // Señales que recorren dos conexiones una vez integradas.
  const routes: [number, number][][] = [
    [
      [400, 254],
      [400, 186],
      [328, 186],
    ],
    [
      [400, 306],
      [400, 373],
      [472, 373],
    ],
  ];
  each("[data-signal]").forEach((element, index) => {
    const points = routes[index];
    const start = 0.66 + index * 0.02;
    add(element, [
      { transform: at(...points[0]), opacity: 0, offset: 0 },
      { transform: at(...points[0]), opacity: 0, offset: start },
      { transform: at(...points[0]), opacity: 1, offset: start + 0.005 },
      { transform: at(...points[1]), opacity: 1, offset: start + 0.035 },
      { transform: at(...points[2]), opacity: 1, offset: start + 0.06 },
      { transform: at(...points[2]), opacity: 0, offset: start + 0.07 },
      { transform: at(...points[2]), opacity: 0, offset: 1 },
    ]);
  });

  // Solución: la interfaz se revela con una máscara de arriba abajo.
  add(root.querySelector("[data-interface]"), [
    { clipPath: "inset(0 0 100% 0)", offset: 0 },
    { clipPath: "inset(0 0 100% 0)", offset: 0.76, easing: EASE },
    { clipPath: "inset(0 0 0% 0)", offset: 0.9 },
    { clipPath: "inset(0 0 0% 0)", offset: 1 },
  ]);
  add(root.querySelector("[data-check]"), [
    { strokeDashoffset: 1, opacity: 0, offset: 0 },
    { strokeDashoffset: 1, opacity: 0, offset: 0.92 },
    { strokeDashoffset: 1, opacity: 1, offset: 0.921 },
    { strokeDashoffset: 0, opacity: 1, offset: 0.97 },
    { strokeDashoffset: 0, opacity: 1, offset: 1 },
  ]);
  add(root.querySelector("[data-output]"), [
    { strokeDashoffset: 1, opacity: 0, offset: 0 },
    { strokeDashoffset: 1, opacity: 0, offset: 0.9 },
    { strokeDashoffset: 1, opacity: 1, offset: 0.901 },
    { strokeDashoffset: 0, opacity: 1, offset: 0.97 },
    { strokeDashoffset: 0, opacity: 1, offset: 1 },
  ]);
  add(root.querySelector("[data-result]"), [
    { opacity: 0.3, offset: 0 },
    { opacity: 0.3, offset: 0.96 },
    { opacity: 1, offset: 1 },
  ]);

  // Leyenda: cada etapa se enfatiza al empezar y su barra se completa
  // durante su tramo. Al terminar, todas quedan completas como en el
  // marcado. Las pendientes, al 80 %: el índice verde mantiene 4,71:1
  // (docs/06-motion.md, sección 12.10).
  each("[data-stage]").forEach((element, index) => {
    const { from } = stages[index];
    add(element, [
      { opacity: 0.8, offset: 0 },
      { opacity: 0.8, offset: from },
      { opacity: 1, offset: Math.min(from + 0.03, 1) },
      { opacity: 1, offset: 1 },
    ]);
  });
  each("[data-stage-bar]").forEach((element, index) => {
    const { from, to } = stages[index];
    add(element, [
      { transform: "scaleX(0)", offset: 0 },
      { transform: "scaleX(0)", offset: from },
      { transform: "scaleX(1)", offset: to },
      { transform: "scaleX(1)", offset: 1 },
    ]);
  });

  return all;
}

export default function ProcessFlow({ className }: { className?: string }) {
  const rootRef = useRef<HTMLElement>(null);
  const controlRef = useRef<{ toggle: () => void } | null>(null);
  // "static": estado final sin animación (servidor, sin JavaScript o con
  // movimiento reducido).
  const [state, setState] = useState<State>("static");

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const animations = build(root);
    let current: State = "playing";
    let visible = false;

    const update = (next: State) => {
      current = next;
      setState(next);
    };
    const pause = () => animations.forEach((animation) => animation.pause());
    // Solo avanza en pantalla, con la pestaña visible y sin pausa manual.
    const resume = () => {
      if (current === "playing" && visible && !document.hidden) {
        animations.forEach((animation) => animation.play());
      }
    };

    pause();
    animations[0].onfinish = () => update("done");
    update("playing");

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) resume();
        else pause();
      },
      { threshold: 0.4 },
    );
    observer.observe(root);

    const onVisibility = () => (document.hidden ? pause() : resume());
    // Si se activa el movimiento reducido, se vuelve al estado final.
    const onReduced = () => {
      if (!reduced.matches) return;
      animations.forEach((animation) => animation.cancel());
      update("static");
    };

    controlRef.current = {
      toggle: () => {
        if (current === "playing") {
          update("paused");
          pause();
          return;
        }
        if (current === "done") {
          animations.forEach((animation) => {
            animation.currentTime = 0;
          });
        }
        update("playing");
        resume();
      },
    };

    document.addEventListener("visibilitychange", onVisibility);
    reduced.addEventListener("change", onReduced);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      reduced.removeEventListener("change", onReduced);
      animations.forEach((animation) => animation.cancel());
      controlRef.current = null;
    };
  }, []);

  return (
    <figure
      ref={rootRef}
      className={`${styles.flow} ${className ?? ""}`}
      data-state={state}
    >
      <svg
        className={styles.svg}
        viewBox="86 100 604 380"
        role="img"
        aria-label="Fragmentos dispersos de una necesidad se analizan, se ordenan en una estructura, se convierten en componentes conectados y terminan en la interfaz de una solución."
      >
        <path
          className={styles.backdrop}
          data-backdrop
          d={Array.from({ length: 17 }, (_, i) => `M${(i + 1) * 40} 0V600`)
            .concat(
              Array.from({ length: 15 }, (_, i) => `M0 ${(i + 1) * 40}H720`),
            )
            .join("")}
        />

        <g className={styles.terminal}>
          <rect x="110" y="260" width="40" height="40" />
          <text x="130" y="330">
            NECESIDAD
          </text>
        </g>
        <path
          className={styles.flowLine}
          d="M150 280H182"
          pathLength={1}
          data-input
        />

        <g className={styles.guides} data-guides>
          <path d="M240 186H560M240 280H560M240 373H560M293 140V420M400 140V420M507 140V420" />
        </g>

        {fragments.map(({ from, to }, index) => (
          <line
            key={index}
            className={to ? styles.fragment : styles.noise}
            x1="-0.5"
            x2="0.5"
            transform={lineAttr(to ?? from)}
            data-fragment
          />
        ))}

        <rect
          className={styles.scan}
          x="-1"
          y="120"
          width="2"
          height="320"
          data-scan
        />

        {connectors.map((d) => (
          <path
            key={d}
            className={styles.connector}
            d={d}
            pathLength={1}
            data-connector
          />
        ))}

        {modules.map(({ x, y, accent }) => (
          <g
            key={`${x}-${y}`}
            className={styles.module}
            transform={`translate(${x} ${y})`}
            data-module
          >
            <rect
              className={styles.back}
              x="-27"
              y="-34"
              width="70"
              height="52"
            />
            <path
              className={styles.back}
              d="M-35 -26l8 -8M35 -26l8 -8M35 26l8 -8"
            />
            <rect
              className={accent ? styles.frontAccent : styles.front}
              x="-35"
              y="-26"
              width="70"
              height="52"
            />
          </g>
        ))}

        {[0, 1].map((index) => (
          <rect
            key={index}
            className={styles.signal}
            x="-4"
            y="-4"
            width="8"
            height="8"
            data-signal
          />
        ))}

        <g data-interface>
          <rect
            className={styles.window}
            x="190"
            y="112"
            width="420"
            height="330"
          />
          <path className={styles.rule} d="M190 140H610M270 140V442" />
          <text className={styles.tab} x="206" y="131">
            SOLUCIÓN
          </text>
          {[160, 184, 208, 232].map((y, index) => (
            <rect
              key={y}
              className={index === 0 ? styles.fill : styles.line}
              x="204"
              y={y}
              width="52"
              height="10"
            />
          ))}
          <rect
            className={styles.line}
            x="288"
            y="156"
            width="306"
            height="22"
          />
          {[288, 393, 498].map((x) => (
            <rect
              key={x}
              className={styles.line}
              x={x}
              y="192"
              width="96"
              height="70"
            />
          ))}
          <rect
            className={styles.line}
            x="288"
            y="276"
            width="306"
            height="110"
          />
          <path
            className={styles.rule}
            d="M300 304H580M300 330H580M300 356H520"
          />
          <rect
            className={styles.fill}
            x="498"
            y="400"
            width="96"
            height="26"
          />
          <circle className={styles.ok} cx="300" cy="413" r="9" />
          <path
            className={styles.check}
            d="M295 413l4 4 7 -8"
            pathLength={1}
            data-check
          />
        </g>

        <path
          className={styles.flowLine}
          d="M610 280H630"
          pathLength={1}
          data-output
        />
        <g className={styles.terminal} data-result>
          <rect
            className={styles.result}
            x="630"
            y="260"
            width="40"
            height="40"
          />
          <text x="650" y="330">
            SOLUCIÓN
          </text>
        </g>
      </svg>

      <figcaption className={styles.caption}>
        <ol className={styles.stages}>
          {stages.map(({ title }, index) => (
            <li key={title} className={styles.stage} data-stage>
              <span className={styles.stageBar} data-stage-bar />
              <span className={styles.stageIndex}>
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={styles.stageTitle}>{title}</span>
            </li>
          ))}
        </ol>
        {/* La animación dura más de 5 s: se puede pausar (WCAG 2.2.2). */}
        <button
          type="button"
          className={styles.control}
          onClick={() => controlRef.current?.toggle()}
          disabled={state === "static"}
        >
          {state === "paused"
            ? "Reanudar"
            : state === "done"
              ? "Repetir"
              : "Pausar"}
        </button>
      </figcaption>
    </figure>
  );
}
