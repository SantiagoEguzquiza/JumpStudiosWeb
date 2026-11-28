import type { ComponentPropsWithoutRef } from "react";
import styles from "./Container.module.css";

type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  // Activa la grilla de 4, 8 o 12 columnas según el viewport.
  grid?: boolean;
};

export default function Container({
  grid = false,
  className,
  ...props
}: ContainerProps) {
  const classes = [styles.container, grid && styles.grid, className]
    .filter(Boolean)
    .join(" ");

  return <div className={classes} {...props} />;
}
