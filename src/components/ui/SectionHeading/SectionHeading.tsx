import type { ReactNode } from "react";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  // Se usa en aria-labelledby de la sección.
  id: string;
  title: ReactNode;
  // Etiqueta técnica en IBM Plex Mono, por ejemplo una numeración.
  label?: string;
  intro?: ReactNode;
  className?: string;
};

export default function SectionHeading({
  id,
  title,
  label,
  intro,
  className,
}: SectionHeadingProps) {
  const classes = [styles.heading, className].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      {label && <p className={styles.label}>{label}</p>}
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </header>
  );
}
