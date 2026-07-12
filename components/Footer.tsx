import Link from "next/link";
import { footer, brand, links } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-royal-blue py-12 text-snow md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Link
              href="/"
              className="font-serif text-2xl font-semibold tracking-tight text-snow"
            >
              {brand.name}
            </Link>
            <p className="mt-2 text-sm text-snow/70">{footer.tagline}</p>
          </div>

          <div className="flex flex-col gap-3 md:items-end">
            <a
              href={links.mainWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-snow/80 underline-offset-4 transition-colors hover:text-golden-amber hover:underline"
            >
              Main website
            </a>
            <a
              href={links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-snow/80 underline-offset-4 transition-colors hover:text-golden-amber hover:underline"
            >
              WhatsApp
            </a>
            <a
              href={links.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-snow/80 underline-offset-4 transition-colors hover:text-golden-amber hover:underline"
            >
              Book a call
            </a>
          </div>
        </div>

        <hr className="my-8 border-snow/10" />

        <p className="text-xs leading-relaxed text-snow/50">{footer.disclaimer}</p>
        <p className="mt-4 text-xs text-snow/50">{footer.copyright}</p>
      </div>
    </footer>
  );
}
