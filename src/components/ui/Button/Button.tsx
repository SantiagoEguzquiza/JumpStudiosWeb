import type { ComponentPropsWithoutRef } from "react";
import styles from "./Button.module.css";

// Con href se renderiza un enlace (navegación); sin href, un botón (acción).
type ButtonProps = { variant?: "primary" | "secondary" } & (
  | ({ href: string } & ComponentPropsWithoutRef<"a">)
  | ({ href?: undefined } & ComponentPropsWithoutRef<"button">)
);

export default function Button({
  variant = "primary",
  className,
  ...props
}: ButtonProps) {
  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(" ");

  if (props.href !== undefined) {
    return <a className={classes} {...props} />;
  }

  return <button type="button" className={classes} {...props} />;
}
