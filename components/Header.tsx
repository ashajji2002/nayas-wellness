"use client";

import { useState } from "react";
import Link from "next/link";
import { brand, links } from "@/lib/content";

export default function Header() {
  const [open, setOpen] = useState(false);

  const navLinks = [
    { label: "Approach", href: "#approach" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-warm-sand bg-snow/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link
          href="/"
          className="font-serif text-xl font-semibold tracking-tight text-royal-blue"
        >
          {brand.name}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-deep-ink/80 transition-colors hover:text-royal-blue"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={links.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-golden-amber px-5 py-2.5 text-sm font-semibold text-royal-blue transition-transform hover:scale-105"
          >
            Book a call
          </a>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span
            className={`block h-0.5 w-6 bg-royal-blue transition-transform ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-royal-blue transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-royal-blue transition-transform ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile nav */}
      {open && (
        <div className="border-t border-warm-sand bg-snow md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-4">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-2 text-base font-medium text-deep-ink/80 hover:text-royal-blue"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={links.calendly}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-golden-amber px-5 py-3 text-center text-sm font-semibold text-royal-blue"
            >
              Book a call
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
