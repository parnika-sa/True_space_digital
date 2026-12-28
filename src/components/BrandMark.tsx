interface BrandMarkProps {
  variant?: "light" | "dark";
  size?: number;
  className?: string;
}

/**
 * Clean hand-drawn editorial frame mark for True Space Digital.
 */
export function BrandMark({
  variant = "light",
  size = 34,
  className = "",
}: BrandMarkProps) {
  const ink = variant === "dark" ? "#F4F0E8" : "#12302A";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6.5 7.2C13.5 6.1 22.8 6.4 29.4 7.1C30.3 14.2 29.8 22.6 29.1 29.2C21.8 30.1 13.4 29.6 6.8 28.9C5.9 21.6 6 14.2 6.5 7.2Z"
        stroke={ink}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11.5 23.8C16.2 19.7 20.6 15.6 24.8 11.4"
        stroke="#E4572E"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        d="M11.5 12.2C13.1 12 14.6 12.1 16.2 12.1"
        stroke={ink}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
