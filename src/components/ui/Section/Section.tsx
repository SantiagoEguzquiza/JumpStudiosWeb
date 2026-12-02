import type { ComponentPropsWithoutRef } from "react";
import styles from "./Section.module.css";

type SectionProps = ComponentPropsWithoutRef<"section">;

export default function Section({ className, ...props }: SectionProps) {
  const classes = [styles.section, className].filter(Boolean).join(" ");

  return <section className={classes} {...props} />;
}
