import { testimonial } from "@/lib/content";

export default function Testimonial() {
  return (
    <section className="bg-royal-blue py-16 text-snow md:py-24">
      <div className="mx-auto max-w-4xl px-5 text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-golden-amber">
          {testimonial.label}
        </p>
        <blockquote className="font-serif text-2xl font-light italic leading-relaxed md:text-3xl lg:text-4xl">
          “{testimonial.quote}”
        </blockquote>
        <p className="mt-8 text-sm font-medium text-snow/90">— {testimonial.author}</p>
        <p className="mt-3 text-xs text-snow/60">{testimonial.note}</p>
      </div>
    </section>
  );
}
