"use client";

import Link from "next/link";
import { CalendarCheck, Menu, Phone, Send, X } from "lucide-react";
import { useState } from "react";
import { brand, callHref, navLinks, whatsappHref } from "@/data/site";
import { ButtonLink } from "@/components/ButtonLink";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#dbe4df] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/" className="max-w-56 text-base font-extrabold leading-tight text-[#102a43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f]">
            {brand.name}
          </Link>
          <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm font-semibold text-[#30475e] transition hover:text-[#0f6b4f] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f]">
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <ButtonLink href={callHref} icon={Phone} variant="outline" className="px-4 py-2">
              Call Now
            </ButtonLink>
            <ButtonLink href={whatsappHref} icon={Send} variant="secondary" className="px-4 py-2">
              WhatsApp
            </ButtonLink>
            <ButtonLink href="/contact" icon={CalendarCheck} variant="primary" className="px-4 py-2">
              Book Free Consultation
            </ButtonLink>
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-[#dbe4df] text-[#102a43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f6b4f] lg:hidden"
            aria-label="Open navigation menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        {open ? (
          <div className="border-t border-[#dbe4df] bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="mb-4 flex items-center justify-between">
              <p className="font-bold text-[#102a43]">Menu</p>
              <button
                type="button"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#dbe4df]"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <nav className="grid gap-2" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-md px-3 py-3 text-sm font-semibold text-[#102a43] hover:bg-[#f6f8f6]"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 grid gap-3">
              <ButtonLink href="/contact" icon={CalendarCheck}>
                Book Free Consultation
              </ButtonLink>
            </div>
          </div>
        ) : null}
      </header>
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-[#dbe4df] bg-white p-2 shadow-2xl lg:hidden">
        <a
          href={callHref}
          className="mx-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#102a43] text-sm font-bold text-white"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call
        </a>
        <a
          href={whatsappHref}
          className="mx-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0f6b4f] text-sm font-bold text-white"
        >
          <Send className="h-4 w-4" aria-hidden="true" />
          WhatsApp
        </a>
      </div>
    </>
  );
}
