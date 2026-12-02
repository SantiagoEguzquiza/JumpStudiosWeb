"use client";

import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import button from "./Button.module.css";
import styles from "./MagneticButton.module.css";

// Botón magnético (docs/06-motion.md, sección 12.7): el enlace conserva su
// caja y es la única zona de clic; solo su cara visual sigue al puntero.
const MAX_OFFSET = 8;

export default function MagneticButton({
  href,
  size = "lg",
  children,
}: {
  href: string;
  size?: "sm" | "md" | "lg";
  children: ReactNode;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const faceRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const link = linkRef.current;
    const face = faceRef.current;
    if (!link || !face) return;

    const fine = window.matchMedia("(pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    // El bucle solo corre mientras la cara se mueve.
    const tick = () => {
      current.x += (target.x - current.x) * 0.2;
      current.y += (target.y - current.y) * 0.2;
      face.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px)`;
      const moving =
        Math.abs(target.x - current.x) > 0.05 ||
        Math.abs(target.y - current.y) > 0.05;
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Solo con puntero fino y sin movimiento reducido.
    const onMove = (event: PointerEvent) => {
      if (event.pointerType === "touch" || !fine.matches || reduced.matches)
        return;
      const rect = link.getBoundingClientRect();
      const dx = event.clientX - (rect.left + rect.width / 2);
      const dy = event.clientY - (rect.top + rect.height / 2);
      target.x = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dx * 0.15));
      target.y = Math.max(-MAX_OFFSET, Math.min(MAX_OFFSET, dy * 0.3));
      start();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      start();
    };

    link.addEventListener("pointermove", onMove);
    link.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      link.removeEventListener("pointermove", onMove);
      link.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <a ref={linkRef} href={href} className={styles.magnetic}>
      <span
        ref={faceRef}
        className={[button.button, button.primary, button[size], styles.face]
          .filter(Boolean)
          .join(" ")}
      >
        {children}
      </span>
    </a>
  );
}
