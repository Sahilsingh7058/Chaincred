import * as React from "react";

export function LogoMark({ className = "h-6 w-6" }: { className?: string }) {
  const gradId = React.useId();
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      role="img"
      aria-label="ChainCred logo"
      fill="none"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="hsl(160,84%,45%)" />
          <stop offset="100%" stopColor="hsl(192,90%,48%)" />
        </linearGradient>
      </defs>
      <circle cx={12} cy={12} r={10.5} fill={`url(#${gradId})`} opacity={0.12} />
      <path
        d="M15.5 7.5a6 6 0 1 0 0 9"
        strokeWidth={2.5}
        strokeLinecap="round"
        stroke={`url(#${gradId})`}
      />
    </svg>
  );
}
