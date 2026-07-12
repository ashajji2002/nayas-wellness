"use client";

import { hero, links } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-warm-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24 lg:py-32">
        <div className="order-2 md:order-1">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-atlas-sage">
            Premium Wellness & Longevity
          </p>
          <h1 className="font-serif text-4xl font-medium leading-[1.15] text-royal-blue md:text-5xl lg:text-6xl">
            {hero.headline}
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-deep-ink/80 md:text-lg">
            {hero.subheadline}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={links.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full bg-golden-amber px-7 py-3.5 text-sm font-semibold text-royal-blue transition-transform hover:scale-105"
            >
              {hero.ctaPrimary}
            </a>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-royal-blue px-7 py-3.5 text-sm font-semibold text-royal-blue transition-colors hover:bg-royal-blue hover:text-snow"
            >
              {hero.ctaSecondary}
            </a>
          </div>
          <p className="mt-5 text-sm text-deep-ink/60">{hero.reassurance}</p>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-royal-blue md:aspect-square">
            <div className="absolute inset-0 bg-gradient-to-br from-royal-blue via-atlas-sage/30 to-golden-amber/30" />
            <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
              <div>
                <div className="mx-auto mb-6 h-24 w-24 rounded-full border-2 border-golden-amber/50 bg-snow/10 p-5">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="h-full w-full text-golden-amber"
                  >
                    <path d="M12 2C7 7 4 10 4 14a8 8 0 1 0 16 0c0-4-3-7-8-12z" />
                    <path d="M12 6v12" />
                    <path d="M9 10s1.5 2 3 2 3-2 3-2" />
                  </svg>
                </div>
                <p className="font-serif text-2xl text-snow md:text-3xl">
                  Atlas Mountains
                </p>
                <p className="mt-2 text-sm font-light uppercase tracking-widest text-golden-amber">
                  Morocco · Florida · Global
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
