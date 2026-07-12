import { method } from "@/lib/content";

export default function Method() {
  return (
    <section id="approach" className="bg-warm-sand py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-atlas-sage">
            {method.label}
          </p>
          <h2 className="font-serif text-3xl font-medium text-royal-blue md:text-4xl lg:text-5xl">
            {method.headline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-deep-ink/80 md:text-lg">
            {method.description}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {method.steps.map((step) => (
            <div
              key={step.number}
              className="relative rounded-2xl bg-snow p-7 shadow-sm"
            >
              <span className="font-serif text-5xl font-medium text-golden-amber/40">
                {step.number}
              </span>
              <h3 className="mt-3 font-serif text-xl text-royal-blue">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-deep-ink/70">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
