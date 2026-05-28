/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Sparkles, ArrowRight, ShieldCheck, Milestone, UsersRound } from "lucide-react";
import { Language } from "../types";
import { translations } from "../data/translations";

interface HeroProps {
  currentLang: Language;
  onExploreVehicles: () => void;
  onCustomizeSlot: () => void;
}

export default function Hero({ currentLang, onExploreVehicles, onCustomizeSlot }: HeroProps) {
  const t = translations[currentLang];
  const isRtl = currentLang === "ar";

  // Statistic counter cards
  const statsKeys = [
    {
      val: t.statsSalesVal || "480+",
      label: t.statsSales || "Vehicles Completed",
      icon: <ShieldCheck className="text-stone-500 dark:text-stone-400 w-5 h-5" />,
    },
    {
      val: t.statsSatisfactionVal || "99.4%",
      label: t.statsSatisfaction || "Client Satisfaction",
      icon: <UsersRound className="text-stone-500 dark:text-stone-400 w-5 h-5" />,
    },
    {
      val: t.statsWarrantyVal || "8 Years",
      label: t.statsWarranty || "Bespoke Warranty",
      icon: <Sparkles className="text-stone-500 dark:text-stone-400 w-5 h-5" />,
    },
    {
      val: t.statsPresenceVal || "4 Hubs",
      label: t.statsPresence || "Regional Hubs",
      icon: <Milestone className="text-stone-500 dark:text-stone-400 w-5 h-5" />,
    },
  ];

  return (
    <div className="flex flex-col w-full bg-stone-50 text-stone-900 dark:bg-brand-charcoal dark:text-brand-silver transition-colors duration-300">
      
      {/* Hero Visual Banner Frame */}
      <section className="relative w-full h-[85vh] lg:h-[90vh] flex items-center overflow-hidden">
        
        {/* Background Image with Ambient Matte Overlay */}
        <div className="absolute inset-0 bg-brand-charcoal">
          <img
            src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1920&auto=format&fit=crop"
            alt="Aerové Labs Conceptual Sports Vehicle"
            className="w-full h-full object-cover object-center opacity-40 dark:opacity-20 select-none scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Subtle vignette gradient simulating high-end photography */}
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-brand-charcoal/30 to-brand-charcoal/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-charcoal/90 via-transparent to-brand-charcoal/90" />
        </div>

        {/* Content Overlay */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 select-none text-white dark:text-brand-silver">
          <div className="max-w-2xl lg:max-w-3xl flex flex-col space-y-8">
            
            {/* Custom Brand Tag */}
            <div className="inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full bg-white/10 dark:bg-brand-charcoal/40 border border-brand-volt/40 backdrop-blur-md text-xs tracking-wider uppercase font-mono font-medium text-brand-volt">
              <Sparkles size={11} className="text-brand-volt animate-pulse" />
              <span>AEROVÉ LABS ATELIER</span>
            </div>

            {/* Main Premium Tagline */}
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-sans font-light tracking-tight leading-none text-white dark:text-brand-silver">
              {t.heroTitle}
            </h1>

            {/* Welcoming Subtitle Statement */}
            <p className="text-base sm:text-lg lg:text-xl text-stone-200 dark:text-brand-silver/90 font-sans font-normal leading-relaxed max-w-xl">
              {t.heroSubtitle}
            </p>

            {/* Seamless Call to Action Actions */}
            <div className={`flex flex-col sm:flex-row gap-4 pt-4 font-medium`}>
              <button
                onClick={onExploreVehicles}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold tracking-wide rounded-full bg-brand-volt text-brand-charcoal hover:bg-white hover:text-brand-charcoal transition-all shadow-lg active:translate-y-0.5 font-bold"
                id="hero-explore-btn"
              >
                <span>{t.exploreVehicles}</span>
                <ArrowRight size={15} className={isRtl ? "rotate-180" : ""} />
              </button>
              
              <button
                onClick={onCustomizeSlot}
                className="inline-flex items-center justify-center gap-2 px-8 py-4 text-sm font-semibold tracking-wide rounded-full border border-brand-silver/50 text-white dark:text-brand-silver hover:bg-white/15 hover:border-brand-volt transition-all backdrop-blur-sm"
                id="hero-consultation-btn"
              >
                <span>{t.bookConsultation}</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Brand Statement Box / Welcome Message */}
      <section className="py-20 lg:py-28 border-b border-stone-200/50 dark:border-brand-silver/10 bg-white dark:bg-brand-charcoal">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
          <div className="h-0.5 w-12 bg-brand-volt mb-8 rounded" />
          <h2 className="text-xs uppercase tracking-[0.25em] font-mono text-stone-500 dark:text-brand-volt font-bold mb-4">
            {t.welcomeGreeting}
          </h2>
          <p className="text-xl sm:text-2xl lg:text-3xl font-light leading-relaxed text-stone-800 dark:text-brand-silver tracking-wide font-sans max-w-4xl">
            "{t.welcomeDescription}"
          </p>
        </div>
      </section>

      {/* Statistics Section in clean grid style */}
      <section className="py-16 bg-stone-50 dark:bg-brand-charcoal/40 border-b border-stone-200/40 dark:border-brand-silver/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 text-center">
            {statsKeys.map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center p-6 rounded-2xl bg-white dark:bg-brand-charcoal border border-stone-200/45 dark:border-brand-silver/10 shadow-sm transition-transform hover:-translate-y-1 duration-300"
              >
                <div className="mb-3.5 p-2 bg-stone-100 dark:bg-brand-charcoal/80 rounded-full border dark:border-brand-volt/20">
                  {item.icon}
                </div>
                <span className="text-3xl sm:text-4xl font-light font-mono tracking-tighter text-stone-900 dark:text-brand-volt mb-1.5 font-bold">
                  {item.val}
                </span>
                <span className="text-xs font-medium uppercase tracking-wider text-stone-500 dark:text-brand-silver/70">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
