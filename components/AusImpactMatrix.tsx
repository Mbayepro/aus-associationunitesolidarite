"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import Reveal from "@/components/motion/Reveal";
import { AusQuadMark } from "@/components/AusSignatureHero";
import {
  ArrowRight,
  Heart,
  Stethoscope,
  MapPin,
  Award,
  Smile,
  Landmark,
  Sprout,
} from "lucide-react";

const EXPANDING_DOMAINS = [
  {
    id: "dom-1",
    num: "01",
    shortTitle: "Santé & Pharmacie",
    fullTitle: "Journées Médicales & Dotation Gratuite en Médicaments",
    description:
      "Consultations spécialisées sans frais (chirurgie dentaire, médecine générale, pédiatrie, gynécologie, gériatrie) et remise directe des ordonnances.",
    image: "/images/real-medical-1.jpg",
    badge: "5 Spécialités mobilisées",
    color: "from-aus-blue-900/95 via-aus-blue-900/60 to-transparent",
    accentBg: "bg-aus-blue-600",
    icon: Stethoscope,
    href: "/actions#journee-medicale-gratuite-2026",
  },
  {
    id: "dom-2",
    num: "02",
    shortTitle: "Écoles & Daaras",
    fullTitle: "Santé Solidaire : Un Sourire Sain, Un Avenir Serein",
    description:
      "Ateliers pratiques d'hygiène bucco-dentaire, examens préventifs et remise gratuite de kits complets aux élèves et talibés.",
    image: "/images/real-sourire-1.jpg",
    badge: "Prévention infantile",
    color: "from-emerald-950/95 via-emerald-900/60 to-transparent",
    accentBg: "bg-emerald-600",
    icon: Smile,
    href: "/actions#sante-solidaire-sourire-sain",
  },
  {
    id: "dom-3",
    num: "03",
    shortTitle: "Panels Citoyens",
    fullTitle: "Dialogue Structuré & Participation de la Jeunesse",
    description:
      "Rencontres citoyennes réunissant jeunes, associations et acteurs locaux pour co-construire des solutions durables dans la Banlieue.",
    image: "/images/real-panel-1.jpg",
    badge: "Leadership & Civisme",
    color: "from-amber-950/95 via-orange-950/60 to-transparent",
    accentBg: "bg-aus-orange-600",
    icon: Landmark,
    href: "/actions#grand-panel-citoyen-yeumbeul",
  },
  {
    id: "dom-4",
    num: "04",
    shortTitle: "Écologie & Eco Edu",
    fullTitle: "Éducation Environnementale & Cadre de Vie Sain",
    description:
      "Sensibilisation écologique en milieu scolaire et actions collectives pour protéger durablement notre environnement quotidien.",
    image: "/images/real-action-3.jpg",
    badge: "Développement durable",
    color: "from-slate-950/95 via-slate-900/60 to-transparent",
    accentBg: "bg-aus-red-600",
    icon: Sprout,
    href: "/actions#eco-edu-yeumbeul-nord",
  },
];

const METRIC_ICONS = [Heart, Stethoscope, MapPin, Award];
const METRIC_STYLES = [
  "border-t-aus-red-600 bg-red-50/40 text-aus-red-700",
  "border-t-emerald-600 bg-emerald-50/40 text-emerald-700",
  "border-t-aus-blue-700 bg-blue-50/40 text-aus-blue-800",
  "border-t-aus-orange-500 bg-orange-50/40 text-aus-orange-700",
];

