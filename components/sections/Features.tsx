import { features } from "@/lib/content";
import { Tick } from "@/components/ui/Tick";
import { ProductCard } from "@/components/ui/ProductCard";

/** Three alternating image / text rows. */
export function Features() {
  return (
    <section id="products" aria-label="Our products" className="mx-auto flex max-w-[1200px] scroll-mt-6 flex-col gap-[160px] px-6 py-[120px] max-[1024px]:gap-[120px] max-[1024px]:py-20">
      {features.map((f) => (
        <div
          key={f.title}
          className={`grid grid-cols-2 items-center gap-20 max-[1024px]:gap-12 max-[768px]:grid-cols-1 max-[768px]:gap-8 ${
            f.reversed ? "[direction:rtl] max-[768px]:[direction:ltr]" : ""
          }`}
        >
          <div className="flex w-full items-center justify-center [direction:ltr]">
            <ProductCard foreground={f.image} alt={f.imageAlt} light={f.card.light} ring={f.card.ring} />
          </div>
          <div className="flex flex-col gap-6 [direction:ltr] max-[768px]:items-center max-[768px]:text-center">
            <h2
              className="font-display text-[44px] leading-[48px] text-balance max-[1024px]:text-[36px] max-[768px]:text-[32px]"
              style={{ color: f.colors.title }}
            >
              {f.title}
            </h2>
            <p className="max-w-[480px] text-base leading-[21px] text-muted">{f.body}</p>
            <ul className="mt-6 flex flex-col gap-4 max-[768px]:w-full max-[768px]:items-center">
              {f.points.map((point) => (
                <li key={point} className="flex items-center gap-4 text-base leading-[21px]" style={{ color: f.colors.point }}>
                  <Tick color={f.colors.tick} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <a
              href={f.link.href}
              target="_blank"
              rel="noopener"
              className="group inline-flex w-fit items-center gap-1.5 text-base leading-[21px] font-semibold underline-offset-4 hover:underline"
              style={{ color: f.colors.title }}
            >
              Visit {f.link.label}
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      ))}
    </section>
  );
}
