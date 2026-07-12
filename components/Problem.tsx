import { problem, links } from "@/lib/content";

export default function Problem() {
  return (
    <section id="problem" className="bg-snow py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-atlas-sage">
            {problem.label}
          </p>
          <h2 className="font-serif text-3xl font-medium text-royal-blue md:text-4xl lg:text-5xl">
            {problem.headline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-deep-ink/80 md:text-lg">
            {problem.description}
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {problem.audience.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-warm-sand bg-warm-sand/50 p-6 transition-shadow hover:shadow-md"
            >
              <h3 className="font-serif text-xl text-royal-blue">{item.label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-deep-ink/70">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={links.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full bg-royal-blue px-7 py-3.5 text-sm font-semibold text-snow transition-transform hover:scale-105"
          >
            {problem.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
