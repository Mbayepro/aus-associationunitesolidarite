import React from "react";

const AUS_TICKER_ITEMS = [
  { label: "Unité & Cohésion Sociale", dot: "bg-aus-blue-600" },
  { label: "Consultations Médicales 100% Gratuites", dot: "bg-emerald-600" },
  { label: "Pharmacie Solidaire & Don de Médicaments", dot: "bg-aus-red-600" },
  { label: "Prévention Bucco-Dentaire Écoles & Daaras", dot: "bg-aus-orange-500" },
  { label: "Panels Citoyens & Leadership des Jeunes", dot: "bg-aus-blue-600" },
  { label: "Éducation Environnementale Eco Edu", dot: "bg-emerald-600" },
  { label: "Basée & Active dans la Banlieue", dot: "bg-aus-orange-500" },
];

/** Ruban éditorial propre à l'identité AUS (liseré quadricolore + pastilles d'Unité). */
export default function ImpactMarquee() {
  const loop = [...AUS_TICKER_ITEMS, ...AUS_TICKER_ITEMS];

  return (
    <section
      aria-hidden="true"
      className="relative bg-slate-50 border-b border-slate-200/80 py-3.5 overflow-hidden select-none"
    >
      <div className="mask-fade-x">
        <div className="flex w-max items-center gap-3 animate-marquee hover:[animation-play-state:paused]">
          {loop.map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-slate-200/90 shadow-sm text-xs sm:text-sm font-bold text-slate-800 whitespace-nowrap"
            >
              <span className={`w-2.5 h-2.5 rounded-full ${item.dot} shrink-0`} />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
