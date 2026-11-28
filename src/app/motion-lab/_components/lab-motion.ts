// Estado compartido del laboratorio. LabToolbar marca el contenedor
// #motion-lab con data-reduced y data-paused y emite LAB_EVENT para que
// los experimentos con JavaScript reaccionen sin re-renderizar React.

export const LAB_EVENT = "motion-lab:change";

export function labState() {
  const root = document.getElementById("motion-lab");
  return {
    reduced:
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      root?.dataset.reduced === "true",
    paused: root?.dataset.paused === "true",
  };
}

export const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
