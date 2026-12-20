import { site } from "@/lib/site";

/** Black pill CTA with the Apple mark ("Download on TestFlight"). */
export function DownloadButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={site.downloadUrl}
      className={`font-display-medium inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-4 py-3 text-base leading-5 font-medium! text-white transition-opacity hover:opacity-85 focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#1b1b1b] focus-visible:outline-none max-[600px]:px-3.5 max-[600px]:text-sm ${className}`}
      style={{ fontStretch: "120%" }}
    >
      <img src="/images/apple.png" alt="" aria-hidden="true" width={16} height={20} className="h-5 w-4" />
      {site.downloadLabel}
    </a>
  );
}
