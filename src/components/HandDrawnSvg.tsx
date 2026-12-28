import React from "react";

export function HandUnderline({
  children,
  variant = 1,
}: {
  children: React.ReactNode;
  variant?: 1 | 2;
}) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 220 14"
        preserveAspectRatio="none"
        className="pointer-events-none absolute -bottom-1 left-0 h-[9px] w-full"
        fill="none"
      >
        {variant === 1 ? (
          <path
            d="M2 8.5C45 4.2 108 3.5 162 6.8C186 8.2 204 7.5 218 5.2"
            stroke="#E4572E"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        ) : (
          <path
            d="M2 6.5C58 10.2 124 3.8 184 7.2C200 8.1 211 7.4 218 6.4"
            stroke="#E4572E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
        )}
      </svg>
    </span>
  );
}

export function HandMarginArrow({
  className = "",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 72 34"
      fill="none"
      className={className}
    >
      <path
        d="M68 6C44 4 24 11 8 24"
        stroke="#E4572E"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M14 14L6.5 25.5L19 26.5"
        stroke="#E4572E"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HandCircleAccent({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <span className="relative inline-block px-2 py-0.5">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 140 44"
        preserveAspectRatio="none"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M14 24C8 10 38 4 74 5C114 6 134 15 130 26C125 38 92 41 56 39C22 37 6 31 11 19"
          stroke="#E4572E"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}
