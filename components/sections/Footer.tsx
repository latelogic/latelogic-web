import { site } from "@/lib/site";

type Link = { label: string; href: string };

function LinkColumn({ id, title, links }: { id: string; title: string; links: readonly Link[] }) {
  return (
    <nav className="flex flex-col gap-4" aria-labelledby={id}>
      <h2 id={id} className="text-base leading-5 font-semibold">
        {title}
      </h2>
      <ul className="flex flex-col gap-3">
        {links.map((l) => {
          const external = l.href.startsWith("http");
          return (
            <li key={l.label} className="leading-5">
              <a
                href={l.href}
                {...(external ? { target: "_blank", rel: "noopener" } : {})}
                className="text-sm leading-[17px] text-white/80 transition-colors hover:text-white"
              >
                {l.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/** Dark footer: wordmark and sign-off, product and company links, the oversized wordmark, and the
 *  lime sloth peeking up from the bottom edge to wave goodbye. */
export function Footer() {
  const year = 2026;
  return (
    <footer className="relative w-full overflow-hidden rounded-t-[40px] bg-ink px-6 pt-16 text-white max-[768px]:rounded-t-[28px] max-[768px]:pt-12">
      <div className="mx-auto flex max-w-[1024px] flex-col gap-[65px] max-[768px]:gap-12">
        <div className="grid grid-cols-3 gap-8 max-[768px]:grid-cols-1 max-[768px]:gap-12">
          <div className="flex flex-col gap-4">
            <a href="/" className="font-display w-fit text-[26px] leading-7 text-white" aria-label={`${site.name} home`}>
              {site.name}
            </a>
            <span className="text-sm leading-[17px] text-white/80">late. but worth the wait</span>
            {site.email ? (
              <a href={`mailto:${site.email}`} className="text-sm leading-[17px] text-white/80 transition-colors hover:text-white">
                {site.email}
              </a>
            ) : null}
          </div>
          <LinkColumn id="footer-products" title="Our products" links={site.footer.products} />
          <LinkColumn id="footer-company" title="Company" links={site.footer.company} />
        </div>
        <p className="border-t border-white/10 pt-6 text-sm leading-[17px] text-white/60">
          {site.name} &copy; {year}. {site.signoff}
        </p>
      </div>
      {/* Oversized wordmark, cropped by the bottom edge. */}
      <div className="mx-auto -mb-[3.2%] mt-10 max-w-[1024px] max-[768px]:mt-8" aria-hidden="true">
        <svg viewBox="0 0 1024 230" className="block h-auto w-full">
          <text
            x="512"
            y="200"
            textAnchor="middle"
            textLength="1010"
            lengthAdjust="spacingAndGlyphs"
            className="font-display"
            style={{ fontSize: 232, fill: "#262626", translate: "none", WebkitTextStroke: 0, letterSpacing: 0 }}
          >
            {site.name}
          </text>
        </svg>
      </div>
      {/* Sloth (design/footer-sloths/, recoloured to the app icon's lime). Its flat bottom sits on the
          footer's bottom edge, so it looks like it is peeking up from below the page. */}
      <img
        src="/images/footer/sloth-peek.webp"
        alt=""
        aria-hidden="true"
        width={582}
        height={428}
        loading="lazy"
        className="pointer-events-none absolute right-[max(24px,calc(50%-500px))] bottom-0 block w-[230px] max-[768px]:w-[150px] max-[480px]:right-4 max-[480px]:w-[120px]"
      />
    </footer>
  );
}
