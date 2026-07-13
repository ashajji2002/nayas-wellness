"use client";

import Image from "next/image";
import { hero, links } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-warm-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24 lg:py-32">
        <div className="order-2 md:order-1">
          <div className="mb-6 w-48 md:w-56">
            <Image
              src="/images/logo-full.png"
              alt="Naya's Wellness — Longevity · Healing · Freedom"
              width={224}
              height={224}
              className="h-auto w-full"
              priority
            />
          </div>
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
            <Image
              src="/images/hero.png"
              alt="Luxury Moroccan wellness retreat at sunset by the Atlantic coast"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-royal-blue/40 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
