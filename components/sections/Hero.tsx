import { hero } from "@/lib/content";
import { site } from "@/lib/site";
import { Cloud } from "@/components/ui/Cloud";
import { MascotGif } from "@/components/ui/MascotGif";
import { HeroPhone } from "@/components/ui/HeroPhone";

/** Phone peeking out of a cloud, two mascots, the two-line title, tagline and two buttons. */
export function Hero() {
  return (
    <section className="relative mt-[50px] mb-[50px] flex flex-col items-center" aria-labelledby="hero-title">
      {/* Mascots: each GIF plays its eye animation once on load (sleepy, eyes
          open, blink, then rests with eyes open), and replays on hover or tap.
          Reduced-motion visitors get the still final frame instead. */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute top-[120px] left-[50px] z-[1] size-[200px] max-[500px]:top-[100px] max-[500px]:left-[-100px]">
          <MascotGif
            gif="/images/hero/mascot-left.gif"
            still="/images/hero/mascot-left.webp"
            size={232}
            durationMs={3770}
            className="absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </div>
        <div className="absolute top-[200px] right-[70px] z-[1] size-[150px] max-[500px]:top-[160px] max-[500px]:right-[-60px]">
          <MascotGif
            gif="/images/hero/mascot-right.gif"
            still="/images/hero/mascot-right.webp"
            size={174}
            durationMs={3800}
            className="absolute top-1/2 left-1/2 max-w-none -translate-x-1/2 -translate-y-1/2"
          />
        </div>
      </div>

      {/* Phone, clipped at 440px so the cloud can cover its lower half */}
      <div className="relative z-[2] flex h-[440px] items-start justify-center overflow-hidden pt-[50px] max-[645px]:pt-0">
        <div className="w-[332px] max-[645px]:h-[350px] max-[645px]:w-[228px] max-[645px]:overflow-hidden">
          {/* 332px phone, scaled to 228px wide on phones (228 / 332) */}
          <HeroPhone className="origin-top-left max-[645px]:scale-[0.686747]" />
        </div>
      </div>

      <Cloud className="top-[267px] left-[calc(50%-341px)] z-[2] max-[645px]:top-[217px]" />

      <div className="relative z-[2] -mt-5 px-6 text-center max-[645px]:-mt-[130px] max-[645px]:px-2">
        <h1
          id="hero-title"
          className="font-display flex flex-col items-center gap-[10px] text-[72px] leading-[72px] text-black max-[645px]:gap-[5px] max-[645px]:text-[length:min(48px,11vw)] max-[645px]:leading-[1.02]"
        >
          <span className="sr-only">{`${site.name}: ${hero.lines.join(" ")}`}</span>
          <span aria-hidden="true" className="animate-rise block">
            {hero.lines[0]}
          </span>
          <span aria-hidden="true" className="animate-rise block text-balance text-brand-vivid [animation-delay:120ms]">
            {hero.lines[1]}
          </span>
        </h1>
        <p className="mx-auto my-[30px] text-xl leading-8 text-black/70 max-[645px]:my-[15px] max-[645px]:text-lg max-[500px]:my-[10px] max-[500px]:text-base max-[380px]:text-[14.5px] max-[380px]:leading-7">
          {hero.tagline[0]}
          <br />
          {hero.tagline[1]}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={hero.primary.href}
            className="font-display-medium inline-flex h-11 items-center justify-center gap-2 rounded-full bg-ink px-5 text-base leading-5 font-medium! text-white transition-opacity hover:opacity-85 focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#1b1b1b] focus-visible:outline-none max-[600px]:px-4 max-[600px]:text-sm"
            style={{ fontStretch: "120%" }}
          >
            {hero.primary.label}
            <svg viewBox="0 0 16 16" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
            </svg>
          </a>
          <a
            href={hero.secondary.href}
            className="font-display-medium inline-flex h-11 items-center justify-center gap-2 rounded-full border border-[rgba(27,27,27,0.15)] bg-white px-5 text-base leading-5 font-medium! text-ink transition-colors hover:bg-[#f4f7ff] focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#1b1b1b] focus-visible:outline-none max-[600px]:px-4 max-[600px]:text-sm"
            style={{ fontStretch: "120%" }}
          >
            {hero.secondary.label}
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
