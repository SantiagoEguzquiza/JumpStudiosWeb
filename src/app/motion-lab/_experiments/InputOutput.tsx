"use client";

import { useEffect, useRef } from "react";
import { LAB_EVENT, labState } from "../_components/lab-motion";
import lab from "../lab.module.css";
import styles from "./InputOutput.module.css";

// Una sola línea de tiempo de Web Animations API: todas las animaciones
// comparten duración y se ordenan con offsets, así que reproducir,
// pausar o desplazar el control mueve diagrama y texto a la vez.

const DURATION = 9000;
const EASE = "cubic-bezier(0.2, 0.7, 0.2, 1)";

type Point = [number, number];

// Puntos dispersos (la necesidad) y su posición final en la grilla.
const scattered: Point[] = [
  [150, 150],
  [222, 118],
  [118, 236],
  [262, 210],
  [188, 300],
  [96, 352],
  [244, 382],
  [168, 420],
  [290, 300],
  [130, 180],
  [206, 252],
  [276, 420],
];
const grid: Point[] = [360, 440, 520, 600].flatMap((x) =>
  [190, 270, 350].map((y): Point => [x, y]),
);

const mesh = [
  "M360 190H600",
  "M360 270H600",
  "M360 350H600",
  "M360 190V350",
  "M440 190V350",
  "M520 190V350",
  "M600 190V350",
];

const blocks = [
  { x: 360, y: 182, width: 240, height: 28, accent: false },
  { x: 360, y: 220, width: 72, height: 138, accent: false },
  { x: 442, y: 220, width: 158, height: 72, accent: true },
  { x: 442, y: 302, width: 74, height: 56, accent: false },
  { x: 526, y: 302, width: 74, height: 56, accent: false },
];

const captions = [
  {
    title: "Una necesidad sin forma",
    text: "Ideas, procesos y requisitos dispersos.",
    from: 0,
    to: 0.22,
  },
  {
    title: "Se estructura",
    text: "Cada elemento encuentra su lugar en un modelo.",
    from: 0.22,
    to: 0.46,
  },
  {
    title: "Se conecta",
    text: "Las partes se relacionan y la información circula.",
    from: 0.46,
    to: 0.7,
  },
  {
    title: "Toma forma de solución",
    text: "El modelo se convierte en una herramienta concreta.",
    from: 0.7,
    to: 1,
  },
];

const at = ([x, y]: Point) => `translate(${x}px, ${y}px)`;

