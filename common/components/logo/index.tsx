// The spiral from Meg's logo, drawn as one stroke so it can take any color.
const SPIRAL =
  "M 150 110 A 40 40 0 1 0 190 150 A 20 20 0 0 1 230 150 A 80 80 0 1 1 150 70 A 20 20 0 0 0 150 30 A 120 120 0 1 0 270 150";

type LogoProps = {
  size?: number;
  color?: string;
  strokeWidth?: number;
};

const Logo = ({ size = 52, color = "currentColor", strokeWidth = 10 }: LogoProps) => (
  <svg width={size} height={size} viewBox="0 0 300 300" aria-hidden="true">
    <path
      d={SPIRAL}
      stroke={color}
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
    />
  </svg>
);

export default Logo;
