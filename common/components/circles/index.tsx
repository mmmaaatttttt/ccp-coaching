// Concentric rings, the background motif from Meg's guide. Position them
// with a className (usually `position: absolute` inside a relative parent).

type CirclesProps = {
  size: number;
  radii: number[];
  color?: string;
  opacity?: number;
  className?: string;
};

const Circles = ({
  size,
  radii,
  color = "#ffffff",
  opacity = 1,
  className
}: CirclesProps) => (
  <svg
    width={size}
    height={size}
    viewBox={`0 0 ${size} ${size}`}
    aria-hidden="true"
    className={className}
  >
    {radii.map(r => (
      <circle
        key={r}
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke={color}
        strokeOpacity={opacity}
        strokeWidth={2}
      />
    ))}
  </svg>
);

export default Circles;
