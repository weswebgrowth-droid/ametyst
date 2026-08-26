/**
 * Ametyst Design Note: authentic menu sheets are treated as curated archival pages,
 * displayed on parchment-like cards with a precise, accessible reading overlay.
 */
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { useEffect, useState } from "react";

const menuSheets = [
  "/images/menu-01_97a1867c.jpg",
  "/images/menu-02_ee6d1bd5.jpg",
  "/images/menu-03_a278b883.jpg",
  "/images/menu-04_c991819c.jpg",
  "/images/menu-05_51a7d125.jpg",
  "/images/menu-06_ed89de4f.jpg",
  "/images/menu-07_ab3021ee.jpg",
];

export function MenuSheetGallery() {
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    if (selected === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
      if (event.key === "ArrowLeft") setSelected(value => value === null ? null : (value + menuSheets.length - 1) % menuSheets.length);
      if (event.key === "ArrowRight") setSelected(value => value === null ? null : (value + 1) % menuSheets.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selected]);

  return (
    <>
      <div className="menu-sheets-grid">
        {menuSheets.map((src, index) => (
          <button key={src} type="button" onClick={() => setSelected(index)} className="menu-sheet" aria-label={`Otvoriť stranu jedálneho lístka ${index + 1}`}>
            <img src={src} alt={`Oficiálny jedálny lístok Ametyst — strana ${index + 1}`} />
            <span className="menu-sheet-overlay"><Expand size={18} /><span>Čítať stranu</span></span>
            <b>0{index + 1}</b>
          </button>
        ))}
      </div>

      {selected !== null && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-[#120815]/95 p-4 backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Zväčšený jedálny lístok">
          <button type="button" onClick={() => setSelected(null)} className="absolute right-5 top-5 grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:bg-white hover:text-[#211421]" aria-label="Zavrieť jedálny lístok"><X size={20} /></button>
          <button type="button" onClick={() => setSelected((selected + menuSheets.length - 1) % menuSheets.length)} className="absolute left-3 grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:bg-white hover:text-[#211421] sm:left-8" aria-label="Predchádzajúca strana"><ChevronLeft size={23} /></button>
          <img src={menuSheets[selected]} alt={`Oficiálny jedálny lístok Ametyst — strana ${selected + 1}`} className="max-h-[83vh] max-w-[78vw] border-[10px] border-[#ede3ce] object-contain shadow-2xl" />
          <button type="button" onClick={() => setSelected((selected + 1) % menuSheets.length)} className="absolute right-3 grid h-11 w-11 place-items-center border border-white/25 text-white transition hover:bg-white hover:text-[#211421] sm:right-8" aria-label="Nasledujúca strana"><ChevronRight size={23} /></button>
          <p className="absolute bottom-5 text-[10px] font-bold uppercase tracking-[.24em] text-[#d5c692]">Strana {selected + 1} / {menuSheets.length}</p>
        </div>
      )}
    </>
  );
}
