/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Language } from "./types";
import { translations } from "./data/translations";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutSection from "./components/AboutSection";
import ServicesSection from "./components/ServicesSection";
import ContactSection from "./components/ContactSection";
import FAQSection from "./components/FAQSection";
import LoginSection from "./components/LoginSection";
import Footer from "./components/Footer";
import AIChatBot from "./components/AIChatBot";
import { featuredVehicles, testimonials } from "./data/inventory";
import { Star, ShieldAlert, Sparkles, ArrowRight, CheckCircle, Flame } from "lucide-react";

export default function App() {
  // Locale State
  const [currentLang, setCurrentLang] = useState<Language>(() => {
    const saved = localStorage.getItem("aerove-lang");
    return (saved as Language) || "en";
  });

  // Dark/Light State
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem("aerove-dark");
    // Default to dark mode for premium luxury car aesthetics, but user can toggle
    return saved ? saved === "true" : true;
  });

  // Active Screen State
  const [activeTab, setActiveTab] = useState<string>("home");

  // Selected custom vehicles state
  const [selectedVehicles, setSelectedVehicles] = useState<string[]>([]);

  // Client Session State
  const [currentUser, setCurrentUser] = useState<{ name: string; email: string } | null>(() => {
    const saved = localStorage.getItem("aerove-user");
    return saved ? JSON.parse(saved) : null;
  });

  // Prefilled Subject for redirection
  const [prefilledSubject, setPrefilledSubject] = useState<string>("");

  // Scroll to top on active tab changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [activeTab]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("aerove-dark", darkMode.toString());
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("aerove-lang", currentLang);
    // Accessibility: Set RTL/LTR direction based on language
    const root = window.document.documentElement;
    if (currentLang === "ar") {
      root.setAttribute("dir", "rtl");
    } else {
      root.setAttribute("dir", "ltr");
    }
  }, [currentLang]);

  const handleLoginSuccess = (userProfile: { name: string; email: string }) => {
    setCurrentUser(userProfile);
    localStorage.setItem("aerove-user", JSON.stringify(userProfile));
    setActiveTab("home"); // Redirect back to homepage
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("aerove-user");
    setActiveTab("home");
  };

  // Direct Build Slot Redirection UX Enhancement
  const handleInitiateCommission = (serviceTitle: string) => {
    setPrefilledSubject(serviceTitle);
    setActiveTab("contact");
    // Scroll to form smoothly
    setTimeout(() => {
      const formEl = document.getElementById("aerove-contact-form");
      if (formEl) formEl.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const t = translations[currentLang];
  const isRtl = currentLang === "ar";

  // Active page contents
  const renderTabContent = () => {
    switch (activeTab) {
      case "home":
        return (
          <div className="flex flex-col w-full animate-fadeIn">
            {/* Master custom hero + counter stats */}
            <Hero
              currentLang={currentLang}
              onExploreVehicles={() => setActiveTab("services")}
              onCustomizeSlot={() => handleInitiateCommission("Bespoke Customization Studio Consultation")}
            />

            {/* FEATURED VEHICLES HOME PREVIEW (Grid Layout 2 Cars) */}
            <section className="py-20 bg-white dark:bg-brand-charcoal border-b border-stone-200/50 dark:border-brand-silver/10">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                  <div>
                    <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-stone-500">
                      EXCLUSIVE SELECTIONS
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-sans font-light tracking-tight mt-2 select-none">
                      {t.featuredModels}
                    </h3>
                  </div>
                  <button
                    onClick={() => setActiveTab("services")}
                    className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-stone-600 dark:text-stone-300 hover:text-stone-950 dark:hover:text-stone-100 transition-colors mt-4 md:mt-0"
                    id="home-view-all-models"
                  >
                    <span>{t.categoryAll}</span>
                    <ArrowRight size={14} className={isRtl ? "rotate-180" : ""} />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                  {featuredVehicles.slice(0, 2).map((car) => (
                    <div
                      key={car.id}
                      className="group rounded-3xl bg-stone-50 dark:bg-brand-charcoal border border-stone-200/50 dark:border-brand-silver/10 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
                    >
                      <div className="aspect-[16/9] overflow-hidden bg-stone-900 relative">
                        <img
                          src={car.imageUrl}
                          alt={car.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-8 space-y-4 text-left">
                        <h4 className="text-xl font-light text-stone-950 dark:text-stone-50">{car.name}</h4>
                        <p className="text-xs text-stone-500 dark:text-stone-400 font-light leading-relaxed">
                          {car.description[currentLang]}
                        </p>
                        <div className="pt-4 border-t border-stone-200/60 dark:border-stone-850 flex items-center justify-between text-xs font-mono">
                          <span>{car.specs.power}</span>
                          <span className="font-semibold text-stone-900 dark:text-white">
                            {car.priceEtb.toLocaleString("en-US")} ETB
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

            {/* CUSTOMER TESTIMONIALS */}
            <section className="py-20 bg-white dark:bg-brand-charcoal">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="text-center max-w-3xl mx-auto mb-14">
                  <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-stone-500">
                    CLIENT ACCOUNTS
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-sans font-light tracking-tight mt-2 select-none">
                    {t.testimonialsTitle}
                  </h3>
                  <p className="text-sm text-stone-500 dark:text-stone-400 mt-2 font-normal leading-relaxed">
                    {t.testimonialsSub}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                  {testimonials.map((test) => (
                    <div
                      key={test.id}
                      className="p-8 rounded-3xl bg-stone-50 dark:bg-brand-charcoal border border-stone-200/50 dark:border-brand-silver/10 flex flex-col justify-between text-left relative shadow-sm"
                    >
                      <div className="space-y-4">
                        {/* Rating stars */}
                        <div className="flex gap-1">
                          {[...Array(test.stars)].map((_, i) => (
                            <Star key={i} size={14} className="fill-stone-950 text-stone-950 dark:fill-stone-100 dark:text-stone-100" />
                          ))}
                        </div>

                        {/* Statement */}
                        <p className="font-serif italic text-stone-855 dark:text-stone-200 text-sm sm:text-base leading-relaxed">
                          "{test.comment[currentLang]}"
                        </p>
                      </div>

                      <div className="flex items-center gap-4.5 pt-6 mt-6 border-t border-stone-200/40 dark:border-stone-850">
                        <img
                          src={test.avatarUrl}
                          alt={test.name}
                          className="w-11 h-11 rounded-full object-cover grayscale select-none border border-stone-300 dark:border-stone-700"
                          referrerPolicy="no-referrer"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-stone-900 dark:text-stone-100">{test.name}</h4>
                          <p className="text-[10px] uppercase font-mono tracking-wider text-stone-500">
                            {test.role[currentLang]}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

              </div>
            </section>

          </div>
        );
      case "about":
        return <AboutSection currentLang={currentLang} />;
      case "services":
        return (
          <ServicesSection
            currentLang={currentLang}
            selectedVehicles={selectedVehicles}
            onToggleVehicle={(vehicleName: string) => {
              setSelectedVehicles((prev) =>
                prev.includes(vehicleName)
                  ? prev.filter((vName) => vName !== vehicleName)
                  : [...prev, vehicleName]
              );
            }}
            onInitiateCommission={handleInitiateCommission}
          />
        );
      case "faq":
        return <FAQSection currentLang={currentLang} />;
      case "contact":
        return (
          <ContactSection
            currentLang={currentLang}
            prefilledSubject={prefilledSubject}
            onClearPrefill={() => setPrefilledSubject("")}
            selectedVehicles={selectedVehicles}
            onClearSelectedVehicles={() => setSelectedVehicles([])}
          />
        );
      case "login":
        return <LoginSection currentLang={currentLang} onLoginSuccess={handleLoginSuccess} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans transition-colors duration-300 bg-stone-50 text-stone-900 dark:bg-brand-charcoal dark:text-brand-silver">
      
      {/* Top Banner Notice inside browser simulation */}
      {currentUser && (
        <div className="bg-brand-volt text-brand-charcoal py-2.5 px-4 text-xs font-mono font-bold flex items-center justify-center gap-2 border-b border-brand-volt/10 select-none shadow-sm animate-fadeIn">
          <CheckCircle size={14} className="shrink-0 animate-pulse" />
          <span>
            {t.welcomeUser.replace("{name}", currentUser.name)} // Curated commissions portfolio loaded.
          </span>
        </div>
      )}

      {/* Header navbar overlay */}
      <Navbar
        currentLang={currentLang}
        onLangChange={setCurrentLang}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        currentUser={currentUser}
        onLogout={handleLogout}
      />

      {/* Main Container screen port */}
      <main className="flex-grow w-full">
        {renderTabContent()}
      </main>

      {/* Footer layout */}
      <Footer currentLang={currentLang} onNavigate={setActiveTab} />

      {/* Floating AI Chat Companion */}
      <AIChatBot currentLang={currentLang} />

    </div>
  );
}
