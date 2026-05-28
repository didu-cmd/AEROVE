/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import {
  Search,
  Zap,
  Flame,
  Check,
  Plus,
  ArrowUpRight,
  Sparkles,
  SlidersHorizontal,
  X,
  FileText,
  Workflow,
  Compass
} from "lucide-react";
import { Language, Vehicle } from "../types";
import { translations } from "../data/translations";
import { featuredVehicles } from "../data/inventory";

interface ServicesSectionProps {
  currentLang: Language;
  selectedVehicles: string[];
  onToggleVehicle: (name: string) => void;
  onInitiateCommission: (serviceTitle: string) => void;
}

export default function ServicesSection({
  currentLang,
  selectedVehicles,
  onToggleVehicle,
  onInitiateCommission,
}: ServicesSectionProps) {
  const t = translations[currentLang];
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "hyper-ev" | "performance">("all");
  const [activeCarDetail, setActiveCarDetail] = useState<Vehicle | null>(null);

  const categories = [
    { id: "all", label: t.categoryAll },
    { id: "hyper-ev", label: t.categoryHyperEv },
    { id: "performance", label: t.categoryPerformance },
  ];

  // Search and Filter logic over the entire 10 cars
  const filteredVehicles = useMemo(() => {
    return featuredVehicles.filter((car) => {
      // Category match
      let catMatch = true;
      if (selectedCategory !== "all") {
        if (selectedCategory === "hyper-ev" && car.category !== "hyper-ev") catMatch = false;
        if (selectedCategory === "performance" && car.category !== "performance") catMatch = false;
      }

      // Query match searching by car title, description or specifications
      let queryMatch = true;
      if (searchQuery.trim() !== "") {
        const query = searchQuery.toLowerCase();
        const name = car.name.toLowerCase();
        const desc = (car.description[currentLang] || "").toLowerCase();
        const power = (car.specs.power || "").toLowerCase();
        const accel = (car.specs.acceleration || "").toLowerCase();
        const topspd = (car.specs.topSpeed || "").toLowerCase();
        
        queryMatch = name.includes(query) || desc.includes(query) || power.includes(query) || accel.includes(query) || topspd.includes(query);
      }

      return catMatch && queryMatch;
    });
  }, [searchQuery, selectedCategory, currentLang]);

  // Handle direct reservation triggers
  const handleCardCommission = (e: React.MouseEvent, carName: string) => {
    e.stopPropagation();
    onInitiateCommission(`${carName} Atelier Build Slot`);
  };

  return (
    <div className="w-full py-16 lg:py-24 bg-stone-50 text-stone-900 dark:bg-brand-charcoal dark:text-brand-silver transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Dynamic Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-stone-500 dark:text-brand-volt">
            AEROVÉ ATELIER VEHICLE ACQUISITION
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-tight mt-3 mb-6 text-stone-900 dark:text-white">
            Atelier Fleet Selection ({featuredVehicles.length} Models)
          </h2>
          <p className="text-base text-stone-600 dark:text-brand-silver/80">
            Select vehicles from our premium luxury collection using the checkboxes below. The selected models are instantly registered, synchronized with your secure CAD Quote Contract, and attached to the quote query form in real-time.
          </p>
        </div>

        {/* Sync Status Banner */}
        {selectedVehicles.length > 0 && (
          <div className="mb-8 p-4 rounded-2xl bg-brand-charcoal border border-brand-volt/40 text-brand-silver bg-opacity-95 backdrop-blur-md flex flex-col sm:flex-row shadow-lg select-none gap-4 items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-full bg-brand-volt/10 text-brand-volt border border-brand-volt/35">
                <Sparkles size={16} className="animate-spin" style={{ animationDuration: '4s' }} />
              </div>
              <div className="text-center sm:text-left">
                <span className="text-xs font-bold uppercase tracking-widest text-[#00E5FF] block">
                  {selectedVehicles.length} {selectedVehicles.length === 1 ? "Vehicle Selected" : "Vehicles Selected"}
                </span>
                <p className="text-xs text-brand-silver/85 font-mono max-w-lg mt-0.5">
                  Synced: {selectedVehicles.join(", ")}
                </p>
              </div>
            </div>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                // Find contact section anchor or direct tab click simulator in window
                const contactTab = document.getElementById("nav-tab-contact") || document.getElementById("footer-contact-btn");
                if (contactTab) {
                  contactTab.click();
                } else {
                  // Fallback
                  window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
                }
              }}
              className="px-5 py-2.5 bg-brand-volt hover:bg-white text-brand-charcoal hover:text-brand-charcoal transition-all text-xs font-bold uppercase tracking-wider rounded-full shadow-md shrink-0"
            >
              Configure Selected Quote →
            </a>
          </div>
        )}

        {/* Searching & Category Switching Filters Panel */}
        <div className="mb-12 flex flex-col md:flex-row gap-4 items-center justify-between p-4 rounded-3xl bg-white dark:bg-brand-charcoal border border-stone-200/50 dark:border-brand-silver/10 shadow-sm">
          
          {/* Custom Styled Search Input */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 dark:text-brand-volt" />
            <input
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="services-search-input"
              className="w-full pl-11 pr-4 py-3 text-sm rounded-2xl border border-stone-200 bg-white text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-brand-volt dark:border-brand-silver/15 dark:bg-brand-charcoal/80 dark:text-brand-silver focus:border-brand-volt dark:placeholder-stone-500"
            />
          </div>

          {/* Slider category selection caps */}
          <div className="flex flex-wrap gap-1.5 justify-center md:justify-end w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as any)}
                id={`cat-filter-${cat.id}`}
                className={`px-4.5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all focus:outline-none ${
                  selectedCategory === cat.id
                    ? "bg-brand-volt text-brand-charcoal font-bold"
                    : "text-stone-500 hover:text-stone-900 dark:text-brand-silver/70 dark:hover:text-brand-volt hover:bg-stone-100 dark:hover:bg-brand-charcoal/60"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* 10 SPECIALLY COMMISIONED CARS GRID */}
        {filteredVehicles.length === 0 ? (
          <div className="text-center py-20 px-4 bg-white dark:bg-brand-charcoal rounded-3xl border border-stone-200/40 dark:border-brand-silver/10">
            <SlidersHorizontal className="mx-auto w-12 h-12 text-stone-300 dark:text-brand-volt/50 mb-4 animate-pulse" />
            <p className="text-stone-600 dark:text-brand-silver/65 text-sm font-sans">
              No matching elite models found. Try updating your search keywords.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {filteredVehicles.map((car) => {
              const isSelected = selectedVehicles.includes(car.name);
              return (
                <div
                  key={car.id}
                  onClick={() => onToggleVehicle(car.name)}
                  className={`group rounded-3xl cursor-pointer bg-white dark:bg-brand-charcoal border transition-all duration-300 shadow-sm overflow-hidden flex flex-col justify-between ${
                    isSelected
                      ? "border-brand-volt ring-2 ring-brand-volt/20 scale-[1.01] shadow-md"
                      : "border-stone-200/50 dark:border-brand-silver/15 hover:border-brand-volt/40 hover:-translate-y-1"
                  }`}
                  id={`vehicle-card-${car.id}`}
                >
                  <div>
                    {/* Visual Media Container with high-end shadow */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-brand-charcoal">
                      <img
                        src={car.imageUrl}
                        alt={car.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal/90 via-brand-charcoal/20 to-transparent" />
                      
                      {/* Subtitle Badge Layer */}
                      <span className="absolute top-4 left-4 bg-brand-charcoal/90 text-brand-silver text-[9px] tracking-widest uppercase font-mono px-3 py-1 border border-brand-silver/10 rounded-full font-bold">
                        {car.category === "hyper-ev" ? "SOLID-STATE EV" : "TRACK SPECIALIST"}
                      </span>

                      {/* Pure Luxury Custom Interactive Checkbox */}
                      <div className="absolute top-4 right-4 z-10">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                            isSelected
                              ? "bg-brand-volt text-brand-charcoal scale-110 shadow-lg shadow-brand-volt/25"
                              : "bg-white/10 dark:bg-brand-charcoal/80 border border-brand-silver/40 text-transparent"
                          }`}
                        >
                          <Check size={14} className="stroke-[3]" />
                        </div>
                      </div>
                    </div>

                    {/* Meta info & specifications layout block */}
                    <div className="p-6">
                      <div className="flex items-start justify-between">
                        <h3 className="text-xl font-normal tracking-tight text-stone-900 dark:text-brand-silver group-hover:text-brand-volt transition-colors">
                          {car.name}
                        </h3>
                        <span className="text-[10px] font-mono font-bold text-brand-volt">
                          CRAFT NO. {car.id.slice(-2)}
                        </span>
                      </div>
                      
                      <p className="text-xs text-stone-500 dark:text-brand-silver/70 mt-2 font-light leading-relaxed min-h-12 line-clamp-3">
                        {car.description[currentLang]}
                      </p>

                      {/* Luxury Tech specifications table */}
                      <div className="grid grid-cols-2 gap-3 pt-4 mt-4 border-t border-stone-100 dark:border-brand-silver/10">
                        <div>
                          <span className="text-[9px] uppercase font-mono tracking-wider text-stone-400 block mb-0.5">
                            {t.specsPower}
                          </span>
                          <span className="text-xs font-semibold text-stone-850 dark:text-brand-silver/95">
                            {car.specs.power}
                          </span>
                        </div>
                        <div>
                          <span className="text-[9px] uppercase font-mono tracking-wider text-stone-400 block mb-0.5">
                            {t.specsAccel}
                          </span>
                          <span className="text-xs font-semibold text-stone-850 dark:text-brand-silver/95">
                            {car.specs.acceleration}
                          </span>
                        </div>
                        {car.specs.range && (
                          <div>
                            <span className="text-[9px] uppercase font-mono tracking-wider text-stone-400 block mb-0.5">
                              {t.specsRange}
                            </span>
                            <span className="text-xs font-semibold text-stone-850 dark:text-brand-silver/95">
                              {car.specs.range}
                            </span>
                          </div>
                        )}
                        <div>
                          <span className="text-[9px] uppercase font-mono tracking-wider text-stone-400 block mb-0.5">
                            {t.specsTopSpeed}
                          </span>
                          <span className="text-xs font-semibold text-stone-850 dark:text-brand-silver/95">
                            {car.specs.topSpeed}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Pricing elements and interactive commission triggers */}
                  <div className="px-6 pb-6 pt-4 border-t border-stone-100 dark:border-brand-silver/10 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-stone-400 block uppercase tracking-wider">
                        {t.pricePrefix}
                      </span>
                      <span className="text-base font-mono font-semibold tracking-tighter text-stone-900 dark:text-brand-volt">
                        {car.priceEtb.toLocaleString("en-US")} {t.priceEtbSuffix}
                      </span>
                    </div>

                    <div className="text-[10px] font-mono tracking-wider font-bold text-stone-400 dark:text-brand-silver/50 uppercase">
                      {isSelected ? "Selected ✓" : "Tap Card to Select"}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

      {/* LUXURIOUS MODEL SPECS DETAIL MODAL DRAWER */}
      {activeCarDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-white dark:bg-brand-charcoal border border-stone-250 dark:border-brand-silver/15 w-full max-w-xl rounded-3xl overflow-hidden shadow-2xl relative">
            
            {/* Header placeholder/visual banner */}
            <div className="h-6 bg-brand-charcoal flex items-center justify-between px-6 py-8 border-b border-brand-silver/15">
              <span className="text-xs tracking-widest font-mono text-brand-volt uppercase font-bold">
                Atelier Build Particulars
              </span>
              <button
                onClick={() => setActiveCarDetail(null)}
                className="p-1 px-2.5 text-stone-300 hover:text-[#00E5FF] hover:bg-brand-charcoal rounded-full transition-colors font-mono text-xs"
                id="close-spec-drawer"
              >
                CLOSE [ X ]
              </button>
            </div>

            {/* Inner Detailed Specifications */}
            <div className="p-8 space-y-6">
              <div className="flex items-center gap-4.5">
                <div className="h-12 w-12 rounded-xl bg-brand-charcoal border border-brand-volt/30 flex items-center justify-center text-brand-volt shadow-inner">
                  <Workflow size={22} className="animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xl font-bold tracking-tight text-stone-900 dark:text-brand-silver">
                    {activeCarDetail.name}
                  </h3>
                  <span className="text-xs text-brand-volt font-mono font-medium block">
                    {activeCarDetail.category === "hyper-ev" ? "Hyper-EV Series Carbon Monocoque" : "Performance Specialist division chassis"}
                  </span>
                </div>
              </div>

              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-brand-charcoal shadow-inner">
                <img
                  src={activeCarDetail.imageUrl}
                  alt={activeCarDetail.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <p className="text-stone-600 dark:text-brand-silver/80 text-xs sm:text-sm leading-relaxed">
                {activeCarDetail.description[currentLang]}
              </p>

              <div>
                <span className="text-[10px] text-stone-400 tracking-wider font-mono font-bold block uppercase mb-3">
                  INTEGRATED TECHNICAL PARTICULARS & AERODYNAMICS:
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-stone-50 dark:bg-brand-charcoal/40 border dark:border-brand-silver/10 text-xs">
                    <span className="text-[9px] uppercase font-mono text-stone-450 block mb-0.5">Propulsion Strategy</span>
                    <span className="font-semibold text-brand-volt">{activeCarDetail.specs.power}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-stone-50 dark:bg-brand-charcoal/40 border dark:border-brand-silver/10 text-xs">
                    <span className="text-[9px] uppercase font-mono text-stone-450 block mb-0.5">Inertial Acceleration Sprint</span>
                    <span className="font-semibold text-brand-volt">{activeCarDetail.specs.acceleration}</span>
                  </div>
                  {activeCarDetail.specs.range && (
                    <div className="p-3 rounded-xl bg-stone-50 dark:bg-brand-charcoal/40 border dark:border-brand-silver/10 text-xs">
                      <span className="text-[9px] uppercase font-mono text-stone-450 block mb-0.5">Chemical autonomy range</span>
                      <span className="font-semibold text-brand-volt">{activeCarDetail.specs.range}</span>
                    </div>
                  )}
                  <div className="p-3 rounded-xl bg-stone-50 dark:bg-brand-charcoal/40 border dark:border-brand-silver/10 text-xs">
                    <span className="text-[9px] uppercase font-mono text-stone-450 block mb-0.5">Top engineered Velocity</span>
                    <span className="font-semibold text-brand-volt">{activeCarDetail.specs.topSpeed}</span>
                  </div>
                </div>
              </div>

              {/* pricing details and quick commission */}
              <div className="pt-6 border-t border-stone-150 dark:border-brand-silver/10 flex items-center justify-between">
                <div>
                  <span className="text-[9px] text-stone-400 block tracking-wider uppercase font-mono">{t.pricePrefix}</span>
                  <span className="text-lg font-mono font-bold text-stone-950 dark:text-brand-volt">
                    {activeCarDetail.priceEtb.toLocaleString("en-US")} {t.priceEtbSuffix}
                  </span>
                </div>
                
                <button
                  onClick={() => {
                    onInitiateCommission(`${activeCarDetail.name} Custom Build`);
                    setActiveCarDetail(null);
                  }}
                  className="px-6 py-3 bg-brand-volt text-brand-charcoal hover:bg-white hover:text-brand-charcoal font-bold uppercase tracking-wider text-xs rounded-full shadow-lg transition-transform hover:-translate-y-0.5"
                  id="drawer-request-build-btn"
                >
                  {t.commissionBtn}
                </button>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}
