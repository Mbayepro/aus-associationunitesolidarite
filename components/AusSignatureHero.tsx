"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import WhatsAppIcon from "@/components/icons/WhatsAppIcon";
import {
  ArrowRight,
  Heart,
  MapPin,
  Stethoscope,
  Smile,
  Landmark,
  Sprout,
  ShieldCheck,
} from "lucide-react";

const AUS_STORIES = [
  {
    id: "sante",
    tabLabel: "Santé Gratuite",
    badge: "Santé Communautaire • 100% Gratuit",
    title: "L'Unité qui soigne,",
    highlight: "la Solidarité qui élève.",
    description:
      "Consultations médicales multidisciplinaires gratuites et dotation directe en médicaments essentiels au service des familles de la Banlieue.",
    image: "/images/real-medical-1.jpg",
    secondaryImage: "/images/real-medical-2.jpg",
    caption: "Consultations & Pharmacie solidaire gratuite",
    partnerTag: "Odontologie UCAD & Poste de Diamalaye",
    icon: Stethoscope,
    accentRing: "from-sky-300 via-cyan-300 to-emerald-400",
  },
  {
    id: "ecoles",
    tabLabel: "Écoles & Daaras",
    badge: "Prévention Enfants • Santé Bucco-Dentaire",
    title: "Un sourire sain pour",
    highlight: "un avenir serein.",
    description:
      "Sensibilisation à l'hygiène bucco-dentaire, dépistage précoce et remise gratuite de kits de brossage aux enfants des écoles et daaras.",
    image: "/images/real-sourire-1.jpg",
    secondaryImage: "/images/real-communaute-1.jpg",
    caption: "Programme Santé Solidaire dans les écoles & daaras",
    partnerTag: "Soutenu par Fonds Yaakaar • Impact Hub Dakar",
    icon: Smile,
    accentRing: "from-emerald-400 via-teal-300 to-amber-300",
  },
  {
    id: "citoyennete",
    tabLabel: "Jeunesse & Civisme",
    badge: "Dialogue Structuré • Leadership Local",
    title: "La jeunesse engagée",
    highlight: "au cœur de la Banlieue.",
    description:
      "Cadres de concertation citoyenne, panels d'échanges et initiatives portées par les jeunes pour bâtir des quartiers unis et solidaires.",
    image: "/images/real-panel-1.jpg",
    secondaryImage: "/images/real-action-3.jpg",
    caption: "Grand Panel Citoyen & Mobilisation des jeunes",
    partnerTag: "En synergie avec les acteurs citoyens",
    icon: Landmark,
    accentRing: "from-aus-orange-400 via-amber-300 to-rose-400",
  },
  {
    id: "ecologie",
    tabLabel: "Cadre de Vie",
    badge: "Éducation Environnementale • Eco Edu",
    title: "Agir ensemble pour",
    highlight: "un cadre de vie durable.",
    description:
      "Ateliers pédagogiques d'éducation environnementale et actions citoyennes de préservation du cadre de vie avec les élèves et encadreurs.",
    image: "/images/galerie-6.jpg",
    secondaryImage: "/images/real-action-3.jpg",
    caption: "Projet Eco Edu & Sensibilisation écologique",
    partnerTag: "Écoles & Jeunesse de la Banlieue",
    icon: Sprout,
    accentRing: "from-emerald-400 via-green-300 to-sky-300",
  },
];

