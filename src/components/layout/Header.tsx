"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
  ["Home", "/"], ["About", "/about"], ["Services", "/services"],
  ["How It Works", "/how-it-works"], ["Gallery", "/gallery"], ["Contact", "/contact"],
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3">
        <Link href="/" aria-label="Fixigoz home">
          <Image src="/assets/fixigoz-logo.webp" alt="Fixigoz — Get It Done" width={180} height={90} priority className="h-14 w-auto object-contain" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {navigation.map(([name, href]) => <Link key={href} href={href} className="text-sm font-semibold text-slate-700 transition hover:text-blue-700">{name}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/contact" className="hidden rounded-full bg-[#123a91] px-5 py-3 text-sm font-bold text-white transition hover:bg-blue-800 sm:inline-flex">Get a quote ↗</Link>
          <button type="button" className="rounded-lg border border-slate-200 p-2 text-slate-800 lg:hidden" onClick={() => setOpen(v => !v)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav">{open ? <X size={22}/> : <Menu size={22}/>}</button>
        </div>
      </div>
      {open && <nav id="mobile-nav" aria-label="Mobile navigation" className="grid gap-1 border-t border-slate-100 bg-white px-5 py-3 lg:hidden">
        {navigation.map(([name, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">{name}</Link>)}
      </nav>}
    </header>
  );
}
