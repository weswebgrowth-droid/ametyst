/**
 * Ametyst Design Note: this page follows an asymmetric brasserie editorial flow.
 * Obsidian plum, warm parchment, brass lines, and restrained facets convey Ametyst
 * without literal gem imagery; all practical actions remain immediate and clear.
 */
import { FacetRule } from "@/components/FacetRule";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { ArrowDownRight, ArrowUpRight, Clock3, Mail, MapPin, Phone, UtensilsCrossed } from "lucide-react";
import { Link } from "wouter";

function DetailLine({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="border-b border-[#211421]/12 py-5 last:border-0"><p className="text-[10px] font-bold uppercase tracking-[.19em] text-[#746270]">{label}</p><div className="mt-2 text-[16px] leading-7 text-[#30222f]">{children}</div></div>;
}

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5efdf] text-[#211421]">
      <SiteHeader />
      <main>
        <section className="hero-section relative isolate min-h-[760px] overflow-hidden bg-[#211421] pt-[74px] text-[#f5efdf] lg:min-h-[860px]">
          {/* TEMP PLACEHOLDER: swap in the real ametyst-hero_dd3e0606.jpg once you have it (see /client/public/images) */}
          <img src="/images/interior-hero_4b9f0ff7.jpg" alt="Elegantne prestretý stôl v reštaurácii" className="absolute inset-0 -z-20 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(20,9,21,.93)_0%,rgba(29,13,30,.79)_38%,rgba(26,12,28,.16)_82%)]" />
          <div className="absolute inset-y-0 right-[9%] -z-10 hidden w-px bg-[#d9c285]/35 lg:block" />
          <div className="absolute right-[5%] top-[18%] hidden h-44 w-44 rotate-45 border border-[#d9c285]/30 lg:block" />
          <div className="mx-auto flex min-h-[686px] max-w-[1440px] flex-col justify-end px-5 pb-14 sm:px-8 lg:min-h-[786px] lg:px-12 lg:pb-20">
            <p className="hero-kicker">Križovatka 3 · Banská Štiavnica</p>
            <FacetRule className="mb-8 mt-6 w-44" />
            <h1 className="max-w-4xl font-display text-[clamp(4.4rem,10vw,9.6rem)] leading-[.77] tracking-[-.065em] text-[#f9f3e8]">
              Dobrý obed<br /><em className="font-normal text-[#d9c285]">má svoj pokoj.</em>
            </h1>
            <p className="mt-8 max-w-lg text-[15px] leading-7 text-[#e6dcd2] sm:text-[17px]">
              Reštaurácia Ametyst podáva poctivé jedlá, pri ktorých sa v centre Banskej Štiavnice na chvíľu zastaví deň.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="tel:+421949307841" className="btn-brass"><Phone size={17} /> Objednať obed <ArrowUpRight size={16} /></a>
              <Link href="/denne-menu" className="btn-ghost">Pozrieť denné menu <ArrowDownRight size={17} /></Link>
            </div>
          </div>
          <div className="absolute bottom-0 right-5 hidden translate-y-1/2 bg-[#f5efdf] px-7 py-5 text-[#211421] shadow-[0_16px_45px_rgba(0,0,0,.2)] sm:right-8 lg:right-12 lg:block">
            <p className="text-[9px] font-bold uppercase tracking-[.2em] text-[#856f42]">Otvorené dnes</p>
            <p className="mt-1 font-display text-[32px] leading-none">9:00 — 14:00</p>
          </div>
        </section>

        <section className="relative bg-[#f5efdf] py-20 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-14 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:items-end lg:gap-24 lg:px-12">
            <div className="relative pl-6 sm:pl-10">
              <span className="absolute left-0 top-0 h-36 w-36 border border-[#b99b60]/50" />
              <p className="section-kicker relative">Naša kuchyňa</p>
              <h2 className="relative mt-5 font-display text-[clamp(3.2rem,5vw,5.6rem)] leading-[.83] tracking-[-.06em]">Jednoducho<br />pripravené.<br /><span className="text-[#6f5270]">Dobre podané.</span></h2>
            </div>
            <div className="pb-1 lg:max-w-xl">
              <p className="text-[18px] leading-8 text-[#4a3b48]">Každý deň od pondelka do soboty pre vás pripravujeme denné menu s polievkou. Nájdete u nás tradičné slovenské jedlá aj obľúbené špeciality v prostredí, kde je dobré na chvíľu sa posadiť.</p>
              <Link href="/jedalny-listok" className="mt-9 inline-flex items-center gap-3 border-b border-[#211421] pb-2 text-[11px] font-bold uppercase tracking-[.17em] transition hover:border-[#b99b60] hover:text-[#8e713b]">Jedálny lístok <ArrowUpRight size={15} /></Link>
            </div>
          </div>
        </section>

        <section className="relative bg-[#e5ded3] py-16 lg:py-24">
          <div className="absolute left-0 top-0 h-20 w-[34%] bg-[#211421] [clip-path:polygon(0_0,100%_0,93%_100%,0_100%)]" />
          <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-16 lg:px-12">
            <div className="relative min-h-[510px] overflow-hidden bg-[#261427] sm:min-h-[600px]">
              <img src="/images/ametyst-plate_1d7f3c9d.webp" alt="Moderné podanie denného obeda" className="h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#160b17]/90 via-[#160b17]/15 to-transparent px-7 pb-8 pt-24 text-[#f5efdf] sm:px-10 sm:pb-10">
                <p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#d9c285]">Denne · pondelok až sobota</p>
                <p className="mt-2 font-display text-[36px] leading-none">Obed pripravený<br />pre váš deň.</p>
              </div>
            </div>
            <div className="self-center lg:pr-12">
              <p className="section-kicker">Denné menu</p>
              <h2 className="mt-4 font-display text-[clamp(3.3rem,5vw,5.9rem)] leading-[.8] tracking-[-.06em]">Každý deň<br />niečo <em className="font-normal text-[#6f5270]">poctivé.</em></h2>
              <div className="mt-9 grid grid-cols-2 border-y border-[#211421]/15 py-5">
                <div className="border-r border-[#211421]/15 pr-5"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#776678]">Denné menu</p><p className="mt-2 font-display text-[43px] tracking-[-.05em]">od 6,50 €</p></div>
                <div className="pl-5"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#776678]">Aktuálne</p><p className="mt-2 font-display text-[43px] tracking-[-.05em]">6,90 €</p></div>
              </div>
              <p className="mt-7 max-w-md text-[15px] leading-7 text-[#4a3b48]">Denné menu si môžete objednať aj s bezplatnou donáškou v rámci Banskej Štiavnice. Objednávky prijímame do 9:00 daného dňa.</p>
              <Link href="/denne-menu" className="btn-plum mt-8">Denné menu a ceny <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </section>

        <section className="bg-[#211421] py-20 text-[#f5efdf] lg:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="flex flex-col justify-between gap-7 sm:flex-row sm:items-end">
              <div><p className="section-kicker text-[#d9c285]">Jedálny lístok</p><h2 className="mt-4 font-display text-[clamp(3.4rem,6vw,6.5rem)] leading-[.8] tracking-[-.06em]">Tak, ako to má<br />na tanieri byť.</h2></div>
              <Link href="/jedalny-listok" className="btn-cream">Celý jedálny lístok <ArrowUpRight size={16} /></Link>
            </div>
            <FacetRule className="my-12 max-w-xl opacity-80" />
            <div className="grid gap-px bg-white/15 md:grid-cols-4">
              {[
                ["01", "Raňajkové menu", "Pokojný štart do dňa."],
                ["02", "Polievky", "Na teplo, podľa ponuky."],
                ["03", "Kuracie mäso", "Obľúbené jedlá na každý deň."],
                ["04", "Bravčové mäso", "Klasiky aj poctivé špeciality."],
              ].map(([number, title, text]) => <div key={number} className="group bg-[#211421] p-7 transition duration-300 hover:bg-[#2e1b2f] lg:p-8"><span className="text-[10px] font-bold tracking-[.2em] text-[#d9c285]">{number}</span><h3 className="mt-12 font-display text-[31px] leading-none tracking-[-.04em]">{title}</h3><p className="mt-4 text-[13px] leading-6 text-[#c9bcc5]">{text}</p><UtensilsCrossed className="mt-8 text-[#b99b60] transition-transform duration-300 group-hover:rotate-12" size={18} strokeWidth={1.2} /></div>)}
            </div>
          </div>
        </section>

        <section id="galeria" className="scroll-mt-20 bg-[#f5efdf] py-20 lg:py-28">
          <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[.76fr_1.24fr] lg:gap-20">
              <div><p className="section-kicker">Galéria</p><h2 className="mt-4 max-w-md font-display text-[clamp(3.4rem,5.5vw,6.3rem)] leading-[.8] tracking-[-.06em]">Vôňa kuchyne.<br /><em className="font-normal text-[#6f5270]">Ticho za stolom.</em></h2><p className="mt-8 max-w-sm text-[15px] leading-7 text-[#4a3b48]">Nájdite si svoj dôvod zastaviť sa. Na obed, pri káve, alebo keď sa stôl má stať miestom stretnutia.</p></div>
              <div className="grid grid-cols-2 gap-3 sm:gap-5"><figure className="gallery-card col-span-2 aspect-[16/8]"><img src="/images/interior-hero_4b9f0ff7.jpg" alt="Interiér reštaurácie Ametyst" /><figcaption>Priestor pre rozhovor</figcaption></figure><figure className="gallery-card aspect-[4/5]"><img src="/images/food-plate_fba213db.jpg" alt="Jedlo z reštaurácie Ametyst" /><figcaption>Jedlá s charakterom</figcaption></figure><figure className="gallery-card aspect-[4/5]"><img src="/images/ametyst-evening_fafba964.webp" alt="Večerné prestretie v štýle Ametyst" /><figcaption>Detail, ktorý vytvára náladu</figcaption></figure></div>
            </div>
          </div>
        </section>

        <section className="bg-[#6f5270] text-[#f9f3e8]">
          <div className="mx-auto grid max-w-[1440px] lg:grid-cols-2">
            <div className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28"><p className="section-kicker text-[#e4cf99]">Usporiadanie akcií</p><h2 className="mt-4 font-display text-[clamp(3.6rem,5vw,5.8rem)] leading-[.8] tracking-[-.06em]">Stôl pre<br />vašu príležitosť.</h2><p className="mt-8 max-w-lg text-[16px] leading-8 text-[#eee5dd]">Rodinná oslava, pracovné stretnutie alebo svadba. Obráťte sa na nás a spolu nájdeme pokojný priestor aj vhodné občerstvenie.</p><a href="mailto:ametyst.restauracia@gmail.com?subject=Usporiadanie%20akcie" className="btn-cream mt-9">Napíšte nám o akcii <ArrowUpRight size={16} /></a></div>
            <div className="min-h-[420px] bg-[#2a172b]"><img src="/images/dining-ambience_8c1e25d6.jpg" alt="Prestretý stôl a atmosféra Ametyst" className="h-full w-full object-cover mix-blend-luminosity opacity-90" /></div>
          </div>
        </section>

        <section id="kontakt" className="scroll-mt-20 bg-[#e5ded3] py-20 lg:py-28">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[.86fr_1.14fr] lg:gap-16 lg:px-12">
            <div><p className="section-kicker">Kontakt</p><h2 className="mt-4 font-display text-[clamp(3.5rem,5.4vw,6.4rem)] leading-[.78] tracking-[-.065em]">Stačí sa<br />zastaviť.</h2><div className="mt-10 max-w-md bg-[#f5efdf] px-7 py-2 shadow-[0_18px_40px_rgba(53,35,48,.09)]"><DetailLine label="Otváracia doba"><span className="flex items-center gap-2"><Clock3 size={17} strokeWidth={1.6} /> Pondelok až sobota · 9:00 – 14:00</span></DetailLine><DetailLine label="Adresa"><a className="contact-link" href="https://www.google.com/maps/dir/?api=1&destination=Kri%C5%BEovatka+3,+969+01+Bansk%C3%A1+%C5%A0tiavnica" target="_blank" rel="noreferrer"><MapPin size={17} strokeWidth={1.6} /> Križovatka 3, 969 01 Banská Štiavnica</a></DetailLine><DetailLine label="Objednávky"><a className="contact-link" href="tel:+421949307841"><Phone size={17} strokeWidth={1.6} /> +421 949 307 841</a></DetailLine><DetailLine label="E-mail"><a className="contact-link break-all" href="mailto:ametyst.restauracia@gmail.com"><Mail size={17} strokeWidth={1.6} /> ametyst.restauracia@gmail.com</a></DetailLine></div></div>
            <div className="relative min-h-[440px] overflow-hidden border-[10px] border-[#f5efdf] bg-[#ddd4c7] shadow-[0_18px_40px_rgba(53,35,48,.14)]"><iframe title="Mapa — Reštaurácia Ametyst, Križovatka 3, Banská Štiavnica" src="https://www.google.com/maps?q=Kri%C5%BEovatka%203%2C%20969%2001%20Bansk%C3%A1%20%C5%A0tiavnica&z=16&output=embed" className="h-[500px] w-full border-0" referrerPolicy="no-referrer-when-downgrade" /><a href="https://www.google.com/maps/dir/?api=1&destination=Kri%C5%BEovatka+3,+969+01+Bansk%C3%A1+%C5%A0tiavnica" target="_blank" rel="noreferrer" className="absolute bottom-5 left-5 bg-[#211421] px-5 py-3 text-[10px] font-bold uppercase tracking-[.16em] text-[#f5efdf] shadow-xl">Navigovať <ArrowUpRight className="ml-2 inline" size={14} /></a></div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
