/**
 * Ametyst Design Note: the footer finishes the editorial sequence as a calm plum
 * contact ledger, balancing practical information with a small mineral signature.
 */
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "wouter";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#180d1a] text-[#f5efdf]">
      <div className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rotate-12 border border-[#b99b60]/15" />
      <div className="relative mx-auto grid max-w-[1440px] gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.1fr_.75fr_1fr] lg:px-12 lg:py-20">
        <div>
          <div className="flex items-center gap-3">
            <img src="/images/ametyst-mineral-mark_c7830c25.webp" alt="" className="h-12 w-12 object-contain" />
            <div>
              <p className="font-display text-[32px] leading-none tracking-[-.05em]">Ametyst</p>
              <p className="mt-1 text-[9px] font-bold uppercase tracking-[.24em] text-[#cfb98d]">Banská Štiavnica</p>
            </div>
          </div>
          <p className="mt-8 max-w-sm text-[14px] leading-7 text-[#d7cbca]">
            Poctivé každodenné jedlá, pripravené s pokojom a podávané v centre Banskej Štiavnice.
          </p>
          <div className="mt-8 flex gap-3">
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Instagram Ametyst">
              <Instagram size={17} />
            </a>
            <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" className="social-icon" aria-label="Facebook Ametyst">
              <Facebook size={17} />
            </a>
          </div>
        </div>

        <div>
          <p className="footer-label">Navigácia</p>
          <div className="mt-5 flex flex-col gap-3">
            <Link href="/" className="footer-link">Domov</Link>
            <Link href="/denne-menu" className="footer-link">Denné menu</Link>
            <Link href="/jedalny-listok" className="footer-link">Jedálny lístok</Link>
            <a href="/#galeria" className="footer-link">Galéria</a>
          </div>
        </div>

        <div>
          <p className="footer-label">Na návštevu</p>
          <div className="mt-5 space-y-4 text-[14px] leading-6 text-[#d7cbca]">
            <a className="footer-contact" href="https://www.google.com/maps/dir/?api=1&destination=Kri%C5%BEovatka+3,+969+01+Bansk%C3%A1+%C5%A0tiavnica" target="_blank" rel="noreferrer">
              <MapPin size={16} /> Križovatka 3, 969 01 Banská Štiavnica
            </a>
            <a className="footer-contact" href="tel:+421949307841"><Phone size={16} /> +421 949 307 841</a>
            <a className="footer-contact" href="mailto:ametyst.restauracia@gmail.com"><Mail size={16} /> ametyst.restauracia@gmail.com</a>
          </div>
        </div>
      </div>
      <div className="relative border-t border-white/10 px-5 py-5 text-center text-[10px] font-semibold uppercase tracking-[.17em] text-[#a899a5]">
        © {new Date().getFullYear()} Reštaurácia Ametyst · Vytvorené s úctou k dobrému obedu
      </div>
    </footer>
  );
}

