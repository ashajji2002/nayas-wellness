import Image from "next/image";
import Link from "next/link";
import { footer, brand, links } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="bg-royal-blue py-12 text-snow md:py-16">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-2">
          <div>
            <Link href="/" className="inline-block w-44 md:w-52">
              <Image
                src="/images/logo-full.png"
                alt={brand.name}
                width={208}
                height={208}
                className="h-auto w-full"
              />
            </Link>
            <p className="mt-3 text-sm text-snow/70">{footer.tagline}</p>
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
