import type { Metadata } from "next";
import { careers } from "@/lib/careers";
import { site } from "@/lib/site";
import { MascotGif } from "@/components/ui/MascotGif";
import { RoleCard } from "@/components/careers/RoleCard";
import { Footer } from "@/components/sections/Footer";

export const dynamic = "force-static";

const title = `Careers - ${site.name}`;
export const metadata: Metadata = {
  title,
  description: careers.intro.body,
  alternates: { canonical: "/careers" },
  openGraph: { type: "website", url: "/careers", siteName: site.name, title, description: careers.intro.body },
};

/** Careers, in the landing page's style: hero with the mascots, pastel role cards, contact card. */
export default function CareersPage() {
  const { intro, cta } = careers;
  // Roles marked `hidden` in lib/careers.ts stay in the data but aren't listed.
  const roles = careers.roles.filter((r) => !("hidden" in r && r.hidden));
  return (
    <>
      <main id="main" className="overflow-x-clip">
        <div className="mx-auto flex w-full max-w-[1060px] flex-col px-4">
          <a
            href="/"
            className="font-display-medium mt-6 inline-flex w-fit items-center gap-1.5 rounded-full border border-[rgba(27,27,27,0.1)] px-3.5 py-2 text-sm leading-4 text-navy transition-colors hover:bg-[#f4f7ff]"
          >
            <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M10 3 5 8l5 5" />
            </svg>
            Home
          </a>

          {/* Hero: same type, colours and mascots as the landing page hero. */}
          <section className="relative flex flex-col items-center pt-[70px] pb-[90px] max-[645px]:pt-[130px] max-[645px]:pb-16" aria-labelledby="careers-title">
            <div className="pointer-events-none absolute inset-0" aria-hidden="true">
              <div className="absolute top-[40px] left-[30px] size-[180px] max-[900px]:left-[-40px] max-[645px]:top-[16px] max-[645px]:left-[-34px] max-[645px]:size-[110px]">
                <MascotGif
                  gif="/images/hero/mascot-left.gif"
                  still="/images/hero/mascot-left.webp"
                  size={210}
                  durationMs={3770}
                  className="absolute top-1/2 left-1/2 h-auto max-w-none -translate-x-1/2 -translate-y-1/2 max-[645px]:w-[126px]!"
                />
              </div>
              <div className="absolute top-[170px] right-[40px] size-[140px] max-[900px]:right-[-30px] max-[645px]:top-[44px] max-[645px]:right-[-24px] max-[645px]:size-[90px]">
                <MascotGif
                  gif="/images/hero/mascot-right.gif"
                  still="/images/hero/mascot-right.webp"
                  size={162}
                  durationMs={3800}
                  className="absolute top-1/2 left-1/2 h-auto max-w-none -translate-x-1/2 -translate-y-1/2 max-[645px]:w-[104px]!"
                />
              </div>
            </div>

            <div className="relative z-[1] flex flex-col items-center px-6 text-center">
              <span className="font-display-medium rounded-full bg-[#ebf1ff] px-4 py-2 text-sm leading-4 text-brand">{intro.kicker}</span>
              <h1
                id="careers-title"
                className="font-display mt-6 flex flex-col items-center gap-[10px] text-[72px] leading-[72px] text-black max-[645px]:gap-[5px] max-[645px]:text-[44px] max-[645px]:leading-[46px]"
              >
                <span className="animate-rise block">{intro.lines[0]}</span>
                <span className="animate-rise block text-brand-vivid [animation-delay:120ms]">{intro.lines[1]}</span>
              </h1>
              <p className="mx-auto my-[30px] max-w-[560px] text-xl leading-8 text-black/70 max-[645px]:my-5 max-[645px]:text-base max-[645px]:leading-7">
                {intro.body}
              </p>
              <a
                href="#roles"
                className="font-display-medium inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-base leading-5 font-medium! text-white transition-opacity hover:opacity-85 focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#1b1b1b] focus-visible:outline-none max-[600px]:text-sm"
                style={{ fontStretch: "120%" }}
              >
                {intro.cta}
                <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
                </svg>
              </a>
            </div>
          </section>

          {/* Roles */}
          <section id="roles" className="mx-auto w-full max-w-[920px] scroll-mt-8 pb-24 max-[645px]:pb-16" aria-labelledby="roles-title">
            <div className="mb-8 flex items-end justify-between gap-4 max-[645px]:mb-6">
              <h2 id="roles-title" className="font-display text-[42px] leading-[1.1] text-black max-[1024px]:text-[36px] max-[645px]:text-[30px]">
                {careers.rolesTitle}
              </h2>
              <span className="font-display-medium mb-1.5 rounded-full border border-[rgba(27,27,27,0.1)] px-3 py-1.5 text-sm leading-4 text-navy">
                {roles.length} {roles.length === 1 ? "role" : "roles"}
              </span>
            </div>
            <ul className="flex flex-col gap-6 max-[645px]:gap-4">
              {roles.map((role) => (
                <li key={role.title}>
                  <RoleCard role={role} />
                </li>
              ))}
            </ul>

            {/* Same dashed brand outline the FAQ uses for an open answer. */}
            <div className="mt-6 flex items-center justify-between gap-6 rounded-[36px] border border-dashed border-brand bg-[rgba(52,116,255,0.03)] px-9 py-8 max-[645px]:mt-4 max-[645px]:flex-col max-[645px]:items-start max-[645px]:rounded-[28px] max-[645px]:px-6 max-[645px]:py-7">
              <div>
                <h2 className="font-display text-[28px] leading-[32px] text-navy max-[645px]:text-[24px] max-[645px]:leading-[28px]">{cta.title}</h2>
                <p className="mt-2 text-base leading-[21px] text-muted">{cta.body}</p>
              </div>
              <a
                href={cta.href}
                className="font-display-medium inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-ink px-5 text-base leading-5 font-medium! text-white transition-opacity hover:opacity-85 focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#1b1b1b] focus-visible:outline-none max-[600px]:text-sm"
                style={{ fontStretch: "120%" }}
              >
                {cta.label}
              </a>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
