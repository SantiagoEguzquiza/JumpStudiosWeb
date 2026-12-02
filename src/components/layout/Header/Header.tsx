"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button/Button";
import Container from "@/components/ui/Container/Container";
import styles from "./Header.module.css";

// Anclas a las secciones de la landing (provisionales hasta implementarlas).
const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#destacados", label: "Destacados" },
  { href: "#nosotros", label: "Nosotros" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape cierra el menú móvil y devuelve el foco al botón.
  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={styles.header}>
      <a className={styles.skip} href="#contenido">
        Saltar al contenido
      </a>
      <Container className={styles.bar}>
        <a
          className={styles.brand}
          href="#inicio"
          aria-label="Jump Studios, inicio"
        >
          <Image
            src="/assets/logos/jump-logo-blanco.svg"
            alt=""
            width={1372}
            height={508}
            preload
            className={styles.logo}
          />
        </a>

        <button
          ref={toggleRef}
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen(!open)}
        >
          <svg
            className={styles.toggleIcon}
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
          Menú
        </button>

        <nav
          id="menu-principal"
          className={styles.nav}
          aria-label="Principal"
          data-open={open}
        >
          <ul className={styles.links}>
            {links.map(({ href, label }) => (
              <li key={href}>
                <a className={styles.link} href={href} onClick={close}>
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <Button
            href="#contacto"
            size="sm"
            className={styles.cta}
            onClick={close}
          >
            Hablemos
          </Button>
        </nav>
      </Container>
    </header>
  );
}
