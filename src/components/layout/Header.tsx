"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Flower2,
  Gift,
  Megaphone,
  Menu,
  MessageCircle,
  PartyPopper,
  Phone,
  Printer,
  Sprout,
  X,
  type LucideIcon,
} from "lucide-react";

const PHONE_DISPLAY = "+91 99212 16238";
const PHONE_TEL = "tel:+919921216238";
const WHATSAPP = "https://wa.me/919921216238";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

type Service = { name: string; href: string; desc: string; Icon: LucideIcon; tone: string };

const services: Service[] = [
  { name: "Printing & Stationery", href: "/services/printing", desc: "Print that makes an impression", Icon: Printer, tone: "bg-blue-50 text-blue-700" },
  { name: "Corporate & Personal Gifting", href: "/services/gifting", desc: "Thoughtful gifts, well presented", Icon: Gift, tone: "bg-rose-50 text-rose-600" },
  { name: "Flower Jewellery", href: "/services/flower-jewellery", desc: "Beautiful details for occasions", Icon: Flower2, tone: "bg-amber-50 text-amber-600" },
  { name: "Event Decoration", href: "/services/event-decoration", desc: "Spaces made memorable", Icon: PartyPopper, tone: "bg-violet-50 text-violet-600" },
  { name: "Digital Marketing", href: "/services/digital-marketing", desc: "Build a stronger digital presence", Icon: Megaphone, tone: "bg-sky-50 text-sky-600" },
  { name: "Landscaping", href: "/services/landscaping", desc: "Bring outdoor spaces to life", Icon: Sprout, tone: "bg-emerald-50 text-emerald-600" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1748a5] focus-visible:ring-offset-2";

export default function Header() {
  const pathname = usePathname();

  // Menus are tied to the pathname they were opened on, so navigating closes them automatically.
  const [mobileFor, setMobileFor] = useState<string | null>(null);
  const [servicesFor, setServicesFor] = useState<string | null>(null);
  const [mobileServices, setMobileServices] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = mobileFor === pathname;
  const servicesOpen = servicesFor === pathname;

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesFor(null);
        setMobileFor(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeAll = () => {
    setServicesFor(null);
    setMobileFor(null);
  };

  return (
    <>
      {/* Announcement strip */}
      <div className="bg-[#101d39] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-2 text-xs lg:px-8">
          <p className="flex items-center gap-2 text-blue-100">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden />
            <span className="sm:hidden">Business, celebrations & everyday spaces.</span>
            <span className="hidden sm:inline">A dependable partner for business, celebrations & everyday spaces.</span>
          </p>
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 font-semibold text-amber-300 transition hover:text-white sm:inline-flex"
          >
            <MessageCircle size={13} aria-hidden /> Chat on WhatsApp
          </a>
        </div>
      </div>

      <header
        className={`sticky top-0 z-50 bg-white/90 backdrop-blur-xl transition-shadow duration-300 ${
          scrolled ? "shadow-[0_6px_24px_-12px_rgba(16,29,57,0.25)]" : "border-b border-slate-200/70"
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-6 px-5 lg:h-20 lg:px-8">
          {/* Logo */}
          <Link href="/" aria-label="Fixigoz home" onClick={closeAll} className={`shrink-0 rounded-md ${focusRing}`}>
            <Image
              src="/assets/fixigoz-logo.webp"
              alt="Fixigoz India Pvt. Ltd."
              width={210}
              height={105}
              priority
              className="h-12 w-auto object-contain lg:h-14"
            />
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Main navigation" className="hidden h-full items-center gap-1 lg:flex">
            {links.map(({ label, href }) => {
              const active = isActive(href);
              const base = `relative flex h-10 items-center gap-1 rounded-full px-4 text-[15px] font-semibold transition-colors ${focusRing} ${
                active ? "text-[#1748a5]" : "text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              }`;
              const underline = active && (
                <span className="absolute inset-x-4 -bottom-[17px] h-[3px] rounded-full bg-amber-400" aria-hidden />
              );

              if (label !== "Services") {
                return (
                  <Link key={href} href={href} aria-current={active ? "page" : undefined} className={base}>
                    {label}
                    {underline}
                  </Link>
                );
              }

              return (
                <div
                  key={href}
                  className="relative flex h-full items-center"
                  onMouseEnter={() => setServicesFor(pathname)}
                  onMouseLeave={() => setServicesFor(null)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) setServicesFor(null);
                  }}
                >
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    aria-haspopup="true"
                    aria-expanded={servicesOpen}
                    onFocus={() => setServicesFor(pathname)}
                    className={base}
                  >
                    Services
                    <ChevronDown
                      size={15}
                      aria-hidden
                      className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                    {underline}
                  </Link>

                  <div
                    className={`absolute left-1/2 top-full w-[580px] -translate-x-1/2 pt-2 transition duration-200 ${
                      servicesOpen
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-2 opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_24px_60px_-20px_rgba(16,29,57,0.35)]">
                      <ul className="grid grid-cols-2 gap-1 p-2">
                        {services.map(({ name, href: to, desc, Icon, tone }) => (
                          <li key={to}>
                            <Link
                              href={to}
                              onClick={closeAll}
                              className={`group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-slate-50 ${focusRing}`}
                            >
                              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${tone}`}>
                                <Icon size={19} aria-hidden />
                              </span>
                              <span className="min-w-0">
                                <span className="block text-sm font-bold text-slate-900 group-hover/item:text-[#1748a5]">
                                  {name}
                                </span>
                                <span className="mt-0.5 block text-xs leading-5 text-slate-500">{desc}</span>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-5 py-3">
                        <p className="text-sm text-slate-600">Not sure which service you need?</p>
                        <Link
                          href="/services"
                          onClick={closeAll}
                          className={`inline-flex items-center gap-1 rounded-md text-sm font-bold text-[#1748a5] hover:underline ${focusRing}`}
                        >
                          View all services <ArrowUpRight size={15} aria-hidden />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a
              href={PHONE_TEL}
              aria-label={`Call Fixigoz at ${PHONE_DISPLAY}`}
              className={`hidden items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 transition-colors hover:bg-emerald-50 xl:flex ${focusRing}`}
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                <Phone size={17} aria-hidden />
              </span>
              <span className="leading-tight">
                <span className="block text-xs text-slate-500">Talk to our team</span>
                <span className="block text-sm font-bold text-slate-900">{PHONE_DISPLAY}</span>
              </span>
            </a>

            <Link
              href="/contact"
              className={`hidden items-center gap-2 rounded-full bg-[#123a91] px-6 py-3 text-sm font-bold text-white shadow-[0_8px_20px_-8px_rgba(18,58,145,0.7)] transition hover:bg-[#0e2f78] active:scale-[0.98] sm:inline-flex ${focusRing}`}
            >
              Get a quote <ArrowUpRight size={16} aria-hidden />
            </Link>

            <button
              type="button"
              onClick={() => setMobileFor(mobileOpen ? null : pathname)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              className={`grid h-11 w-11 place-items-center rounded-full border border-slate-200 bg-white text-slate-800 transition hover:bg-slate-50 lg:hidden ${focusRing}`}
            >
              {mobileOpen ? <X size={20} aria-hidden /> : <Menu size={20} aria-hidden />}
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        {mobileOpen && (
          <nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-72px)] overflow-y-auto border-t border-slate-100 bg-white shadow-2xl lg:hidden"
          >
            <ul className="px-4 py-3">
              {links.map(({ label, href }) => {
                const active = isActive(href);
                const row = `flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-semibold transition-colors ${focusRing} ${
                  active ? "bg-blue-50 text-[#1748a5]" : "text-slate-800 hover:bg-slate-50"
                }`;

                if (label !== "Services") {
                  return (
                    <li key={href}>
                      <Link href={href} onClick={closeAll} aria-current={active ? "page" : undefined} className={row}>
                        {label}
                      </Link>
                    </li>
                  );
                }

                return (
                  <li key={href}>
                    <button
                      type="button"
                      onClick={() => setMobileServices((v) => !v)}
                      aria-expanded={mobileServices}
                      className={row}
                    >
                      Services
                      <ChevronDown
                        size={18}
                        aria-hidden
                        className={`transition-transform duration-200 ${mobileServices ? "rotate-180" : ""}`}
                      />
                    </button>
                    {mobileServices && (
                      <ul className="mb-2 ml-4 mt-1 space-y-0.5 border-l-2 border-slate-100 pl-2">
                        {services.map(({ name, href: to, Icon, tone }) => (
                          <li key={to}>
                            <Link
                              href={to}
                              onClick={closeAll}
                              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 ${focusRing}`}
                            >
                              <span className={`grid h-8 w-8 place-items-center rounded-md ${tone}`}>
                                <Icon size={16} aria-hidden />
                              </span>
                              {name}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="grid gap-2 border-t border-slate-100 bg-slate-50 p-4">
              <Link
                href="/contact"
                onClick={closeAll}
                className={`flex items-center justify-center gap-2 rounded-xl bg-[#123a91] py-3.5 text-base font-bold text-white ${focusRing}`}
              >
                Get a quote <ArrowUpRight size={17} aria-hidden />
              </Link>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={PHONE_TEL}
                  className={`flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-white py-3 text-sm font-bold text-emerald-800 ${focusRing}`}
                >
                  <Phone size={16} aria-hidden /> Call us
                </a>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-3 text-sm font-bold text-slate-800 ${focusRing}`}
                >
                  <MessageCircle size={16} aria-hidden /> WhatsApp
                </a>
              </div>
            </div>
          </nav>
        )}
      </header>
    </>
  );
}