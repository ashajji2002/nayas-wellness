"use client";

import { useState } from "react";
import { faq } from "@/lib/content";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-snow py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-5">
        <div className="mb-12 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-atlas-sage">
            {faq.label}
          </p>
          <h2 className="font-serif text-3xl font-medium text-royal-blue md:text-4xl lg:text-5xl">
            {faq.headline}
          </h2>
        </div>

        <div className="space-y-4">
          {faq.questions.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="rounded-xl border border-warm-sand bg-warm-sand/30"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-serif text-lg text-royal-blue">{item.q}</span>
                  <span
                    className={`shrink-0 text-2xl text-golden-amber transition-transform ${
                      isOpen ? "rotate-45" : ""
                    }`}
                  >
                    +
                  </span>
                </button>
                <div
                  className={`overflow-hidden transition-all ${
                    isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="px-6 pb-5 text-sm leading-relaxed text-deep-ink/80">
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
