import type { ComponentPropsWithoutRef } from "react";
import styles from "./Section.module.css";

type SectionProps = ComponentPropsWithoutRef<"section"> & {
  // Contexto cromático del tema híbrido (docs/08-structure.md, sección 3).
  context: "dark" | "light";
};

export default function Section({
  context,
  className,
  ...props
}: SectionProps) {
  const classes = [styles.section, className].filter(Boolean).join(" ");

  return <section data-context={context} className={classes} {...props} />;
}
