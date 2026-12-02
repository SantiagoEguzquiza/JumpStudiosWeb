import type { ReactNode } from "react";
import styles from "./SectionHeading.module.css";

type SectionHeadingProps = {
  // Se usa en aria-labelledby de la sección.
  id: string;
  title: ReactNode;
  intro?: ReactNode;
  className?: string;
};

export default function SectionHeading({
  id,
  title,
  intro,
  className,
}: SectionHeadingProps) {
  const classes = [styles.heading, className].filter(Boolean).join(" ");

  return (
    <header className={classes}>
      <h2 id={id} className={styles.title}>
        {title}
      </h2>
      {intro && <p className={styles.intro}>{intro}</p>}
    </header>
  );
}
