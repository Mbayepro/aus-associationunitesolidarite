"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ActionItem, content } from "@/data/content";
import { getAllActions } from "@/lib/adminStore";
import { AusQuadMark } from "@/components/AusSignatureHero";
import Reveal from "@/components/motion/Reveal";
import {
  ArrowRight,
  Calendar,
  MapPin,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function AusTimelineShowcase() {
  const [actions, setActions] = useState<ActionItem[]>(content.actions);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const sync = () => setActions(getAllActions());
    sync();
    window.addEventListener("aus-actions-updated", sync);
    return () => window.removeEventListener("aus-actions-updated", sync);
  }, []);

  useEffect(() => {
    if (paused || actions.length <= 1) return;
    const timer = window.setInterval(() => {
      setSelectedIdx((prev) => (prev + 1) % actions.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [paused, actions.length]);

  const activeAction = actions[selectedIdx] || actions[0];
  if (!activeAction) return null;

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative py-16 sm:py-24 bg-[#071933] text-white overflow-hidden"
    >
      {/* Décoration subtile en arrière-plan */}
      <div
        aria-hidden="true"
        className="absolute -top-28 left-1/4 w-96 h-96 rounded-full bg-aus-blue-500/15 blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-28 right-10 w-96 h-96 rounded-full bg-aus-orange-500/10 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* En-tête éditorial */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <Reveal variant="left">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-amber-300 bg-white/10 px-3 py-1 rounded-full border border-white/15">
              <Sparkles className="w-3.5 h-3.5" />
              Chronique de nos Réalisations
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-black text-white tracking-tight">
              Nos actions phares en vitrine
              <AusQuadMark />
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
              Sélectionnez une initiative dans la chronologie pour découvrir son impact concret sur le terrain.
            </p>
          </Reveal>

          <Reveal variant="right" delay={120}>
            <Link
              href="/actions"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-950 bg-white hover:bg-amber-300 transition-colors shadow-md"
            >
              <span>Voir toutes nos actions</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>

        {/* Mise en scène Master-Detail (Chronologie interactive à gauche + Grande scène visuelle à droite) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Colonne Gauche : Liste interactive numérotée */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {actions.slice(0, 5).map((act, idx) => {
              const isActive = idx === selectedIdx;
              return (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? "bg-white text-slate-900 border-white shadow-xl translate-x-1"
                      : "bg-white/[0.05] hover:bg-white/[0.1] text-white border-white/10"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`w-9 h-9 rounded-xl font-mono text-xs font-black flex items-center justify-center shrink-0 mt-0.5 ${
                        isActive
                          ? "bg-aus-blue-700 text-white"
                          : "bg-white/10 text-amber-300"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 text-[11px] font-bold mb-1">
                        <span
                          className={
                            isActive ? "text-aus-orange-600" : "text-emerald-300"
                          }
                        >
                          {act.category}
                        </span>
                        <span className="opacity-40">•</span>
                        <span
                          className={
                            isActive ? "text-slate-500" : "text-slate-300"
                          }
                        >
                          {act.formattedDate}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold line-clamp-2 leading-snug">
                        {act.title}
                      </h3>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Colonne Droite : Grande Carte Panoramique de l'Action Sélectionnée */}
          <div className="lg:col-span-7">
            <div
              key={activeAction.id}
              className="h-full rounded-[30px] overflow-hidden bg-slate-900 border border-white/15 shadow-2xl flex flex-col justify-between animate-fade-in"
            >
              <div className="relative aspect-[16/9] w-full bg-slate-950 overflow-hidden">
                <Image
                  src={activeAction.image}
                  alt={activeAction.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-xl text-xs font-extrabold bg-emerald-600 text-white shadow">
                    {activeAction.status}
                  </span>
                  <span className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-950/75 text-amber-300 backdrop-blur-md border border-white/15">
                    {activeAction.category}
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-300">
                    <span className="inline-flex items-center gap-1.5 text-amber-300">
                      <Calendar className="w-3.5 h-3.5" />
                      {activeAction.formattedDate}
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      {activeAction.location}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-black text-white leading-snug">
                    {activeAction.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {activeAction.description}
                  </p>

                  {activeAction.specialties && activeAction.specialties.length > 0 && (
                    <div className="pt-2 flex flex-wrap gap-2">
                      {activeAction.specialties.slice(0, 4).map((spec) => (
                        <span
                          key={spec}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/10 text-xs font-semibold text-emerald-200 border border-white/10"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{spec}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  {activeAction.partners && activeAction.partners.length > 0 ? (
                    <span className="text-xs text-slate-400">
                      Avec :{" "}
                      <strong className="text-slate-200">
                        {activeAction.partners.join(" • ")}
                      </strong>
                    </span>
                  ) : (
                    <span className="text-xs text-slate-400">#AUSenAction</span>
                  )}

                  <Link
                    href={`/actions#${activeAction.id}`}
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300 hover:text-white transition-colors"
                  >
                    <span>Lire la fiche complète</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
