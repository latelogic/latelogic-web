import { bento, marqueeRows, type Magnet } from "@/lib/content";
import { DownloadButton } from "@/components/ui/DownloadButton";
import { NotificationStack } from "./NotificationStack";

const card =
  "overflow-hidden rounded-[36px] border border-[rgba(27,27,27,0.1)] transition-transform duration-300 hover:-translate-y-1 max-[680px]:col-[1/-1]! max-[680px]:row-auto!";

/** Five-card bento grid under the hero. */
export function Bento() {
  return (
    <section className="mx-auto w-full max-w-[1200px] px-4 py-16 max-[1024px]:py-12 max-[680px]:py-8">
      <div className="grid auto-rows-[minmax(100px,auto)] grid-cols-12 gap-6 max-[1024px]:gap-5 max-[680px]:grid-cols-1 max-[680px]:gap-4">
        <MagnetsCard />
        <AudioCard />
        <FunCard />
        <LoopCard />
        <CtaCard />
      </div>
    </section>
  );
}

function MagnetsCard() {
  return (
    <div className={`${card} col-[1/7] row-[1] min-h-[320px] bg-[#fff2d7] max-[680px]:min-h-[240px]`}>
      <div className="flex size-full flex-col gap-12 py-9">
        <div className="flex items-center gap-4 px-9 max-[640px]:px-6">
          <h2 className="font-display text-[36px] leading-[39px] whitespace-pre-line text-[#7a5400] max-[500px]:text-[27px] max-[500px]:leading-[30px]">
            {bento.magnets.title}
          </h2>
          <img src="/images/bento/magnets-illo.webp" alt="" aria-hidden="true" width={96} height={97} className="w-24 shrink-0" />
        </div>
        <div className="flex flex-col gap-3 overflow-hidden">
          {marqueeRows.map((row, i) => (
            <div key={i} className="marquee-mask relative w-full overflow-hidden">
              <div className={`flex w-max gap-3 ${i % 2 === 0 ? "animate-marquee-left" : "animate-marquee-right"}`}>
                {[...row, ...row].map((m, j) => (
                  <MagnetTile key={j} magnet={m} hidden={j >= row.length} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MagnetTile({ magnet, hidden }: { magnet: Magnet; hidden: boolean }) {
  return (
    <div
      aria-hidden={hidden || undefined}
      className="flex min-w-[306px] flex-col gap-[7px] rounded-[20px] bg-white p-5 max-[640px]:min-w-[180px] max-[640px]:p-4"
    >
      <div className="flex items-center gap-2">
        <img src={magnet.icon} alt="" width={24} height={24} className="size-6 rounded-[5px]" />
        <h3 className="font-display text-[17px] leading-6 text-navy">{magnet.name}</h3>
      </div>
      <p className="text-[17.5px] leading-[25px] whitespace-nowrap text-[#6d6d6d]">{magnet.description}</p>
    </div>
  );
}

function AudioCard() {
  return (
    <div className={`${card} col-[7/-1] row-[1/3] min-h-[460px] bg-[#c6d8ff] max-[680px]:min-h-[240px]`}>
      <div className="flex size-full flex-col gap-4 py-9">
        <div className="flex items-start gap-4 px-9">
          <h2 className="font-display max-w-[230px] text-[36px] leading-[39px] text-navy">{bento.audio.title}</h2>
          <img src="/images/bento/live-audio-icon.webp" alt="" aria-hidden="true" width={36} height={36} className="size-9" />
        </div>
        <p className="px-9 text-lg leading-8 text-navy">{bento.audio.body}</p>
        <div className="relative top-[30px] left-1/2 w-full max-w-[399px] -translate-x-1/2 -rotate-12 overflow-hidden rounded-[34px] shadow-[0_2.115px_25.382px_0_rgba(0,0,0,0.16)]">
          <img
            src="/images/bento/live-audio-card.webp"
            alt="A voice message playing with a waveform and live captions"
            width={399}
            height={308}
            loading="lazy"
            className="block h-auto w-full"
          />
        </div>
      </div>
    </div>
  );
}

/** Collage positions copied from the reference layout (container 436 x 431). */
const collage = [
  { src: "/images/bento/fun-groceries.webp", w: 205, h: 262, pos: "left-[2%] top-0 z-[1] max-[680px]:top-[-20%]", rotate: -12, alt: "Shared groceries list" },
  { src: "/images/bento/fun-pet.webp", w: 416, h: 256, pos: "right-[2%] top-[35%] z-[2] max-[680px]:top-[5%]", rotate: -8, alt: "Virtual pet bouncing in its garden" },
  { src: "/images/bento/fun-note.webp", w: 205, h: 139, pos: "right-[2%] top-[5%] z-[3] max-[680px]:top-[-40%]", rotate: 0, alt: "A joke pinned as a note" },
  { src: "/images/bento/fun-lexico.webp", w: 205, h: 255, pos: "left-0 top-[75%] z-[2] max-[680px]:left-[-20%]", rotate: 10, alt: "Word game score card" },
  { src: "/images/bento/fun-poll.webp", w: 205, h: 261, pos: "right-[-5%] top-[60%] z-[3] max-[680px]:right-[-20%]", rotate: -10, alt: "Trip destination poll" },
];

function FunCard() {
  return (
    <div className={`${card} col-[1/7] row-[2/4] min-h-[600px] bg-[#ffe0f8] max-[680px]:min-h-[320px]`}>
      <div className="flex size-full flex-col gap-[42px] p-6">
        <div className="flex items-center">
          <h2 className="font-display max-w-[300px] text-[32px] leading-[1.2] text-[#cc009e]">{bento.fun.title}</h2>
        </div>
        <div className="relative w-full flex-1">
          {collage.map((c) => (
            <div key={c.src} className={`absolute ${c.pos}`} style={{ width: c.w, rotate: `${c.rotate}deg` }}>
              <img
                src={c.src}
                alt={c.alt}
                width={c.w}
                height={c.h}
                loading="lazy"
                className="size-full rounded-[24px] object-contain shadow-[0_2.315px_18.519px_0_rgba(0,0,0,0.1)]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function LoopCard() {
  return (
    <div className={`${card} col-[7/-1] row-[3] min-h-[400px] bg-[#d7f4e4] max-[680px]:min-h-[240px]`}>
      <div className="relative flex size-full flex-col gap-4 py-9">
        <div className="flex items-start gap-4 px-9">
          <h2 className="font-display text-[36px] leading-[39px] text-[#003421]">{bento.loop.title}</h2>
        </div>
        <p className="px-9 text-lg leading-8 text-[#003421]">{bento.loop.body}</p>
        <NotificationStack />
      </div>
    </div>
  );
}

function CtaCard() {
  return (
    <div className={`${card} col-[1/-1] row-[4] min-h-[160px] bg-[#feeeec] max-[680px]:min-h-[120px]`}>
      <div className="flex size-full flex-row items-center gap-4 p-9 max-[750px]:flex-col max-[750px]:items-start max-[600px]:items-center max-[600px]:p-6">
        <div className="flex flex-1 flex-col items-start justify-start gap-2 max-[600px]:items-center max-[600px]:text-center">
          <h2 className="font-display text-[36px] leading-[39px] text-[#741307]">{bento.cta.title}</h2>
          <p className="text-lg leading-8 text-[#741307]">{bento.cta.body}</p>
        </div>
        <div className="relative mx-auto max-[750px]:w-full max-[600px]:text-center">
          <img
            src="/images/bento/character-yellow.webp"
            alt=""
            aria-hidden="true"
            width={150}
            height={150}
            className="animate-float absolute top-[-50px] left-[-150px] z-[1] size-[150px] max-[750px]:top-[-100px] max-[750px]:right-[-30px] max-[750px]:left-auto max-[600px]:hidden"
          />
          <DownloadButton />
        </div>
      </div>
    </div>
  );
}
