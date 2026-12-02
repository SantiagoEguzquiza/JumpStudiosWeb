import type { ComponentPropsWithoutRef } from "react";
import styles from "./Button.module.css";

// Con href se renderiza un enlace (navegación); sin href, un botón (acción).
// Alturas: sm 48 px, md 56 px y lg 60 px (docs/05-design-system.md, 6.5).
type ButtonProps = {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
} & (
  | ({ href: string; disabled?: boolean } & ComponentPropsWithoutRef<"a">)
  | ({ href?: undefined } & ComponentPropsWithoutRef<"button">)
);

export default function Button({
  variant = "primary",
  size = "lg",
  className,
  ...props
}: ButtonProps) {
  const classes = [styles.button, styles[variant], styles[size], className]
    .filter(Boolean)
    .join(" ");

  if (props.href !== undefined) {
    const { disabled, href, onClick, ...anchorProps } = props;

    // Sin href ni onClick: no navega, no recibe foco y no responde al clic.
    if (disabled) {
      return (
        <a
          className={classes}
          role="link"
          aria-disabled="true"
          {...anchorProps}
        />
      );
    }

    return (
      <a className={classes} href={href} onClick={onClick} {...anchorProps} />
    );
  }

  return <button type="button" className={classes} {...props} />;
}
