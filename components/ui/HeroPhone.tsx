import type { CSSProperties } from "react";

/**
 * The hero phone: Flightpoints, Roompoints and SeatMap take turns on screen. Each one holds at
 * the top, scrolls down to its search UI, then swipes away as the next arrives (CSS only; the
 * keyframes are `hp-swipe` / `hp-scroll` in globals.css). Screens are real captures from the
 * products, rendered 316px wide by design/hero/render-phone.mjs; the light frame with its
 * see-through screen sits on top (design/hero/make-frame.py).
 *
 * Laid out at 332 x 719 CSS px; the hero scales it down on phones.
 */
type Screen = {
  name: string;
  src: string;
  /** Rendered height at 316px wide. */
  height: number;
  /** How far the page scrolls while it is on screen, in px (negative = up): on desktop, and on
   *  phones, where more of the screen shows above the cloud so a shorter page can scroll less. */
  scroll: number;
  scrollSm: number;
  /** Status-bar background; the clock and icons stay put above the slides (see StatusIcons). */
  statusBg: string;
};

const screens: Screen[] = [
  { name: "Flightpoints", src: "/images/hero/screen-flightpoints.webp", height: 525, scroll: -245, scrollSm: -165, statusBg: "#0a5afe" },
  { name: "Roompoints", src: "/images/hero/screen-roompoints.webp", height: 684, scroll: -250, scrollSm: -250, statusBg: "#fff" },
  { name: "SeatMap", src: "/images/hero/screen-seatmap.webp", height: 684, scroll: -390, scrollSm: -330, statusBg: "#fff" },
];

/** Each slide's place in the 15s loop: the first is on screen at load, the others wait off to the right. */
const delays = ["0s", "-10s", "-5s"];

/**
 * Clock and status icons, fixed above the sliding screens like the real status bar. Their colour
 * follows the screen underneath (`hp-status`: white on Flightpoints' blue, dark on the other two),
 * so the keyframes assume the order above.
 */
function StatusIcons() {
  return (
    <div className="hp-status absolute inset-x-0 top-0 z-[2] flex h-[42px] items-center justify-between pt-[3px] pr-[29px] pl-[42px] text-white">
      <span className="text-[15px] font-semibold tracking-[-0.2px] tabular-nums">9:41</span>
      <span className="flex items-center gap-[5px]">
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1" />
          <rect x="4.5" y="5" width="3" height="6" rx="1" />
          <rect x="9" y="2.5" width="3" height="8.5" rx="1" />
          <rect x="13.5" y="0" width="3" height="11" rx="1" />
        </svg>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="currentColor">
          <path d="M7.5 2.2c2.1 0 4 .8 5.5 2.1l1-1A9.2 9.2 0 0 0 7.5.8 9.2 9.2 0 0 0 1 3.3l1 1a7.8 7.8 0 0 1 5.5-2.1Zm0 3c1.3 0 2.5.5 3.4 1.3l1-1a6.3 6.3 0 0 0-8.8 0l1 1c.9-.8 2.1-1.3 3.4-1.3Zm0 3c.5 0 1 .2 1.3.5L7.5 10 6.2 8.7c.3-.3.8-.5 1.3-.5Z" />
        </svg>
        <svg width="25" height="12" viewBox="0 0 25 12">
          <rect x=".5" y=".5" width="21" height="11" rx="3.5" fill="none" stroke="currentColor" strokeOpacity=".4" />
          <rect x="2" y="2" width="18" height="8" rx="2" fill="currentColor" />
          <rect x="23" y="4" width="1.5" height="4" rx=".75" fill="currentColor" fillOpacity=".4" />
        </svg>
      </span>
    </div>
  );
}

export function HeroPhone({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Flightpoints, Roompoints and SeatMap open on a phone, one after another"
      className={`hp relative h-[719px] w-[332px] ${className}`}
    >
      {/* Screen: clipped to the frame's inner corners so nothing leaks past the bezel. */}
      <div className="absolute top-[16px] left-[8px] h-[687px] w-[316px] overflow-hidden rounded-[38px] bg-white">
        {screens.map((s, i) => (
          <div
            key={s.name}
            className="hp-slide absolute inset-0 overflow-hidden bg-white"
            // Resting place when motion is off: only the first screen shows. (A transform, not
            // Tailwind's translate-*, which would add to the animated transform.)
            style={{ animationDelay: delays[i], transform: i === 0 ? undefined : "translateX(100%)" }}
          >
            <div className="absolute inset-x-0 top-0 z-[1] h-[42px]" style={{ background: s.statusBg }} />
            <div
              className="hp-scroll absolute inset-x-0 top-[42px]"
              style={{ animationDelay: delays[i], "--hp-y-lg": `${s.scroll}px`, "--hp-y-sm": `${s.scrollSm}px` } as CSSProperties}
            >
              <img
                src={s.src}
                alt=""
                width={316}
                height={s.height}
                fetchPriority={i === 0 ? "high" : "auto"}
                decoding="async"
                className="block h-auto w-full"
              />
            </div>
          </div>
        ))}
        <StatusIcons />
      </div>
      <img
        src="/images/hero/phone-frame.webp"
        alt=""
        width={332}
        height={719}
        className="pointer-events-none absolute inset-0 block h-full w-full"
      />
    </div>
  );
}
