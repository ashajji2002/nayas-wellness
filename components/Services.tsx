import { services, links } from "@/lib/content";

export default function Services() {
  return (
    <section id="services" className="bg-snow py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-atlas-sage">
            {services.label}
          </p>
          <h2 className="font-serif text-3xl font-medium text-royal-blue md:text-4xl lg:text-5xl">
            {services.headline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-deep-ink/80 md:text-lg">
            {services.description}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.items.map((item) => (
            <article
              key={item.title}
              className={`flex flex-col rounded-2xl border p-7 transition-shadow hover:shadow-lg ${
                item.featured
                  ? "border-royal-blue bg-royal-blue text-snow"
                  : "border-warm-sand bg-warm-sand/40"
              }`}
            >
              <div className="mb-4">
                <p
                  className={`text-xs font-semibold uppercase tracking-widest ${
                    item.featured ? "text-golden-amber" : "text-atlas-sage"
                  }`}
                >
                  Investment
                </p>
                <p
                  className={`mt-1 font-serif text-2xl font-medium ${
                    item.featured ? "text-snow" : "text-royal-blue"
                  }`}
                >
                  {item.price}
                </p>
              </div>

              <h3
                className={`font-serif text-xl ${
                  item.featured ? "text-snow" : "text-royal-blue"
                }`}
              >
                {item.title}
              </h3>
              <p
                className={`mt-3 flex-1 text-sm leading-relaxed ${
                  item.featured ? "text-snow/80" : "text-deep-ink/70"
                }`}
              >
                {item.description}
              </p>

              <a
                href={links.whatsappCta}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-105 ${
                  item.featured
                    ? "bg-golden-amber text-royal-blue"
                    : "bg-royal-blue text-snow"
                }`}
              >
                {item.cta}
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
