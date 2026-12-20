import type { CSSProperties, ReactNode } from "react";
import type { Role, RoleArt } from "@/lib/careers";

const badgeIcons: Record<RoleArt["badge"], ReactNode> = {
  code: <path d="M8.5 7 4 12l4.5 5M15.5 7 20 12l-4.5 5M13.5 5l-3 14" />,
  pencil: <path d="M4 20l1-4L16 5l3 3L8 19l-4 1ZM14 7l3 3" />,
  layout: <path d="M5 5h14v14H5zM5 10h14M10 10v9" />,
};

/** The sloth with a small job badge. */
function Art({ art, accent, bg, className = "" }: { art: RoleArt; accent: string; bg: string; className?: string }) {
  return (
    <div className={`relative shrink-0 ${className}`} aria-hidden="true">
      <img
        src={art.src}
        alt=""
        width={232}
        height={232}
        loading="lazy"
        className="block size-full"
      />
      <span
        className="absolute right-[2%] bottom-[4%] grid size-[34%] place-items-center rounded-full shadow-[0_0_0_4px_var(--card-bg),0_6px_14px_rgba(0,0,0,0.14)] max-[640px]:shadow-[0_0_0_2.5px_var(--card-bg),0_3px_8px_rgba(0,0,0,0.14)]"
        style={{ background: accent, "--card-bg": bg } as CSSProperties}
      >
        <svg viewBox="0 0 24 24" className="size-[56%]" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          {badgeIcons[art.badge]}
        </svg>
      </span>
    </div>
  );
}

/** One open role as a pastel card: team pill, title, hook, "Apply" link and the mascot. */
export function RoleCard({ role }: { role: Role }) {
  const { bg, title, accent } = role.colors;
  return (
    <a
      href={role.href}
      className="group relative flex items-center justify-between gap-8 overflow-hidden rounded-[36px] border border-[rgba(27,27,27,0.1)] px-9 py-9 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand max-[640px]:items-start max-[640px]:rounded-[28px] max-[640px]:px-6 max-[640px]:py-7"
      style={{ background: bg }}
    >
      <div className="flex min-w-0 flex-col items-start gap-4 max-[640px]:w-full max-[640px]:gap-3">
        {/* On phones the mascot sits beside the team pill so the title gets the full width. */}
        <div className="flex w-full items-center justify-between">
          <span
            className="font-display-medium rounded-full bg-white/75 px-3.5 py-1.5 text-sm leading-4 max-[640px]:text-[13px]"
            style={{ color: title }}
          >
            {role.team}
          </span>
          <Art art={role.art} accent={accent} bg={bg} className="-my-3 hidden size-[72px] max-[640px]:block" />
        </div>
        <h3
          className="font-display text-[40px] leading-[44px] max-[1024px]:text-[36px] max-[1024px]:leading-[40px] max-[640px]:text-[27px] max-[640px]:leading-[30px]"
          style={{ color: title }}
        >
          {role.title}
        </h3>
        <p className="text-lg leading-8 text-navy/75 max-[640px]:text-base max-[640px]:leading-6">{role.hook}</p>
        <span className="mt-1 inline-flex items-center gap-1.5 text-base leading-[21px] font-semibold" style={{ color: title }}>
          Apply
          <span aria-hidden="true">
            &rarr;
          </span>
          <span className="sr-only">for {role.title}</span>
        </span>
      </div>
      <Art art={role.art} accent={accent} bg={bg} className="size-[150px] max-[640px]:hidden" />
    </a>
  );
}
