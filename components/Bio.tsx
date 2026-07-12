import { bio, brand, links } from "@/lib/content";

export default function Bio() {
  return (
    <section id="about" className="bg-warm-sand py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          {/* Placeholder portrait */}
          <div className="order-1 lg:order-2">
            <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-2xl bg-royal-blue lg:max-w-none">
              <div className="absolute inset-0 bg-gradient-to-tr from-royal-blue via-atlas-sage/20 to-golden-amber/20" />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-snow">
                <div className="mb-5 inline-flex h-20 w-20 items-center justify-center rounded-full border border-golden-amber/50 bg-snow/10">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="h-10 w-10 text-golden-amber"
                  >
                    <circle cx="12" cy="8" r="5" />
                    <path d="M3 21c0-5 4-9 9-9s9 4 9 9" />
                  </svg>
                </div>
                <p className="font-serif text-xl">{brand.founderName}</p>
                <p className="mt-1 text-sm font-light uppercase tracking-widest text-golden-amber">
                  {brand.founderTitle}
                </p>
                <p className="mt-4 text-xs text-snow/70">
                  Replace this placeholder with your professional photo in
                  public/images/asmae.jpg
                </p>
              </div>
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
