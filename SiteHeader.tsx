/**
 * Ametyst Design Note: the header behaves like a precise editorial masthead:
 * obsidian plum, parchment type, brass detail, and a single angular mineral mark.
 */
import { Link } from "wouter";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/", label: "Domov" },
  { href: "/denne-menu", label: "Denné menu" },
  { href: "/jedalny-listok", label: "Jedálny lístok" },
  { href: "/#galeria", label: "Galéria" },
  { href: "/#kontakt", label: "Kontakt" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateHeader = () => setScrolled(window.scrollY > 16);
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        scrolled || open
          ? "bg-[#211421]/96 shadow-[0_12px_32px_rgba(21,10,22,.24)] backdrop-blur-xl"
          : "bg-gradient-to-b from-[#180d1a]/80 to-transparent"
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Link href="/" className="group flex items-center gap-3" aria-label="Reštaurácia Ametyst — domov">
          <span className="relative grid h-11 w-11 place-items-center border border-[#b99b60]/60 bg-[#2e1b2f]/75 transition-transform duration-200 group-hover:-rotate-6 group-hover:scale-105">
            <img
              src="/images/ametyst-mineral-mark_c7830c25.webp"
              alt=""
              className="h-8 w-8 object-contain"
            />
          </span>
          <span className="leading-none text-[#f5efdf]">
            <span className="block font-display text-[26px] tracking-[-0.05em]">Ametyst</span>
            <span className="mt-1 block font-sans text-[8px] font-semibold uppercase tracking-[0.27em] text-[#cfb98d]">Reštaurácia</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Hlavná navigácia">
          {navLinks.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="nav-link text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5efdf]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href="tel:+421949307841" className="header-call">
            <Phone size={14} strokeWidth={1.8} />
            Objednať obed
          </a>
        </div>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center border border-[#b99b60]/55 text-[#f5efdf] transition hover:bg-[#b99b60] hover:text-[#211421] lg:hidden"
          onClick={() => setOpen(value => !value)}
          aria-expanded={open}
          aria-label={open ? "Zavrieť navigáciu" : "Otvoriť navigáciu"}
        >
          {open ? <X size={20} /> : <Menu size={21} />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#211421] px-5 pb-7 pt-4 lg:hidden">
          <nav className="mx-auto flex max-w-[1440px] flex-col" aria-label="Mobilná navigácia">
            {navLinks.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-white/10 py-4 font-display text-[27px] text-[#f5efdf]"
              >
                {link.label}
                <span className="font-sans text-[10px] tracking-[0.2em] text-[#b99b60]">0{index + 1}</span>
              </Link>
            ))}
            <a href="tel:+421949307841" className="mt-6 inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.16em] text-[#cfb98d]">
              <Phone size={15} /> +421 949 307 841
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

