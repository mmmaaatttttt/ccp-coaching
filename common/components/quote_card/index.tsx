import styles from "./QuoteCard.module.css";

export const QuoteMark = ({ color = "var(--peach)" }: { color?: string }) => (
  <svg width="40" height="32" viewBox="0 0 40 32" aria-hidden="true" className={styles.mark}>
    <path
      d="M2 30V18C2 9 7 3 16 2v6c-4 1-6 4-6 8h6v14H2zm22 0V18c0-9 5-15 14-16v6c-4 1-6 4-6 8h6v14H24z"
      fill={color}
    />
  </svg>
);

type QuoteCardProps = {
  children: React.ReactNode;
  name: string;
  /** "white" is an outlined card, "mint" a filled one. */
  tone?: "white" | "mint";
  /** Set the quote in the heading font, larger (used on Home). */
  emphasis?: boolean;
  className?: string;
};

const QuoteCard = ({
  children,
  name,
  tone = "white",
  emphasis = false,
  className = ""
}: QuoteCardProps) => (
  <figure className={`${styles.card} ${styles[tone]} ${className}`}>
    <QuoteMark />
    <blockquote className={emphasis ? styles.emphasis : undefined}>{children}</blockquote>
    <figcaption className={styles.name}>{name}</figcaption>
  </figure>
);

export default QuoteCard;
