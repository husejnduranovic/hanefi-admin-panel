export default function Spinner({
  size = 24,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-block animate-spin rounded-full border-2 border-white/70 border-t-transparent ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