// Construye todas las animaciones sobre la misma línea de tiempo.
function build(root: HTMLElement): Animation[] {
  const timing = { duration: DURATION, fill: "both" as const };
  const all: Animation[] = [];
  const add = (
    element: Element | null,
    keyframes: Keyframe[],
    options = timing,
  ) => {
    if (element) all.push(element.animate(keyframes, options));
  };

  root.querySelectorAll("[data-point]").forEach((point, index) => {
    const from = scattered[index];
    const to = grid[index];
    const delay = index * 0.006;
    add(point, [
      { transform: at(from), opacity: 0, offset: 0 },
      { transform: at(from), opacity: 1, offset: 0.06 + delay },
      { transform: at(from), opacity: 1, offset: 0.22 + delay, easing: EASE },
      { transform: at(to), opacity: 1, offset: 0.42 + delay },
      { transform: at(to), opacity: 1, offset: 0.72 },
      { transform: at(to), opacity: 0, offset: 0.82 },
      { transform: at(to), opacity: 0, offset: 1 },
    ]);
  });

  root.querySelectorAll("[data-mesh]").forEach((line, index) => {
    const start = 0.46 + index * 0.025;
    add(line, [
      { strokeDashoffset: 1, opacity: 1, offset: 0 },
      { strokeDashoffset: 1, opacity: 1, offset: start, easing: EASE },
      { strokeDashoffset: 0, opacity: 1, offset: start + 0.08 },
      { strokeDashoffset: 0, opacity: 1, offset: 0.74 },
      { strokeDashoffset: 0, opacity: 0.25, offset: 0.84 },
      { strokeDashoffset: 0, opacity: 0.25, offset: 1 },
    ]);
  });

  // Señal que recorre la malla una vez conectada.
  add(root.querySelector("[data-signal]"), [
    { transform: at([360, 190]), opacity: 0, offset: 0 },
    { transform: at([360, 190]), opacity: 0, offset: 0.6 },
    { transform: at([360, 190]), opacity: 1, offset: 0.61 },
    { transform: at([600, 190]), opacity: 1, offset: 0.65 },
    { transform: at([600, 350]), opacity: 1, offset: 0.68 },
    { transform: at([360, 350]), opacity: 1, offset: 0.71 },
    { transform: at([360, 350]), opacity: 0, offset: 0.72 },
    { transform: at([360, 350]), opacity: 0, offset: 1 },
  ]);

  root.querySelectorAll("[data-block]").forEach((block, index) => {
    const start = 0.72 + index * 0.03;
    add(block, [
      { transform: "scale(0.6)", opacity: 0, offset: 0 },
      { transform: "scale(0.6)", opacity: 0, offset: start, easing: EASE },
      { transform: "scale(1)", opacity: 1, offset: start + 0.08 },
      { transform: "scale(1)", opacity: 1, offset: 1 },
    ]);
  });

  // Entrada y salida del proceso.
  add(root.querySelector("[data-input]"), [
    { strokeDashoffset: 1, offset: 0 },
    { strokeDashoffset: 0, offset: 0.08 },
    { strokeDashoffset: 0, offset: 1 },
  ]);
  add(root.querySelector("[data-output]"), [
    { strokeDashoffset: 1, offset: 0 },
    { strokeDashoffset: 1, offset: 0.86, easing: EASE },
    { strokeDashoffset: 0, offset: 0.96 },
    { strokeDashoffset: 0, offset: 1 },
  ]);
  add(root.querySelector("[data-result]"), [
    { opacity: 0.3, offset: 0 },
    { opacity: 0.3, offset: 0.94 },
    { opacity: 1, offset: 1 },
  ]);

  root.querySelectorAll<HTMLElement>("[data-caption]").forEach((caption) => {
    const from = Number(caption.dataset.from);
    const to = Number(caption.dataset.to);
    const last = to === 1;
    add(caption, [
      { opacity: 0, transform: "translateY(0.5rem)", offset: 0 },
      { opacity: 0, transform: "translateY(0.5rem)", offset: from },
      { opacity: 1, transform: "none", offset: Math.min(from + 0.03, 1) },
      { opacity: 1, transform: "none", offset: last ? 1 : to - 0.02 },
      ...(last
        ? []
        : [
            { opacity: 0, transform: "none", offset: to },
            { opacity: 0, transform: "none", offset: 1 },
          ]),
    ]);
  });

  return all;
}

