/**
 * Product card for the feature rows: two scalloped petal layers that slowly
 * turn in opposite directions, with the phone + sticker image on top.
 *
 * The petal geometry matches design/products/render-cards.mjs (card 450x514,
 * flower centred at 225,257), so the transparent foreground images line up.
 * Each layer is a 700x700 square centred on the flower and rotated as a whole,
 * which keeps the animation to a compositor-only transform.
 */

type Circle = { cx: number; cy: number; r: number };

const C = 350; // layer centre in its own 700x700 box

function flower(ringR: number, n: number, petalR: number, coreR: number, rot: number): Circle[] {
  const petals = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rot;
    return { cx: C + Math.cos(a) * ringR, cy: C + Math.sin(a) * ringR, r: petalR };
  });
  return [{ cx: C, cy: C, r: coreR }, ...petals];
}

const OUTER = flower(238, 9, 92, 236, 0.2);
const INNER = flower(196, 9, 78, 200, 0.55);

// 700px layer placed so its centre sits on the flower centre (225,257) of a 450x514 card.
const layerStyle = {
  left: `${((225 - C) / 450) * 100}%`,
  top: `${((257 - C) / 514) * 100}%`,
  width: `${(700 / 450) * 100}%`,
  aspectRatio: "1",
} as const;

function Petals({ circles, fill, className }: { circles: Circle[]; fill: string; className: string }) {
  return (
    <div aria-hidden="true" className={`absolute ${className}`} style={layerStyle}>
      <svg viewBox="0 0 700 700" className="block size-full">
        {circles.map((c, i) => (
          <circle key={i} cx={c.cx.toFixed(1)} cy={c.cy.toFixed(1)} r={c.r} fill={fill} />
        ))}
      </svg>
    </div>
  );
}

export function ProductCard({
  foreground,
  alt,
  light,
  ring,
}: {
  /** transparent phone + sticker image, 450x514 at 2x */
  foreground: string;
  alt: string;
  /** pale base colour and the stronger petal-band colour */
  light: string;
  ring: string;
}) {
  return (
    <div
      className="relative isolate aspect-[450/514] w-full max-w-[500px] overflow-hidden rounded-[24px]"
      style={{ backgroundColor: light }}
    >
      <Petals circles={OUTER} fill={ring} className="petals-spin" />
      <Petals circles={INNER} fill={light} className="petals-spin-reverse" />
      <img
        src={foreground}
        alt={alt}
        width={450}
        height={514}
        loading="lazy"
        className="absolute inset-0 size-full"
      />
    </div>
  );
}
