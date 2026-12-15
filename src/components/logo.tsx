import * as React from "react";

interface LogoProps {
  className?: string;
  size?: number;
}

/**
 * Verdant mark redrawn as crisp vector from the provided logo:
 * - Rounded emerald (#10B981) "C" on the left
 * - Solid white (#FAFAFA) A-chevron triangle overlapping the lower right
 * - Small emerald (#10B981) diamond centered inside the chevron
 */
export function VerdantLogo({ className, size = 28 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Rounded emerald "C" */}
      <path
        d="M46.5 14H22.5C16.701 14 12 18.701 12 24.5V41.5C12 47.299 16.701 52 22.5 52H46.5"
        stroke="#10B981"
        strokeWidth="9.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* White chevron / A-triangle overlapping the lower right */}
      <path
        d="M42.8 24.2L55.2 44.2C56.2 45.8 55.05 47.8 53.15 47.8H46.9C45.95 47.8 45.1 47.28 44.65 46.45L41.2 40.2L37.75 46.45C37.3 47.28 36.45 47.8 35.5 47.8H29.25C27.35 47.8 26.2 45.8 27.2 44.2L39.6 24.2C40.35 22.98 42.05 22.98 42.8 24.2Z"
        fill="#FAFAFA"
      />
      {/* Inner emerald diamond */}
      <rect
        x="41.2"
        y="30.6"
        width="6.4"
        height="6.4"
        rx="1.1"
        transform="rotate(45 41.2 30.6)"
        fill="#10B981"
      />
    </svg>
  );
}