export default function InputOutput() {
  const rootRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<HTMLInputElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const controlsRef = useRef<{
    play: () => void;
    pause: () => void;
    seek: (progress: number) => void;
    restart: () => void;
  }>(null);

  useEffect(() => {
    const root = rootRef.current;
    const slider = sliderRef.current;
    const playButton = playRef.current;
    if (!root || !slider || !playButton) return;

    root.dataset.ready = "true";
    const animations = build(root);
    let frame = 0;
    let started = false;

    const sync = () => {
      const time = Number(animations[0]?.currentTime ?? 0);
      slider.value = String(time / DURATION);
      const playing = animations[0]?.playState === "running";
      playButton.textContent = playing ? "Pausar" : "Reproducir";
      playButton.setAttribute("aria-pressed", String(playing));
      frame = playing ? requestAnimationFrame(sync) : 0;
    };

    const pause = () => {
      animations.forEach((animation) => animation.pause());
      cancelAnimationFrame(frame);
      sync();
    };
    const seek = (progress: number) => {
      animations.forEach((animation) => {
        animation.pause();
        animation.currentTime = progress * DURATION;
      });
      sync();
    };
    const play = () => {
      const state = labState();
      if (state.reduced) return seek(1);
      if (state.paused) return;
      if (Number(animations[0]?.currentTime) >= DURATION) seek(0);
      animations.forEach((animation) => animation.play());
      cancelAnimationFrame(frame);
      sync();
    };
    const restart = () => {
      seek(0);
      play();
    };
    controlsRef.current = { play, pause, seek, restart };

    seek(labState().reduced ? 1 : 0);

    // Se reproduce al entrar en pantalla y se suspende al salir.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          started = true;
          play();
        } else if (!entry.isIntersecting) {
          pause();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(root);

    const onLabChange = () => {
      const state = labState();
      if (state.reduced) seek(1);
      else if (state.paused) pause();
    };
    window.addEventListener(LAB_EVENT, onLabChange);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener(LAB_EVENT, onLabChange);
      animations.forEach((animation) => animation.cancel());
      controlsRef.current = null;
    };
  }, []);

  return (
    <>
      <div className={lab.controls}>
        <button
          ref={playRef}
          type="button"
          className={lab.control}
          aria-pressed="false"
          onClick={() => {
            const controls = controlsRef.current;
            if (!controls) return;
            if (playRef.current?.getAttribute("aria-pressed") === "true") {
              controls.pause();
            } else {
              controls.play();
            }
          }}
        >
          Reproducir
        </button>
        <button
          type="button"
          className={lab.control}
          onClick={() => controlsRef.current?.restart()}
        >
          Reiniciar
        </button>
        <label className={lab.range}>
          Línea de tiempo
          <input
            ref={sliderRef}
            type="range"
            min="0"
            max="1"
            step="0.001"
            defaultValue="1"
            onInput={(event) =>
              controlsRef.current?.seek(Number(event.currentTarget.value))
            }
          />
        </label>
      </div>

      <div ref={rootRef} className={styles.root}>
        <ol className={styles.captions}>
          {captions.map(({ title, text, from, to }, index) => (
            <li
              key={title}
              className={styles.caption}
              data-caption
              data-from={from}
              data-to={to}
            >
              <span className={styles.captionIndex}>
                {String(index + 1).padStart(2, "0")} / 04
              </span>
              <span className={styles.captionTitle}>{title}</span>
              <span className={styles.captionText}>{text}</span>
            </li>
          ))}
        </ol>

        <svg
          className={styles.svg}
          viewBox="0 90 960 360"
          role="img"
          aria-label="Puntos dispersos que se ordenan en una grilla, se conectan y forman la estructura de una interfaz: de la necesidad a la solución."
        >
          <path
            className={styles.grid}
            d={Array.from({ length: 23 }, (_, i) => `M${(i + 1) * 40} 0V540`)
              .concat(
                Array.from({ length: 13 }, (_, i) => `M0 ${(i + 1) * 40}H960`),
              )
              .join("")}
          />

          <g className={styles.terminal}>
            <rect x="24" y="250" width="40" height="40" />
            <text x="44" y="320">
              NECESIDAD
            </text>
          </g>
          <path
            className={styles.flow}
            d="M64 270H120"
            pathLength={1}
            data-input
          />

          {mesh.map((d) => (
            <path
              key={d}
              className={styles.mesh}
              d={d}
              pathLength={1}
              data-mesh
            />
          ))}

          {blocks.map(({ x, y, width, height, accent }) => (
            <rect
              key={`${x}-${y}`}
              className={accent ? styles.blockAccent : styles.block}
              x={x}
              y={y}
              width={width}
              height={height}
              data-block
            />
          ))}

          {grid.map((point, index) => (
            <circle
              key={index}
              className={styles.point}
              r="6"
              transform={at(point).replaceAll("px", "")}
              data-point
            />
          ))}

          <rect
            className={styles.signal}
            x="-6"
            y="-6"
            width="12"
            height="12"
            data-signal
          />

          <path
            className={styles.flow}
            d="M612 270H880"
            pathLength={1}
            data-output
          />
          <g className={styles.terminal} data-result>
            <rect
              className={styles.resultBox}
              x="880"
              y="250"
              width="40"
              height="40"
            />
            <text x="900" y="320">
              SOLUCIÓN
            </text>
          </g>
        </svg>
      </div>
    </>
  );
}