/** Emblème graphique propre à l'AUS : les 4 points cardinaux de l'Unité (Bleu, Rouge, Orange, Vert) */
export function AusQuadMark({ className = "ml-2.5" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid grid-cols-2 gap-1 align-middle ${className}`}
    >
      <span className="w-2 h-2 rounded-full bg-aus-blue-600" />
      <span className="w-2 h-2 rounded-full bg-aus-red-600" />
      <span className="w-2 h-2 rounded-full bg-aus-orange-500" />
      <span className="w-2 h-2 rounded-full bg-emerald-600" />
    </span>
  );
}

export default function AusSignatureHero() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % AUS_STORIES.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const current = AUS_STORIES[activeIdx];
  const ActiveIcon = current.icon;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative overflow-hidden bg-gradient-to-br from-[#061838] via-[#0E3A7E] to-[#08234E] text-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:py-20"
    >
      {/* Photo de couverture officielle AUS en arrière-plan avec opacité équilibrée sur le fond bleu */}
      <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/aus-couverture.jpg"
          alt="Couverture Association pour l'Unité et la Solidarité"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%] opacity-[0.30]"
        />
        {/* Voile bleu AUS gardant le fond bleu riche tout en laissant distinguer la photo de couverture */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#071D42]/85 via-[#0E3A7E]/72 to-[#08224C]/78" />
      </div>

      {/* Lueurs décoratives subtiles */}
      <div
        aria-hidden="true"
        className="absolute -top-32 -left-32 w-[30rem] h-[30rem] rounded-full bg-aus-blue-500/25 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-emerald-500/15 blur-3xl pointer-events-none"
      />

      {/* Anneau concentrique subtil rappelant le logo circulaire AUS */}
      <div
        aria-hidden="true"
        className="hidden lg:block absolute right-[8%] top-1/2 -translate-y-1/2 w-[540px] h-[540px] rounded-full border border-white/10 pointer-events-none animate-spin-slow"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* COLONNE GAUCHE : Narration éditoriale & Navigation par volets */}
          <div className="lg:col-span-7 space-y-6">
            {/* Fil d'ancrage territorial */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-extrabold uppercase tracking-wider bg-white/10 text-white border border-white/15 backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <MapPin className="w-3.5 h-3.5 text-aus-orange-400" />
                <span>Basée &amp; active dans la Banlieue</span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-aus-blue-500/25 text-sky-200 border border-sky-400/25">
                <ActiveIcon className="w-3.5 h-3.5 text-amber-300" />
                <span>{current.badge}</span>
              </span>
            </div>

            {/* Grand Titre Cinétique AUS */}
            <div key={current.id} className="space-y-4 animate-page-in">
              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-black tracking-tight leading-[1.1]">
                <span className="block text-white">{current.title}</span>
                <span
                  className={`block mt-1 bg-gradient-to-r ${current.accentRing} bg-clip-text text-transparent`}
                >
                  {current.highlight}
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-100/90 max-w-xl leading-relaxed">
                {current.description}
              </p>
            </div>

            {/* Sélecteur interactif des 4 axes de l'AUS */}
            <div className="pt-1">
              <div className="inline-grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-white/[0.08] border border-white/15 backdrop-blur-md w-full sm:w-auto">
                {AUS_STORIES.map((story, idx) => {
                  const Icon = story.icon;
                  const isSelected = idx === activeIdx;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => setActiveIdx(idx)}
                      className={`flex items-center justify-center sm:justify-start gap-2 px-3.5 py-2.5 rounded-xl text-xs font-extrabold transition-all cursor-pointer ${
                        isSelected
                          ? "bg-white text-slate-950 shadow-lg scale-[1.02]"
                          : "text-slate-200 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? "text-aus-blue-700" : "text-slate-300"
                        }`}
                      />
                      <span className="truncate">{story.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Boutons d'action AUS */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link
                href="/actions"
                className="btn-shine group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-extrabold text-white bg-gradient-to-r from-aus-orange-600 to-aus-red-600 hover:from-aus-orange-500 hover:to-aus-red-500 shadow-xl shadow-orange-950/40 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Explorer nos actions</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>

              <Link
                href="/rejoindre"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-2xl text-sm sm:text-base font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <Heart className="w-4 h-4 text-rose-400 fill-current group-hover:scale-110 transition-transform" />
                <span>Rejoindre l&apos;AUS</span>
              </Link>

              <a
                href={`https://wa.me/${content.contact.whatsappNumber}?text=${encodeURIComponent(
                  content.contact.whatsappMessageIntro
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-bold text-emerald-200 hover:text-white bg-emerald-950/60 hover:bg-emerald-800/70 border border-emerald-500/30 transition-all"
              >
                <WhatsAppIcon className="w-4 h-4 text-emerald-400" />
                <span>{content.contact.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* COLONNE DROITE : Les photos d'actions conservées intactes */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[4/4.3] w-full rounded-[32px] overflow-hidden border-2 border-white/20 shadow-2xl bg-slate-900">
                {AUS_STORIES.map((story, idx) => (
                  <div
                    key={story.id}
                    aria-hidden={idx !== activeIdx}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      idx === activeIdx
                        ? "opacity-100 scale-100 z-10"
                        : "opacity-0 scale-105 z-0"
                    }`}
                  >
                    <Image
                      src={story.image}
                      alt={story.caption}
                      fill
                      priority={idx === 0}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#041024]/90 via-[#041024]/20 to-transparent" />
                  </div>
                ))}

                {/* Médaillon Logo AUS en haut à gauche */}
                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2.5 bg-white/95 text-slate-900 pr-3.5 pl-2 py-1.5 rounded-2xl shadow-lg">
                  <div className="relative w-8 h-8 rounded-xl overflow-hidden bg-white shrink-0">
                    <Image
                      src="/logo.png"
                      alt="Logo AUS"
                      fill
                      sizes="32px"
                      className="object-contain"
                    />
                  </div>
                  <div className="leading-tight">
                    <span className="block text-[11px] font-black text-aus-blue-900">
                      AUS • EN ACTION
                    </span>
                    <span className="block text-[10px] font-semibold text-slate-500">
                      Unis pour un impact durable
                    </span>
                  </div>
                </div>

                {/* Légende dynamique en bas de la carte visuelle */}
                <div className="absolute bottom-4 left-4 right-4 z-20 p-4 rounded-2xl bg-slate-950/75 backdrop-blur-md border border-white/15">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-emerald-300 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {current.partnerTag}
                    </span>
                    <span className="font-mono text-white/60">
                      0{activeIdx + 1}/0{AUS_STORIES.length}
                    </span>
                  </div>
                  <p className="text-sm font-extrabold text-white leading-snug">
                    {current.caption}
                  </p>
                </div>
              </div>

              {/* Vignette secondaire flottante en superposition */}
              <div className="hidden sm:flex absolute -bottom-6 -left-8 z-30 items-center gap-3 p-3 rounded-2xl bg-white text-slate-900 shadow-2xl border border-slate-100 max-w-[250px] animate-float-slow">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-100">
                  <Image
                    src={current.secondaryImage}
                    alt="Terrain AUS"
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                    100% Gratuit
                  </span>
                  <p className="text-xs font-black text-slate-900 mt-1 leading-tight">
                    Soins, prévention &amp; médicaments offerts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Onde courbe architecturale de séparation en bas */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 z-10 leading-none pointer-events-none"
      >
        <svg
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-7 sm:h-10"
          preserveAspectRatio="none"
        >
          <path
            d="M0 48H1440V14C1200 46 960 0 720 18C480 36 240 4 0 28V48Z"
            fill="#F8FAFC"
          />
        </svg>
      </div>
    </section>
  );
}