export default function AusImpactMatrix() {
  const [expandedIdx, setExpandedIdx] = useState<number>(0);

  return (
    <section id="chiffres" className="py-16 sm:py-24 bg-white border-b border-slate-100 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 1. MANIFESTE AUS + BARRE DES 4 REPÈRES VÉRIFIABLES */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal variant="left" className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-aus-blue-50 border border-aus-blue-100 text-xs font-extrabold uppercase tracking-widest text-aus-blue-800">
              <span>Notre Raison d&apos;Être</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Une force citoyenne unie pour transformer le quotidien dans{" "}
              <span className="text-aus-blue-700">la Banlieue</span>
              <AusQuadMark />
            </h2>

            <div className="pl-4 border-l-4 border-aus-orange-500 space-y-2">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {content.about.mission}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/qui-sommes-nous"
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold text-white bg-aus-blue-700 hover:bg-aus-blue-800 shadow-sm transition-all hover:-translate-y-0.5"
              >
                <span>Découvrir notre histoire &amp; nos valeurs</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          {/* Grille 2x2 de repères 100% factuels avec liseré supérieur coloré */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {content.stats.map((stat, idx) => {
              const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
              const style = METRIC_STYLES[idx % METRIC_STYLES.length];
              return (
                <Reveal key={stat.label} delay={idx * 90} variant="up">
                  <div
                    className={`h-full rounded-2xl p-5 bg-white border border-slate-200 border-t-4 ${style.split(" ")[0]} shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                        {stat.value}
                      </span>
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${style
                          .split(" ")
                          .slice(1)
                          .join(" ")}`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                    </div>
                    <h3 className="text-sm font-extrabold text-slate-900">
                      {stat.label}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {stat.subtext}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* 2. ACCORDÉON VISUEL INTERACTIF : LES 4 CHAMPS D'INTERVENTION DE L'AUS */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700">
                Architecture d&apos;Impact AUS
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mt-1">
                Nos 4 volets d&apos;action sur le terrain
                <AusQuadMark />
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500">
              Survolez ou cliquez sur un volet pour explorer notre action
            </p>
          </div>

          {/* Accordéon panoramique extensible sur grand écran, empilé sur mobile */}
          <div className="flex flex-col lg:flex-row gap-4 lg:h-[420px]">
            {EXPANDING_DOMAINS.map((dom, idx) => {
              const isOpen = expandedIdx === idx;
              const Icon = dom.icon;
              return (
                <div
                  key={dom.id}
                  onMouseEnter={() => setExpandedIdx(idx)}
                  onClick={() => setExpandedIdx(idx)}
                  className={`group relative rounded-3xl overflow-hidden cursor-pointer border border-slate-200 shadow-md transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen
                      ? "lg:flex-[2.6] min-h-[300px] sm:min-h-[340px]"
                      : "lg:flex-[1] min-h-[130px] sm:min-h-[150px]"
                  }`}
                >
                  <Image
                    src={dom.image}
                    alt={dom.fullTitle}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className={`object-cover transition-transform duration-700 ${
                      isOpen ? "scale-105" : "scale-100 brightness-75"
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${dom.color}`}
                  />
                  <div className="absolute inset-0 bg-slate-950/35" />

                  <div className="relative z-10 h-full p-5 sm:p-7 flex flex-col justify-between text-white">
                    {/* Haut du panneau */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`w-10 h-10 rounded-2xl ${dom.accentBg} text-white flex items-center justify-center shadow-lg shrink-0`}
                      >
                        <Icon className="w-5 h-5" />
                      </span>
                      <span className="font-mono text-sm font-black text-white/75 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                        {dom.num}
                      </span>
                    </div>

                    {/* Bas du panneau */}
                    <div className="mt-6">
                      {isOpen ? (
                        <div className="space-y-2.5 animate-fade-in">
                          <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-md bg-white/20 backdrop-blur-sm text-amber-200">
                            {dom.badge}
                          </span>
                          <h4 className="text-xl sm:text-2xl font-black leading-snug">
                            {dom.fullTitle}
                          </h4>
                          <p className="text-xs sm:text-sm text-slate-100/95 max-w-xl leading-relaxed">
                            {dom.description}
                          </p>
                          <div className="pt-1">
                            <Link
                              href={dom.href}
                              onClick={(e) => e.stopPropagation()}
                              className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-white bg-white/20 hover:bg-white hover:text-slate-900 px-4 py-2 rounded-xl backdrop-blur-sm transition-colors"
                            >
                              <span>Voir les détails</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      ) : (
                        <div>
                          <h4 className="text-base sm:text-lg font-extrabold text-white">
                            {dom.shortTitle}
                          </h4>
                          <p className="text-xs text-white/75 mt-0.5">
                            Cliquer pour déplier →
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
