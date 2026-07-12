import { contact } from "@/lib/content";

export default function Contact() {
  return (
    <section id="contact" className="bg-warm-sand py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-atlas-sage">
            {contact.label}
          </p>
          <h2 className="font-serif text-3xl font-medium text-royal-blue md:text-4xl lg:text-5xl">
            {contact.headline}
          </h2>
          <p className="mt-5 text-base leading-relaxed text-deep-ink/80 md:text-lg">
            {contact.description}
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {contact.methods.map((method) => (
            <div
              key={method.title}
              className="rounded-2xl border border-warm-sand bg-snow p-7 text-center shadow-sm transition-shadow hover:shadow-md"
            >
              <h3 className="font-serif text-xl text-royal-blue">{method.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-deep-ink/70">
                {method.description}
              </p>
              <a
                href={method.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-6 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:scale-105 ${
                  method.title === "Discovery call"
                    ? "bg-golden-amber text-royal-blue"
                    : "bg-royal-blue text-snow"
                }`}
              >
                {method.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
