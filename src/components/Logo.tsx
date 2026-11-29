export function Logo({ size = 36 }: { size?: number }) {
  return (
    <span className="relative inline-flex shrink-0" style={{ width: size, height: size }}>
      <span className="absolute -top-[3px] left-[3px] h-[7px] w-[7px] rounded-full bg-accent" />
      <span className="absolute -top-[3px] right-[3px] h-[7px] w-[7px] rounded-full bg-accent" />
      <span className="grid h-full w-full place-items-center rounded-lg border border-line/20 bg-panel">
        <svg
          width={size * 0.52}
          height={size * 0.52}
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 2c1.4 5.1 3.5 7.2 8.6 8.6-5.1 1.4-7.2 3.5-8.6 8.6-1.4-5.1-3.5-7.2-8.6-8.6C8.5 9.2 10.6 7.1 12 2Z"
            fill="rgb(var(--accent))"
          />
        </svg>
      </span>
    </span>
  );
}
