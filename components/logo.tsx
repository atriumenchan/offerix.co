export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M3 3h17l9 9v17H3V3z" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M20 3v9h9" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 18h12M8 23h8" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}
