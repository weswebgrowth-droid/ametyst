/**
 * Ametyst Design Note: daily-menu information is presented as a generous practical
 * ledger, giving prices and delivery details room to breathe within the plum system.
 */
import { FacetRule } from "@/components/FacetRule";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ArrowUpRight, Bike, Clock3, Phone, Soup, Utensils } from "lucide-react";
import { Link } from "wouter";

const prices = [
  ["Denné menu", "6,90 €", "s polievkou"],
  ["Polovičná porcia", "5,30 €", "s polievkou"],
  ["Menu bez polievky", "4,80 €", "plná porcia"],
  ["Polovičné bez polievky", "4,20 €", "menšia porcia"],
  ["Menu polievka", "2,80 €", "samostatne"],
];

export default function DailyMenuPage() {
  return <div className="min-h-screen bg-[#f5efdf] text-[#211421]"><SiteHeader /><main>
    <section className="relative overflow-hidden bg-[#211421] px-5 pb-20 pt-36 text-[#f5efdf] sm:px-8 lg:px-12 lg:pb-28 lg:pt-44"><div className="absolute right-[13%] top-28 h-64 w-64 rotate-45 border border-[#b99b60]/30" /><div className="mx-auto max-w-[1440px]"><p className="hero-kicker">Pondelok až sobota · 9:00 – 14:00</p><FacetRule className="my-7 w-44" /><h1 className="max-w-4xl font-display text-[clamp(4.5rem,9vw,9rem)] leading-[.76] tracking-[-.065em]">Denné menu.<br /><em className="font-normal text-[#d9c285]">Dnes poctivo.</em></h1><p className="mt-8 max-w-xl text-[16px] leading-7 text-[#ddd0d0]">Každý pracovný rytmus má svoj obed. U nás ho pripravujeme s polievkou a s možnosťou bezplatnej donášky po Banskej Štiavnici.</p><a href="tel:+421949307841" className="btn-brass mt-9"><Phone size={16} /> Objednať na dnes <ArrowUpRight size={16} /></a></div></section>
    <section className="bg-[#e5ded3] py-16 lg:py-24"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><div className="flex flex-col justify-between gap-6 md:flex-row md:items-end"><div><p className="section-kicker">Cenník</p><h2 className="mt-4 font-display text-[clamp(3.3rem,5vw,5.5rem)] leading-[.8] tracking-[-.06em]">Cena bez<br />prekvapení.</h2></div><p className="max-w-sm text-[14px] leading-7 text-[#514451]">Denné menu bolo dlhodobo dostupné už od 6,50 €. Aktuálny cenník je uvedený nižšie.</p></div><div className="mt-12 grid gap-px bg-[#211421]/15 md:grid-cols-5">{prices.map(([name, price, note], i) => <div key={name} className={`bg-[#f5efdf] p-6 ${i === 0 ? "md:bg-[#211421] md:text-[#f5efdf]" : ""}`}><p className="text-[10px] font-bold uppercase tracking-[.16em] opacity-60">{name}</p><p className="mt-10 font-display text-[38px] tracking-[-.05em]">{price}</p><p className="mt-2 text-[12px] opacity-70">{note}</p></div>)}</div></div></section>
    <section className="bg-[#f5efdf] py-20 lg:py-28"><div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[.88fr_1.12fr] lg:gap-20 lg:px-12"><div className="relative min-h-[540px] overflow-hidden bg-[#241425]"><img src="/images/food-plate_fba213db.jpg" alt="Jedlo z reštaurácie Ametyst" className="h-full w-full object-cover" /><div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#211421]/90 to-transparent p-8 pt-24 text-[#f5efdf]"><p className="font-display text-[39px] leading-none">Pripravené<br />na vaše poludnie.</p></div></div><div className="self-center"><p className="section-kicker">Ako to funguje</p><h2 className="mt-4 font-display text-[clamp(3.3rem,5vw,5.7rem)] leading-[.8] tracking-[-.06em]">Dobré menu<br />je aj <em className="font-normal text-[#6f5270]">praktické.</em></h2><div className="mt-10 space-y-7"><div className="flex gap-5 border-b border-[#211421]/15 pb-7"><div className="grid h-11 w-11 shrink-0 place-items-center border border-[#b99b60] text-[#8e713b]"><Bike size={19} /></div><p className="text-[15px] leading-7 text-[#4a3b48]"><b className="font-semibold text-[#211421]">Donáška zdarma v rámci Banskej Štiavnice.</b><br />Objednávky hotových jedál prijímame do 9:00 v daný deň.</p></div><div className="flex gap-5 border-b border-[#211421]/15 pb-7"><div className="grid h-11 w-11 shrink-0 place-items-center border border-[#b99b60] text-[#8e713b]"><Utensils size={19} /></div><p className="text-[15px] leading-7 text-[#4a3b48]"><b className="font-semibold text-[#211421]">V cene menu je aj overená klasika.</b><br />Vyprážaný kurací alebo bravčový rezeň s varenými zemiakmi či ryžou.</p></div><div className="flex gap-5"><div className="grid h-11 w-11 shrink-0 place-items-center border border-[#b99b60] text-[#8e713b]"><Soup size={19} /></div><p className="text-[15px] leading-7 text-[#4a3b48]"><b className="font-semibold text-[#211421]">Polievka podľa chuti.</b><br />Polievku je možné vymeniť za slepačí vývar.</p></div></div></div></div></section>
    <section className="bg-[#6f5270] px-5 py-14 text-center text-[#f5efdf] sm:px-8"><p className="font-display text-[clamp(2.5rem,4vw,4.2rem)] leading-none">Na obed netreba dlho čakať.</p><a href="tel:+421949307841" className="btn-cream mt-7">+421 949 307 841 <Phone size={16} /></a><p className="mt-5 flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[.16em] text-[#e8dba5]"><Clock3 size={14} /> Objednávky do 9:00</p></section>
  </main><SiteFooter /></div>;
}

