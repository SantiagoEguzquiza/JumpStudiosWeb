"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";

// Apilado de Destacados (docs/06-motion.md, sección 12.11). Las tarjetas
// son sticky en CSS; este componente solo calcula, en cada fotograma de
// scroll, cuánto cubre cada tarjeta a la anterior y lo escribe en --cover:
// la tarjeta cubierta se reduce y se oscurece. No mueve el scroll.
export default function FeaturedStack({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;

    const cards = [...list.querySelectorAll<HTMLElement>("[data-pcard]")];
    let frame = 0;

    const update = () => {
      frame = 0;
      const peek = parseFloat(
        getComputedStyle(list).getPropertyValue("--peek"),
      );
      const tops = cards.map((card) => card.getBoundingClientRect().top);
      // Progreso de cada tarjeta sobre la anterior: 0 cuando su borde
      // superior llega al inferior de la anterior, 1 cuando queda apilada.
      const progress = cards.map((card, index) => {
        if (index === 0) return 0;
        const height = cards[index - 1].offsetHeight;
        const covered =
          (tops[index - 1] + height - tops[index]) / (height - peek);
        return Math.min(1, Math.max(0, covered));
      });
      cards.forEach((card, index) => {
        const cover = progress
          .slice(index + 1)
          .reduce((sum, value) => sum + value, 0);
        card.style.setProperty("--cover", cover.toFixed(3));
      });
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    // Solo escucha el scroll mientras el apilado está en pantalla.
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", schedule, { passive: true });
        window.addEventListener("resize", schedule);
        schedule();
      } else {
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      }
    });
    observer.observe(list);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cards.forEach((card) => card.style.removeProperty("--cover"));
    };
  }, []);

  return (
    <ol ref={listRef} className={className}>
      {children}
    </ol>
  );
}
