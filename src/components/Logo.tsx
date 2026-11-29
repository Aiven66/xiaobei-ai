export function Logo({ size = 38 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="xb-logo-grad" x1="4" y1="6" x2="44" y2="46" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#D9542B" />
          <stop offset="0.6" stopColor="#E0A44A" />
          <stop offset="1" stopColor="#3D6B5B" />
        </linearGradient>
      </defs>
      <circle cx="14" cy="12" r="6" fill="url(#xb-logo-grad)" />
      <circle cx="34" cy="12" r="6" fill="url(#xb-logo-grad)" />
      <rect x="3" y="10" width="42" height="36" rx="12" fill="url(#xb-logo-grad)" />
      <path
        d="M24 18c1.8 5.4 3.4 7 8.8 8.8-5.4 1.8-7 3.4-8.8 8.8-1.8-5.4-3.4-7-8.8-8.8 5.4-1.8 7-3.4 8.8-8.8Z"
        fill="#FFF8F0"
      />
    </svg>
  );
}
