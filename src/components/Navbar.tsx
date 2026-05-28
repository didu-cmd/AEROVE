/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Sun, Moon, Globe, User, LogOut, Menu, X, ShieldCheck } from "lucide-react";
import { Language } from "../types";
import { translations } from "../data/translations";

interface NavbarProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  currentUser: { name: string; email: string } | null;
  onLogout: () => void;
}

export default function Navbar({
  currentLang,
  onLangChange,
  darkMode,
  onToggleDarkMode,
  activeTab,
  onTabChange,
  currentUser,
  onLogout,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const t = translations[currentLang];

  const tabs = [
    { id: "home", label: t.home },
    { id: "about", label: t.about },
    { id: "services", label: t.services },
    { id: "faq", label: t.faqTitle || "FAQ" },
    { id: "contact", label: t.contact },
  ];

  const handleTabClick = (tabId: string) => {
    onTabChange(tabId);
    setMobileMenuOpen(false);
  };

  const isRtl = currentLang === "ar";

  return (
    <nav className="sticky top-0 z-50 border-b transition-colors duration-300 bg-white/95 text-stone-900 border-stone-200/50 dark:bg-brand-charcoal/95 dark:text-brand-silver dark:border-brand-silver/10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Brand Brand Name */}
          <div className="flex items-center gap-3 animate-fadeIn">
            <button
              onClick={() => handleTabClick("home")}
              className="flex items-center gap-2.5 focus:outline-none focus:ring-1 focus:ring-brand-volt rounded-md p-1 group"
              id="brand-logo-btn"
            >
              <img
                src="https://i.ibb.co/7c357ZP/logo.jpg"
                alt="Aerové Labs Logo"
                referrerPolicy="no-referrer"
                className="h-10 w-10 object-contain rounded-xl select-none group-hover:scale-105 transition-transform"
              />
              <div className="flex flex-col text-left">
                <span className="font-mono tracking-widest text-lg font-bold text-stone-950 dark:text-white group-hover:text-brand-volt transition-colors">
                  AEROVÉ
                </span>
                <span className="text-[9px] uppercase tracking-[0.18em] font-medium text-stone-500 dark:text-brand-volt/80">
                  L A B S
                </span>
              </div>
            </button>
            
            {/* Subsidiary Subtle Mark - Energetic accent with sparse Volt highlight */}
            <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded text-[10px] uppercase tracking-wider font-mono bg-stone-100 text-stone-600 dark:bg-brand-charcoal dark:text-brand-volt border border-stone-200/30 dark:border-brand-volt/20">
              Motors
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex space-x-1 xl:space-x-2 items-center">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  id={`nav-tab-${tab.id}`}
                  className={`px-4.5 py-2 rounded-full text-sm font-semibold tracking-wide transition-all duration-200 focus:outline-none focus:ring-1 focus:ring-brand-volt ${
                    active
                      ? "bg-brand-volt text-brand-charcoal font-bold shadow-md shadow-brand-volt/15"
                      : "text-stone-600 hover:text-stone-950 dark:text-brand-silver/70 dark:hover:text-brand-volt hover:bg-stone-100/50 dark:hover:bg-brand-charcoal/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Utility Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Theme Toggle Custom Vector with Volt Hover */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-full border border-stone-200/50 hover:bg-stone-55 dark:border-brand-silver/15 dark:hover:bg-brand-charcoal/80 text-stone-600 dark:text-brand-silver hover:text-stone-950 dark:hover:text-brand-volt transition-colors focus:ring-1 focus:ring-brand-volt"
              aria-label="Toggle theme color"
              id="theme-toggle-btn"
            >
              {darkMode ? <Sun size={17} /> : <Moon size={17} />}
            </button>

            {/* Language Selector Dropdown with Amharic (አማርኛ) support included! */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full border border-stone-200/50 text-sm font-medium hover:bg-stone-100 dark:border-brand-silver/15 dark:hover:bg-brand-charcoal/80 text-stone-700 dark:text-brand-silver transition-colors focus:ring-1 focus:ring-brand-volt"
                id="language-selector-btn"
              >
                <Globe size={15} className="text-stone-400 dark:text-brand-volt" />
                <span className="uppercase">{currentLang}</span>
              </button>

              {langDropdownOpen && (
                <div
                  className={`absolute mt-2 w-36 rounded-xl border bg-white dark:bg-brand-charcoal dark:border-brand-silver/15 border-stone-200 shadow-xl overflow-hidden py-1 z-50 ${
                    isRtl ? "left-0" : "right-0"
                  }`}
                >
                  {[
                    { id: "en", label: "English" },
                    { id: "fr", label: "Français" },
                    { id: "ar", label: "العربية" },
                    { id: "am", label: "አማርኛ (Amharic)" },
                  ].map((lang) => (
                    <button
                      key={lang.id}
                      onClick={() => {
                        onLangChange(lang.id as Language);
                        setLangDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2.5 text-xs font-semibold hover:bg-stone-50 dark:hover:bg-brand-charcoal/80 transition-colors ${
                        currentLang === lang.id
                          ? "text-brand-volt font-bold bg-stone-50 dark:bg-brand-charcoal dark:text-brand-volt"
                          : "text-stone-600 dark:text-brand-silver/70"
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Login / Client Profile Button with beautiful safe indicator */}
            {currentUser ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 dark:bg-brand-charcoal/80 text-emerald-750 dark:text-[#00E5FF] border border-brand-volt/20 dark:border-brand-volt/10 text-xs font-mono font-bold animate-fadeIn">
                  <ShieldCheck size={14} className="stroke-[2.5]" />
                  <span className="max-w-[90px] truncate">{currentUser.name}</span>
                </div>
                <button
                  onClick={onLogout}
                  className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-500 dark:text-rose-400 dark:hover:text-rose-300 p-2 rounded-full focus:outline-none"
                  title={t.logout}
                  id="navbar-logout-btn"
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => handleTabClick("login")}
                className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-full bg-brand-charcoal text-white hover:bg-stone-850 dark:bg-brand-volt dark:text-brand-charcoal dark:hover:bg-white hover:-translate-y-0.5 active:translate-y-0 transition-all focus:ring-1 focus:ring-brand-volt"
                id="portal-btn"
              >
                <User size={15} />
                {t.login}
              </button>
            )}
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex items-center lg:hidden gap-3">
            {/* Quick theme change */}
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-full border border-stone-200/50 hover:bg-stone-100 dark:border-brand-silver/15 dark:hover:bg-brand-charcoal text-stone-600 dark:text-brand-silver"
              aria-label="Toggle theme color"
              id="mobile-theme-btn"
            >
              {darkMode ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full border border-stone-200 hover:bg-stone-100 dark:border-brand-silver/15 dark:hover:bg-brand-charcoal text-stone-700 dark:text-brand-silver"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200/50 dark:border-brand-silver/10 bg-white dark:bg-brand-charcoal px-4 py-6 space-y-6 shadow-2xl animate-fadeIn">
          <div className="flex flex-col space-y-2">
            {tabs.map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`w-full text-left py-3 px-4 rounded-xl text-base font-semibold transition-colors ${
                    active
                      ? "bg-brand-volt text-brand-charcoal font-bold"
                      : "text-stone-600 hover:text-stone-950 dark:text-brand-silver/70 dark:hover:text-brand-volt hover:bg-stone-50 dark:hover:bg-brand-charcoal/40"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="pt-4 border-t border-stone-200/50 dark:border-brand-silver/10 flex flex-col space-y-4">
            {/* Mobile Language Selector */}
            <div className="flex items-center justify-between px-4">
              <span className="text-sm font-semibold text-stone-500 dark:text-brand-volt/80 font-mono flex items-center gap-1.5">
                <Globe size={14} /> LANGUAGE
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "en", label: "EN" },
                  { id: "fr", label: "FR" },
                  { id: "ar", label: "AR" },
                  { id: "am", label: "አማ" },
                ].map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => onLangChange(lang.id as Language)}
                    className={`px-3 py-1 text-xs font-bold rounded-md uppercase border ${
                      currentLang === lang.id
                        ? "bg-brand-volt text-brand-charcoal border-brand-volt dark:bg-brand-volt dark:text-brand-charcoal dark:border-brand-volt"
                        : "text-stone-600 dark:text-brand-silver/75 border-stone-240 dark:border-brand-silver/10"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Account Details / CTA */}
            <div className="px-4">
              {currentUser ? (
                <div className="flex flex-col space-y-2.5">
                  <div className="py-2.5 px-4 rounded-xl bg-stone-100 dark:bg-brand-charcoal flex items-center justify-between border border-stone-200/30 dark:border-brand-silver/10">
                    <span className="text-sm font-bold truncate dark:text-brand-silver">{currentUser.name}</span>
                    <span className="text-[10px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full dark:bg-brand-charcoal dark:text-brand-volt border border-brand-volt/25">
                      Active
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      onLogout();
                      setMobileMenuOpen(false);
                    }}
                    className="w-full py-3 rounded-xl border border-rose-200 hover:bg-rose-50 dark:border-rose-950 dark:hover:bg-rose-950/10 text-rose-600 dark:text-rose-400 text-center text-sm font-bold transition-all"
                  >
                    {t.logout}
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => handleTabClick("login")}
                  className="w-full py-3.5 px-4 rounded-xl bg-brand-charcoal text-white hover:bg-stone-900 dark:bg-brand-volt dark:text-brand-charcoal dark:hover:bg-white text-center text-sm font-bold transition-all"
                >
                  {t.login}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
