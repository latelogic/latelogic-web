/** Soft cloud drawn behind the hero phone. */
export function Cloud({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/cloud.webp"
      alt=""
      aria-hidden="true"
      width={678}
      height={276}
      className={`pointer-events-none absolute w-[678px] max-w-none select-none ${className}`}
    />
  );
}
