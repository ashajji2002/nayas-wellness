import Image from "next/image";
import { bio, brand, links } from "@/lib/content";

export default function Bio() {
  return (
    <section id="about" className="bg-warm-sand py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Founder portrait */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl bg-royal-blue lg:max-w-none">
              <Image
                src="/images/asmae.png"
                alt={`${brand.founderName} — ${brand.founderTitle}`}
                fill
                className="object-cover object-top"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            </div>
          </div>

          <div className="order-2 lg:order-1">
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-atlas-sage">
              {bio.label}
            </p>
            <h2 className="font-serif text-3xl font-medium text-royal-blue md:text-4xl lg:text-5xl">
              {bio.headline}
            </h2>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-deep-ink/80">
              {bio.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {bio.credentials.map((credential) => (
                <li
                  key={credential}
                  className="flex items-start gap-3 text-sm text-deep-ink/80"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-golden-amber" />
                  {credential}
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href={links.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-royal-blue px-7 py-3.5 text-sm font-semibold text-snow transition-transform hover:scale-105"
              >
                {bio.cta}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
