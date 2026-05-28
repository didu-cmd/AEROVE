/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, ShieldCheck, Compass, Heart, Settings, Recycle } from "lucide-react";
import { Language } from "../types";
import { translations } from "../data/translations";

interface AboutSectionProps {
  currentLang: Language;
}

export default function AboutSection({ currentLang }: AboutSectionProps) {
  const t = translations[currentLang];

  const valuesLayout = [
    {
      title: t.valuePrecision,
      desc: t.valuePrecisionDesc,
      icon: <Settings className="w-6 h-6 text-stone-600 dark:text-stone-300" />,
    },
    {
      title: t.valueSustainability,
      desc: t.valueSustainabilityDesc,
      icon: <Recycle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />,
    },
    {
      title: t.valueTrust,
      desc: t.valueTrustDesc,
      icon: <ShieldCheck className="w-6 h-6 text-stone-600 dark:text-stone-300" />,
    },
    {
      title: t.valueInnovation,
      desc: t.valueInnovationDesc,
      icon: <Sparkles className="w-6 h-6 text-stone-600 dark:text-stone-300" />,
    },
    {
      title: t.valueCustomer,
      desc: t.valueCustomerDesc,
      icon: <Heart className="w-6 h-6 text-stone-600 dark:text-stone-300" />,
    },
  ];

  return (
    <div className="w-full py-16 lg:py-24 bg-stone-50 dark:bg-brand-charcoal text-stone-900 dark:text-brand-silver transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-stone-500">
            AEROVÉ ATELIER STORY
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-tight mt-3 mb-6">
            {t.aboutTitle}
          </h2>
          <p className="text-base sm:text-lg text-stone-600 dark:text-stone-400">
            {t.aboutSubtitle}
          </p>
        </div>

        {/* Executive Summary side-by-side with Team/Boutique Concept Image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24 pb-20 border-b border-stone-200/50 dark:border-stone-900">
          
          <div className="space-y-6">
            <span className="text-xs font-mono font-bold text-stone-400 dark:text-stone-500 uppercase tracking-widest">
              01 // CONCEPT SUMMARY
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans font-normal tracking-tight text-stone-850 dark:text-stone-100">
              {t.executiveSummaryTitle}
            </h3>
            <p className="text-stone-600 dark:text-stone-300 font-sans leading-relaxed text-sm sm:text-base">
              {t.executiveSummaryText}
            </p>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl bg-stone-900">
              <img
                src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1200&auto=format&fit=crop"
                alt="Aerové Labs Bespoke Interior Clay Design"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            {/* Luxury visual label float */}
            <div className="absolute -bottom-6 -left-6 hidden sm:block p-6 bg-white dark:bg-stone-900 border border-stone-100 dark:border-stone-800 rounded-2xl shadow-xl max-w-xs font-mono text-[10px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
              <p className="font-bold text-stone-800 dark:text-stone-200 mb-1">
                Atelier No. 04 — ADDIS ABABA
              </p>
              <p>Active tooling floor & clay molding zone</p>
            </div>
          </div>

        </div>

        {/* Mission and Vision Grid Column */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 mb-24">
          
          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-brand-charcoal/40 border border-stone-200/50 dark:border-brand-silver/15 shadow-sm flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 flex items-center justify-center bg-stone-100 dark:bg-brand-charcoal rounded-lg mb-6 text-stone-600 dark:text-brand-volt">
                <Sparkles size={20} />
              </div>
              <h4 className="text-xl font-semibold tracking-tight text-stone-900 dark:text-brand-silver mb-4">
                {t.missionTitle}
              </h4>
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                {t.missionText}
              </p>
            </div>
          </div>

          <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-brand-charcoal/40 border border-stone-200/50 dark:border-brand-silver/15 shadow-sm flex flex-col justify-between">
            <div>
              <div className="h-10 w-10 flex items-center justify-center bg-stone-100 dark:bg-brand-charcoal rounded-lg mb-6 text-stone-600 dark:text-brand-volt">
                <Compass size={20} />
              </div>
              <h4 className="text-xl font-semibold tracking-tight text-stone-900 dark:text-brand-silver mb-4">
                {t.visionTitle}
              </h4>
              <p className="text-stone-600 dark:text-stone-400 text-sm leading-relaxed">
                {t.visionText}
              </p>
            </div>
          </div>

        </div>

        {/* Core Values Section */}
        <section className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-mono font-bold text-stone-400 dark:text-brand-volt uppercase tracking-widest">
              02 // DIRECTIVES & PHILOSOPHILES
            </span>
            <h3 className="text-2xl sm:text-3xl font-sans tracking-tight font-light mt-3 text-stone-900 dark:text-brand-silver">
              {t.coreValuesTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {valuesLayout.map((val, index) => (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white dark:bg-brand-charcoal border border-stone-200/50 dark:border-brand-silver/15 hover:border-brand-volt dark:hover:border-brand-volt/60 transition-all shadow-sm"
              >
                <div className="h-12 w-12 rounded-xl bg-stone-100 dark:bg-brand-charcoal flex items-center justify-center mb-6 border dark:border-brand-volt/20">
                  {val.icon}
                </div>
                <h4 className="text-lg font-semibold text-stone-950 dark:text-brand-silver tracking-tight mb-3">
                  {val.title}
                </h4>
                <p className="text-stone-600 dark:text-brand-silver/70 text-sm leading-relaxed">
                  {val.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Why Choose Us Exclusivity Statement */}
        <div className="rounded-3xl bg-brand-charcoal dark:bg-brand-charcoal/80 text-brand-silver p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl border dark:border-brand-volt/25">
          <div className="absolute right-0 top-0 bottom-0 w-2/5 opacity-10 hidden lg:block pointer-events-none">
            {/* Elegant luxury visual watermark */}
            <div className="w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" />
          </div>
          
          <div className="relative z-10 max-w-3xl space-y-6">
            <span className="text-xs font-mono font-bold tracking-widest text-brand-volt uppercase">
              03 // LIMIT COMPLIANCE RATING
            </span>
            <h3 className="text-2xl sm:text-4xl font-sans font-light tracking-tight leading-tight text-white dark:text-brand-silver">
              {t.whyChooseUsTitle}
            </h3>
            <p className="text-stone-300 dark:text-brand-silver/90 font-sans leading-relaxed text-sm sm:text-base">
              {t.whyChooseUsText1}
            </p>
            <p className="text-stone-400 dark:text-brand-silver/65 font-sans leading-relaxed text-xs sm:text-sm">
              {t.whyChooseUsText2}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
