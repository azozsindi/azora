import React, { useId } from 'react';

interface LogoProps {
  size?: number;
  className?: string;
  ariaLabel?: string;
  decorative?: boolean;
}

/**
 * AZORA Interlocking "AA" Monogram — Bold Symmetrical Inline SVG
 * Strict 3-color palette: Primary Blue (#2563EB / #3B82F6 / #60A5FA), Soft White (#F8FAFC), Secondary Black (#0B0D12)
 */
export const Logo: React.FC<LogoProps> = ({
  size = 46,
  className = '',
  ariaLabel = 'AZORA Digital Studio Logo',
  decorative = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const bgGradId = `azora-aa-bg-${uid}`;
  const blueGradId = `azora-aa-blue-${uid}`;
  const ringGradId = `azora-aa-ring-${uid}`;
  const cutMaskId = `azora-aa-cut-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : ariaLabel}
      aria-hidden={decorative ? true : undefined}
    >
      <defs>
        <radialGradient
          id={bgGradId}
          cx="50%"
          cy="22%"
          r="78%"
          gradientUnits="objectBoundingBox"
        >
          <stop offset="0%" stopColor="#152038" />
          <stop offset="100%" stopColor="#0B0D12" />
        </radialGradient>

        <linearGradient
          id={blueGradId}
          x1="8"
          y1="11"
          x2="38"
          y2="53"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="48%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>

        <linearGradient
          id={ringGradId}
          x1="0"
          y1="0"
          x2="64"
          y2="64"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#F8FAFC" stopOpacity="0.16" />
        </linearGradient>

        {/* Clean negative-space channel separating the interlocking White A over Blue A */}
        <mask id={cutMaskId}>
          <rect width="64" height="64" fill="#FFFFFF" />
          <path
            d="M41.5 11L25.5 53H33.2L41.5 28.5L49.8 53H57.5Z"
            fill="#000000"
            stroke="#000000"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path
            d="M32.5 38.2H50.5L52.2 43.4H30.8Z"
            fill="#000000"
            stroke="#000000"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
        </mask>
      </defs>

      {/* Secondary Black Emblem Base with Subtle Blue-White Rim */}
      <rect
        x="1.5"
        y="1.5"
        width="61"
        height="61"
        rx="16"
        fill={`url(#${bgGradId})`}
        stroke={`url(#${ringGradId})`}
        strokeWidth="1.5"
      />

      {/* First Geometric "A" — Bold Primary Blue (masked cleanly at interlock) */}
      <g mask={`url(#${cutMaskId})`}>
        <path
          d="M22.5 11L6.5 53H14.2L22.5 28.5L30.8 53H38.5Z"
          fill={`url(#${blueGradId})`}
        />
        <path d="M13.5 38.2H31.5L33.2 43.4H11.8Z" fill={`url(#${blueGradId})`} />
      </g>

      {/* Second Geometric "A" — Symmetrical Mirror in Crisp Soft White */}
      <g>
        <path
          d="M41.5 11L25.5 53H33.2L41.5 28.5L49.8 53H57.5Z"
          fill="#F8FAFC"
        />
        <path d="M32.5 38.2H50.5L52.2 43.4H30.8Z" fill="#F8FAFC" />
      </g>
    </svg>
  );
};
