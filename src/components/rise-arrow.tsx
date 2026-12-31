/** The rising arrow from the Dalamin logo, drawn heavier so it reads at small sizes. */
export function RiseArrow({ className = 'size-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`rise-arrow ${className}`}
    >
      <path d="M3.5 19.5C10 17 15 12.5 19.5 5.5M11.5 6.5 19.5 5.5 20.5 13.5" />
    </svg>
  );
}
