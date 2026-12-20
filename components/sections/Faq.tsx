"use client";

import { useState } from "react";
import { faqs } from "@/lib/content";

/** Sticky title on the left, accordion on the right. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="w-full overflow-hidden" aria-labelledby="faq-title">
      <div className="mx-auto grid max-w-[1024px] grid-cols-[350px_1fr] items-start gap-16 px-8 py-32 max-[1024px]:grid-cols-[300px_1fr] max-[1024px]:gap-8 max-[1024px]:py-24 max-[768px]:grid-cols-1 max-[768px]:px-4 max-[768px]:py-16 max-[480px]:py-12">
        <div className="relative max-w-[350px] max-[1024px]:max-w-[300px] max-[768px]:max-w-none">
          <h2
            id="faq-title"
            className="font-display sticky top-8 text-[42px] leading-[1.1] text-black max-[1024px]:text-[36px] max-[768px]:static max-[768px]:text-[32px] max-[480px]:text-[28px]"
          >
            Frequently asked questions
          </h2>
        </div>
        <div className="flex w-full flex-col">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div
                key={f.q}
                className={`overflow-hidden rounded-xl border transition-colors duration-300 ${
                  isOpen ? "border-dashed border-brand bg-[rgba(52,116,255,0.03)]" : "border-transparent"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="font-display-medium relative z-[1] flex w-full cursor-pointer items-center justify-start gap-2 rounded-xl p-4 text-left text-navy focus-visible:bg-[#99b9ff] focus-visible:outline-none"
                  >
                    <span
                      className={`flex size-6 shrink-0 items-center justify-center text-brand transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`}
                      aria-hidden="true"
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <rect y="6" width="14" height="2" rx="1" fill="currentColor" />
                        <rect x="6" width="2" height="14" rx="1" fill="currentColor" />
                      </svg>
                    </span>
                    <span className="flex-1 text-[17px] leading-[17px] [font-stretch:120%] max-[768px]:text-[15px]">{f.q}</span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  className={`grid transition-[grid-template-rows] duration-300 ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden">
                    <p className="pr-6 pb-6 pl-4 text-base leading-[1.6] text-[#4b5563] max-[480px]:px-5 max-[480px]:pb-5">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
