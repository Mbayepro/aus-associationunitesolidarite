import React from "react";
import Image from "next/image";
import Link from "next/link";
import { content } from "@/data/content";
import AusSignatureHero, { AusQuadMark } from "@/components/AusSignatureHero";
import AusImpactMatrix from "@/components/AusImpactMatrix";
import AusTimelineShowcase from "@/components/AusTimelineShowcase";
import HomeActionsGrid from "@/components/HomeActionsGrid";
import GallerySection from "@/components/GallerySection";
import { DonationSection } from "@/components/DonationSection";
import { FaqAccordion } from "@/components/FaqAccordion";
import Reveal from "@/components/motion/Reveal";
import ImpactMarquee from "@/components/ImpactMarquee";
import {
  Heart,
  Users,
  Stethoscope,
  Calendar,
  MapPin,
  ArrowRight,
  Sparkles,
  Globe,
  Handshake,
  type LucideIcon,
} from "lucide-react";

const valueIcons: Record<string, LucideIcon> = {
  users: Users,
  heart: Heart,
  stethoscope: Stethoscope,
  sparkles: Sparkles,
  globe: Globe,
};

const valueColors: Record<string, string> = {
  blue: "bg-aus-blue-700",
  red: "bg-aus-red-600",
  orange: "bg-aus-orange-600",
  green: "bg-emerald-600",
};

