"use client";

import { useEffect, useRef } from "react";
import { LAB_EVENT, clamp01, labState } from "../_components/lab-motion";
import lab from "../lab.module.css";
import styles from "./HeroFlow.module.css";

// B2: variante de From Input to Output pensada para el Hero. Una sola
// línea de tiempo de Web Animations API mueve gráfico y texto; en modo
// automático se reproduce una vez, en modo scroll su tiempo se deriva del
// desplazamiento. El marcado inicial es el estado final, así que sin
// JavaScript o con movimiento reducido se ve la solución completa.

export type HeroFlowMode = "auto" | "scroll";

const DURATION = 7000;
// Punto de partida del modo scroll: fragmentos ya visibles.
const START = 0.08;
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

type Line = [x: number, y: number, angle: number, length: number];

const stages = [
  {
    title: "Necesidad",
    text: "Partimos de un problema real del negocio.",
    from: 0,
    to: 0.22,
  },
  {
    title: "Análisis y estructuración",
    text: "Ordenamos requisitos, procesos y datos.",
    from: 0.22,
    to: 0.48,
  },
  {
    title: "Desarrollo e integración",
    text: "Construimos y conectamos cada componente.",
    from: 0.48,
    to: 0.74,
  },
  {
    title: "Solución funcional",
    text: "Software listo para usarse.",
    from: 0.74,
    to: 1,
  },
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

  // Etapas del texto: la activa se enfatiza; ninguna desaparece.
  each("[data-stage]").forEach((element, index) => {
    const { from, to } = stages[index];
    const last = index === stages.length - 1;
    const on = { opacity: 1 };
    const off = { opacity: 0.55 };
    add(element, [
      { ...off, offset: 0 },
      { ...off, offset: from },
      { ...on, offset: Math.min(from + 0.03, 1) },
      { ...on, offset: last ? 1 : to - 0.01 },
      ...(last
        ? []
        : [
            { ...off, offset: to },
            { ...off, offset: 1 },
          ]),
    ]);
  });
  each("[data-stage-bar]").forEach((element, index) => {
    const { from, to } = stages[index];
    add(element, [
      { transform: "scaleY(0)", offset: 0 },
      { transform: "scaleY(0)", offset: from },
      { transform: "scaleY(1)", offset: to },
      { transform: "scaleY(1)", offset: 1 },
    ]);
  });

  return all;
}

export default function HeroFlow({ mode }: { mode: HeroFlowMode }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const replayRef = useRef<() => void>(null);

  useEffect(() => {
    const track = trackRef.current;
    const root = rootRef.current;
    if (!track || !root) return;

    // Con movimiento reducido se conserva el estado final del marcado.
    if (labState().reduced) {
      root.dataset.static = "true";
      return;
    }

    const animations = build(root);
    const seek = (progress: number) =>
      animations.forEach((animation) => {
        animation.currentTime = clamp01(progress) * DURATION;
      });
    const pause = () => animations.forEach((animation) => animation.pause());
    const play = () => animations.forEach((animation) => animation.play());
    animations.forEach((animation) => animation.pause());
    seek(mode === "scroll" ? START : 0);

    let visible = false;
    let frame = 0;
    let started = false;

    // Modo scroll: el progreso sale de la posición del recorrido.
    // Empieza en la etapa 1 ya visible: el mensaje se entiende sin
    // desplazarse.
    const fromScroll = () => {
      frame = 0;
      const rect = track.getBoundingClientRect();
      const progress =
        -rect.top / Math.max(rect.height - window.innerHeight, 1);
      seek(START + clamp01(progress) * (1 - START));
    };
    const onScroll = () => {
      if (visible && !frame) frame = requestAnimationFrame(fromScroll);
    };

    // Modo automático: una reproducción al entrar en pantalla; se
    // suspende fuera de ella y con la pestaña oculta.
    const resume = () => {
      const finished = Number(animations[0]?.currentTime) >= DURATION;
      if (visible && !document.hidden && !labState().paused && !finished) {
        play();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (mode === "scroll") return onScroll();
        if (!visible) return pause();
        started = true;
        resume();
      },
      { threshold: mode === "auto" ? 0.4 : 0 },
    );
    observer.observe(mode === "auto" ? root : track);

    const onVisibility = () =>
      document.hidden || !started ? pause() : resume();
    const onLabChange = () => {
      const state = labState();
      if (state.reduced) seek(1);
      if (state.reduced || state.paused) pause();
      else if (mode === "auto" && started) resume();
    };

    replayRef.current = () => {
      seek(0);
      if (mode === "auto") {
        started = true;
        resume();
      } else {
        track.scrollIntoView({ behavior: "smooth" });
      }
    };

    if (mode === "scroll") {
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
    } else {
      document.addEventListener("visibilitychange", onVisibility);
    }
    window.addEventListener(LAB_EVENT, onLabChange);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener(LAB_EVENT, onLabChange);
      animations.forEach((animation) => animation.cancel());
      replayRef.current = null;
    };
  }, [mode]);

  return (
    <>
      <div className={lab.controls}>
        <button
          type="button"
          className={lab.control}
          onClick={() => replayRef.current?.()}
        >
          {mode === "auto" ? "Repetir" : "Volver al inicio"}
        </button>
      </div>

      <div
        ref={trackRef}
        className={mode === "scroll" ? styles.track : undefined}
      >
        <div ref={rootRef} className={styles.hero} data-mode={mode}>
          <div className={styles.copy}>
            <p className={styles.label}>Estudio de desarrollo / UY</p>
            <p className={styles.title}>
              <span className={styles.titleLine}>Ingeniería de software.</span>{" "}
              <span className={`${styles.titleLine} ${styles.accent}`}>
                Visión de negocio.
              </span>
            </p>
            <ol className={styles.stages}>
              {stages.map(({ title, text }, index) => (
                <li key={title} className={styles.stage} data-stage>
                  <span className={styles.stageBar} data-stage-bar />
                  <span className={styles.stageIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.stageTitle}>{title}</span>
                  <span className={styles.stageText}>{text}</span>
                </li>
              ))}
            </ol>
          </div>

          <svg
            className={styles.svg}
            viewBox="100 100 590 380"
            role="img"
            aria-label="Fragmentos dispersos de una necesidad se analizan, se ordenan en una estructura, se convierten en componentes conectados y terminan revelando la interfaz de una solución."
          >
            <path
              className={styles.backdrop}
              data-backdrop
              d={Array.from({ length: 17 }, (_, i) => `M${(i + 1) * 40} 0V600`)
                .concat(
                  Array.from(
                    { length: 15 },
                    (_, i) => `M0 ${(i + 1) * 40}H720`,
                  ),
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
              className={styles.flow}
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

            <g className={styles.interface} data-interface>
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
              className={styles.flow}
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
        </div>
      </div>
    </>
  );
}
