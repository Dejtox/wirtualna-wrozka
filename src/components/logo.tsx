export function MoonMark({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
      <circle cx="16" cy="16" r="14" />
      <path d="M20 6a10 10 0 1 0 0 20a12 12 0 0 1 0-20z" />
      <circle cx="16" cy="16" r="1.5" fill="currentColor" />
    </svg>
  );
}
