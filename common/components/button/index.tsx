import Link from "next/link";
import Variant from "common/types/variant";
import styles from "./Button.module.css";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  href?: string;
  /** Use a plain <a> instead of next/link (for API routes and files). */
  native?: boolean;
  /** Marks a link as the current page (aria-current="page"). */
  current?: boolean;
  /** For a <button>: "submit" inside a form. */
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: (evt: React.MouseEvent<HTMLElement>) => void;
};

const Button = ({
  className = "",
  children,
  href,
  native = false,
  onClick,
  variant = "primary",
  size = "md",
  current = false,
  type = "button",
  disabled = false
}: ButtonProps) => {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;
  if (href && native) {
    return (
      <a href={href} onClick={onClick} className={classes}>
        {children}
      </a>
    );
  }
  return href ? (
    <Link
      href={href}
      onClick={onClick}
      className={classes}
      aria-current={current ? "page" : undefined}
    >
      {children}
    </Link>
  ) : (
    <button type={type} className={classes} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

export default Button;
