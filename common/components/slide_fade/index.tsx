import { useEffect, useRef, useState } from "react";
import styles from "./SlideFade.module.css";

type Direction = "top" | "bottom" | "left" | "right";

type SlideFadeProps = {
  amount?: number | "some" | "all";
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  from: Direction;
  offset?: string;
  scroll?: boolean;
};

const startTransform = (from: Direction, offset: string) => {
  switch (from) {
    case "left":
      return `translateX(-${offset})`;
    case "right":
      return `translateX(${offset})`;
    case "top":
      return `translateY(-${offset})`;
    case "bottom":
      return `translateY(${offset})`;
  }
};

/**
 * Slides and fades its children in.
 *
 * Without `scroll`, the animation is plain CSS, so it starts as soon as the
 * page paints instead of waiting for JavaScript. That keeps the top of each
 * page from sitting invisible while scripts load.
 *
 * With `scroll`, it animates whenever the element enters the viewport (and
 * resets once it's fully out). `amount` is how much must be visible: "some" means
 * any of it, "all" means all of it, or pass a fraction.
 *
 * Reduced motion fades without sliding, and mobile ignores `delay`. Both are
 * handled in the CSS.
 */
const SlideFade = ({
  amount = "some",
  children,
  className = "",
  delay = 0,
  duration = 0.5,
  from,
  offset = "50px",
  scroll = false
}: SlideFadeProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!scroll || !el) return;
    const threshold = amount === "some" ? 0 : amount === "all" ? 1 : amount;
    // Resetting only once fully off screen keeps iOS toolbar resizes at the
    // page bottom from toggling it.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) setInView(false);
        else if (entry.intersectionRatio >= threshold) setInView(true);
      },
      { threshold: [0, threshold] }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [scroll, amount]);

  const vars = {
    "--sf-from": startTransform(from, offset),
    "--sf-delay": `${delay}s`,
    "--sf-duration": `${duration}s`
  } as React.CSSProperties;

  const mode = scroll
    ? `${styles.scroll} ${inView ? styles.inView : ""}`
    : styles.mount;

  return (
    <div ref={ref} className={`${styles.slideFade} ${mode} ${className}`} style={vars}>
      {children}
    </div>
  );
};

export default SlideFade;