function SectionHeading({
  tag,
  tagClass,
  title,
  text,
  link,
}: {
  tag: string;
  tagClass: string;
  title: string;
  text: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
      <Reveal variant="left">
        <span
          className={`text-xs font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border ${tagClass}`}
        >
          {tag}
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-black text-slate-900 flex items-center flex-wrap">
          <span>{title}</span>
          <AusQuadMark />
        </h2>
        <span className="mt-3 block h-1 w-20 rounded-full bg-gradient-to-r from-aus-blue-600 via-aus-red-600 to-emerald-600 origin-left animate-draw-line" />
        <p className="mt-3 text-sm sm:text-base text-slate-600 max-w-2xl">
          {text}
        </p>
      </Reveal>
      {link && (
        <Reveal variant="right" delay={150}>
          <Link
            href={link.href}
            className="group inline-flex items-center gap-2 text-sm font-bold text-aus-blue-700 hover:text-aus-blue-900 transition-colors"
          >
            <span>{link.label}</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      )}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. HERO ARCHITECTURAL INTERACTIF PROPRE À L'AUS */}
      <AusSignatureHero />

      {/* 2. RUBAN ÉDITORIAL DES VALEURS & ENGAGEMENTS AUS */}
      <ImpactMarquee />

      {/* 3. MANIFESTE, REPÈRES FACTUELS & ACCORDÉON INTERACTIF DES 4 VOLETS */}
      <AusImpactMatrix />

      {/* 4. CHRONIQUE INTERACTIVE DES RÉALISATIONS PHARES */}
      <AusTimelineShowcase />

      {/* 5. CARTES DÉTAILLÉES DES INTERVENTIONS */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="AUS sur le Terrain"
            tagClass="text-aus-red-700 bg-red-50 border-red-100"
            title="Détail de nos interventions"
            text="Consultez les fiches complètes de nos journées médicales gratuites, sensibilisations scolaires et panels citoyens dans la Banlieue."
            link={{ href: "/actions", label: "Consulter tout l'historique" }}
          />
          <HomeActionsGrid />
        </div>
      </section>

      {/* 6. SECTION DÉDIÉE : LA GRANDE FAMILLE DE L'AUS (PHOTO DE GROUPE OFFICIELLE) */}
      <section className="py-16 sm:py-24 bg-white border-b border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Grande Photo Officielle du Groupe AUS non rognée (ratio exact 3:2) */}
            <Reveal variant="left" className="lg:col-span-7">
              <div className="group relative rounded-[30px] overflow-hidden border-4 border-slate-100 shadow-2xl bg-slate-900">
                <div className="relative aspect-[3/2] w-full">
                  <Image
                    src="/images/aus-couverture.jpg"
                    alt="Les membres engagés de l'Association pour l'Unité et la Solidarité (AUS)"
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-slate-950/80 via-slate-950/25 to-transparent" />
                  <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                    <span className="text-xs sm:text-sm font-extrabold drop-shadow">
                      Association pour l&apos;Unité et la Solidarité • « Unis pour un impact durable »
                    </span>
                    <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-aus-blue-700/90 text-white backdrop-blur-sm">
                      #AUSenAction
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Texte de présentation de la mobilisation bénévole AUS */}
            <Reveal variant="right" delay={120} className="lg:col-span-5 space-y-5">
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-aus-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                <Users className="w-3.5 h-3.5" />
                La Famille AUS
              </span>

              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                Une jeunesse unie, engagée et 100 % bénévole
                <AusQuadMark />
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Derrière chaque consultation médicale gratuite, chaque sensibilisation dans les écoles et daaras et chaque panel citoyen, il y a des femmes et des hommes dévoués qui unissent leurs forces au service de la Banlieue.
              </p>

              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/90 space-y-1.5">
                <span className="text-xs font-extrabold uppercase tracking-wider text-aus-orange-600 block">
                  Notre Engagement Citoyen
                </span>
                <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                  Agir ensemble avec rigueur, fraternité et solidarité pour améliorer durablement la santé, l&apos;éducation et le cadre de vie des familles.
                </p>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-3">
                <Link
                  href="/rejoindre"
                  className="btn-shine group inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-extrabold text-white bg-aus-blue-700 hover:bg-aus-blue-800 shadow-md transition-all hover:-translate-y-0.5"
                >
                  <Heart className="w-4 h-4 text-aus-red-400 fill-current" />
                  <span>Rejoindre la famille AUS</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 7. VALEURS FONDATRICES & IDENTITÉ AUS */}
      <section className="relative py-16 sm:py-20 bg-slate-50/50 border-b border-slate-200 overflow-hidden">
        <div
          className="absolute -right-32 top-10 w-96 h-96 rounded-full bg-emerald-50 blur-3xl animate-blob pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal variant="left" className="lg:col-span-5 space-y-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-green-50 px-3 py-1 rounded-full border border-green-100">
                Identité &amp; Vocation
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
                Une association bâtie sur le cœur, l&apos;unité et l&apos;entraide
                <AusQuadMark />
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {content.about.mission}
              </p>
              <div className="p-4 rounded-2xl bg-aus-blue-50/70 border border-aus-blue-100 text-aus-blue-900 text-sm border-l-4 border-l-aus-blue-600">
                <span className="font-bold block mb-1">
                  Notre Vision communautaire :
                </span>
                <p className="italic text-slate-700">
                  « {content.about.vision} »
                </p>
              </div>
              <div className="pt-2">
                <Link
                  href="/qui-sommes-nous"
                  className="btn-shine group inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl text-sm font-bold text-white bg-aus-blue-700 hover:bg-aus-blue-800 transition-all shadow hover:-translate-y-0.5"
                >
                  <span>En savoir plus sur l&apos;AUS</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {content.about.values.map((val, idx) => {
                  const Icon = valueIcons[val.icon] ?? Heart;
                  return (
                    <Reveal key={idx} delay={idx * 100} variant="right">
                      <div className="spotlight group h-full p-5 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-500">
                        <div className="flex items-center gap-3 mb-2">
                          <span
                            className={`w-9 h-9 rounded-xl ${valueColors[val.color]} text-white flex items-center justify-center shadow-sm transition-transform duration-500 group-hover:rotate-[-10deg] group-hover:scale-110`}
                          >
                            <Icon className="w-[18px] h-[18px]" />
                          </span>
                          <span className="text-sm font-bold text-slate-900">
                            {val.title}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                          {val.description}
                        </p>
                      </div>
                    </Reveal>
                  );
                })}

                <Reveal delay={500} variant="zoom">
                  <div className="h-full p-5 rounded-2xl bg-gradient-to-br from-aus-blue-900 to-slate-900 text-white flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded bg-aus-orange-500/30 text-aus-orange-300">
                        <MapPin className="w-3 h-3" /> Ancrage territorial
                      </span>
                      <h4 className="text-base font-bold text-white mt-2">
                        La Banlieue
                      </h4>
                      <p className="text-xs text-slate-300 mt-1">
                        Interventions sanitaires, éducatives et citoyennes au plus près des populations de la Banlieue.
                      </p>
                    </div>
                    <div className="mt-4 pt-3 border-t border-slate-800 text-[11px] text-emerald-400 font-semibold">
                      #AUSenAction
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. GALERIE MULTIMÉDIA */}
      <section className="py-16 sm:py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Galerie Multimédia"
            tagClass="text-aus-blue-700 bg-blue-50 border-blue-100"
            title="Moments forts & Vidéos de terrain"
            text="Revivez en images et en vidéos nos journées médicales, nos ateliers avec les enfants et les panels citoyens."
            link={{ href: "/galerie", label: "Voir toute la galerie & reels" }}
          />
          <Reveal variant="fade" duration={1000}>
            <GallerySection limit={6} showTabs={true} />
          </Reveal>
        </div>
      </section>

      {/* 8. ACTUALITÉS */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Fil d'information"
            tagClass="text-aus-orange-700 bg-orange-50 border-orange-100"
            title="Dernières actualités de l'AUS"
            text="Restez informés sur nos démarches, bilans d'activités et communiqués officiels."
            link={{ href: "/actualites", label: "Toutes les actualités" }}
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {content.news.map((item, i) => (
              <Reveal key={item.id} delay={i * 130}>
                <Link
                  href={`/actualites#${item.id}`}
                  className="spotlight group h-full bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-500 flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] w-full bg-slate-900 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute top-3.5 left-3.5">
                      <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 text-slate-900 shadow-sm">
                        {item.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-emerald-700 font-semibold mb-2">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.date}</span>
                        <span>•</span>
                        <span className="text-slate-500">{item.readTime}</span>
                      </div>
                      <h3 className="font-extrabold text-slate-900 text-lg leading-snug group-hover:text-aus-blue-700 transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm text-slate-600 line-clamp-3">
                        {item.summary}
                      </p>
                    </div>
                    <div className="mt-5 pt-3.5 border-t border-slate-100">
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-aus-blue-700">
                        <span>Lire l&apos;article</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 9. ÉCOSYSTÈME & PARTENAIRES (Grille sobre et structurée AUS) */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            tag="Synergies & Alliances"
            tagClass="text-aus-blue-700 bg-blue-50 border-blue-100"
            title="Ils accompagnent nos actions"
            text="Institutions sanitaires, établissements scolaires et acteurs citoyens engagés à nos côtés sur le terrain."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {content.partners.map((partner, idx) => (
              <Reveal key={partner.name} delay={idx * 70} variant="up">
                <div className="group h-full bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-lg hover:border-aus-blue-300 transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-aus-blue-50 text-aus-blue-700 group-hover:bg-aus-blue-700 group-hover:text-white flex items-center justify-center transition-colors">
                      <Handshake className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
                      {partner.logoText}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-slate-900 leading-snug">
                      {partner.name}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                      {partner.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 10. DONS & SOUTIEN SOLIDAIRE */}
      <DonationSection className="bg-white border-b border-slate-100" />

      {/* 11. FOIRE AUX QUESTIONS */}
      <FaqAccordion className="bg-slate-50/50" limit={4} />
    </div>
  );
}
