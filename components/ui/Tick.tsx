/** Hand-drawn check mark used in the feature lists. */
export function Tick({ color }: { color: string }) {
  return (
    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" aria-hidden="true" className="shrink-0">
      <path
        d="M1.35 10.3 6 15.1C7.4 11 8.6 8.3 10 6.3c1.3-1.9 2.9-3.5 4.6-4.9"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
