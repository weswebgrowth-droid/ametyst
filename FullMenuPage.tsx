/**
 * Ametyst Design Note: the full menu is a visual archive. Official menu sheets
 * remain intact, while the surrounding typography adds a premium reading context.
 */
import { FacetRule } from "@/components/FacetRule";
import { MenuSheetGallery } from "@/components/MenuSheetGallery";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ArrowDown, Phone } from "lucide-react";

export default function FullMenuPage() {
  return <div className="min-h-screen bg-[#f5efdf] text-[#211421]"><SiteHeader /><main>
    <section className="relative overflow-hidden bg-[#211421] px-5 pb-20 pt-36 text-[#f5efdf] sm:px-8 lg:px-12 lg:pb-28 lg:pt-44"><div className="absolute -right-16 top-16 h-[390px] w-[390px] rotate-45 border border-[#b99b60]/25" /><div className="mx-auto max-w-[1440px]"><p className="hero-kicker">Od raňajok po poctivý obed</p><FacetRule className="my-7 w-44" /><h1 className="font-display text-[clamp(4.4rem,9vw,9rem)] leading-[.76] tracking-[-.065em]">Jedálny<br /><em className="font-normal text-[#d9c285]">lístok.</em></h1><p className="mt-8 max-w-xl text-[16px] leading-7 text-[#ddd0d0]">Vyberte si z našej stálej ponuky. Jedálny lístok uvádzame v pôvodnej podobe, aby boli jedlá, gramáže, ceny a alergény vždy prehľadné.</p><a href="#menu-sheets" className="btn-brass mt-9">Otvoriť lístok <ArrowDown size={16} /></a></div></section>
    <section className="bg-[#e5ded3] py-16 lg:py-24"><div className="mx-auto grid max-w-[1440px] gap-9 px-5 sm:px-8 lg:grid-cols-[.65fr_1.35fr] lg:gap-20 lg:px-12"><div><p className="section-kicker">Z ponuky</p><h2 className="mt-4 font-display text-[clamp(3.4rem,5vw,5.7rem)] leading-[.8] tracking-[-.06em]">Jedlá, ktoré<br />poznáme <em className="font-normal text-[#6f5270]">po mene.</em></h2></div><div className="grid gap-px self-end bg-[#211421]/15 sm:grid-cols-2">{[["Raňajkové menu", "Studený tanier, ham and eggs, miešané vajcia a chuťovky."],["Polievky", "Cesnaková, slepačí vývar, domáca kapustnica a ponuka dňa."],["Kuracie mäso", "Vyprážané, prírodné aj zapečené jedlá z kuracích pŕs."],["Bravčové mäso", "Rezne, steaky a klasiky podávané s chuťou."]].map(([title, text], index) => <div className="bg-[#f5efdf] p-7" key={title}><p className="text-[10px] font-bold tracking-[.18em] text-[#8e713b]">0{index + 1}</p><h3 className="mt-9 font-display text-[30px] leading-none tracking-[-.04em]">{title}</h3><p className="mt-4 text-[13px] leading-6 text-[#594957]">{text}</p></div>)}</div></div></section>
    <section id="menu-sheets" className="scroll-mt-16 bg-[#f5efdf] py-20 lg:py-28"><div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12"><div className="mx-auto max-w-2xl text-center"><p className="section-kicker">Oficiálny jedálny lístok</p><h2 className="mt-4 font-display text-[clamp(3.4rem,6vw,6.4rem)] leading-[.78] tracking-[-.065em]">Listujte si<br />v pokoji.</h2><p className="mt-7 text-[15px] leading-7 text-[#594957]">Kliknutím na stranu ju zväčšíte. V menu nájdete aj úplné údaje o alergénoch.</p></div><FacetRule className="mx-auto my-12 max-w-md" /><MenuSheetGallery /></div></section>
    <section className="bg-[#6f5270] px-5 py-16 text-center text-[#f5efdf]"><p className="font-display text-[clamp(2.5rem,4vw,4.2rem)] leading-none">Chcete sa poradiť s výberom?</p><a href="tel:+421949307841" className="btn-cream mt-7"><Phone size={16} /> Zavolajte nám</a></section>
  </main><SiteFooter /></div>;
}

