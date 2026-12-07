export function Logo({ size = 36 }: { size?: number }) {
  return (
    <img
      src="/logo.png"
      alt=""
      width={size}
      height={size}
      className="shrink-0 rounded-[24%] object-cover"
      style={{ width: size, height: size }}
    />
  );
}
