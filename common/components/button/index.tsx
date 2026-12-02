import Link from "next/link";
import Variant from "common/types/variant";
import styles from "./Button.module.css";

type ButtonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: (evt: React.MouseEvent<HTMLElement>) => void;
};

const Button = ({
  className = "",
  children,
  href,
  onClick,
  variant = "primary",
  size = "md"
}: ButtonProps) => {
  const classes = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;
  return href ? (
    <Link href={href} onClick={onClick} className={classes}>
      {children}
    </Link>
  ) : (
    <button type="button" className={classes} onClick={onClick}>
      {children}
    </button>
  );
};

export default Button;
