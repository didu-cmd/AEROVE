/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Mail, ArrowRight, ShieldCheck, Instagram, Twitter, Linkedin, Facebook } from "lucide-react";
import { Language } from "../types";
import { translations } from "../data/translations";

interface FooterProps {
  currentLang: Language;
  onNavigate: (tab: string) => void;
}

export default function Footer({ currentLang, onNavigate }: FooterProps) {
  const t = translations[currentLang];
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [signedUp, setSignedUp] = useState(false);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      alert("Please enter a valid email format.");
      return;
    }
    setSignedUp(true);
    setNewsletterEmail("");
  };

  const isRtl = currentLang === "ar";

  return (
    <footer className="bg-brand-charcoal text-brand-silver border-t border-brand-silver/15 pt-16 pb-12 transition-colors duration-300 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Upper Column Header Fields */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-16 border-b border-brand-silver/10">
          
          {/* Brand Presentation Column - size 4 */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2">
              <img
                src="https://i.ibb.co/7c357ZP/logo.jpg"
                alt="Aerové Labs Logo"
                referrerPolicy="no-referrer"
                className="h-9 w-9 object-contain rounded-xl select-none"
              />
              <div className="flex flex-col text-left">
                <span className="font-mono tracking-widest text-base font-bold text-white">
                  AEROVÉ
                </span>
                <span className="text-[8px] uppercase tracking-[0.18em] font-medium text-brand-volt">
                  L A B S
                </span>
              </div>
            </div>

            <p className="text-brand-silver/70 text-xs sm:text-sm leading-relaxed max-w-sm">
              “Engineering Motion. Defining Tomorrow.”
              <br />
              {t.customExperience || "Aerové bespoke detailing services and ultra-luxury performance EV vehicles tailored to perfection."}
            </p>

            {/* Social Channels icons with custom Kinetic Volt Hover */}
            <div className="flex gap-4.5 pt-2">
              {[
                { icon: <Facebook size={16} />, link: "#" },
                { icon: <Twitter size={16} />, link: "#" },
                { icon: <Instagram size={16} />, link: "#" },
                { icon: <Linkedin size={16} />, link: "#" },
              ].map((social, sIdx) => (
                <a
                  key={sIdx}
                  href={social.link}
                  className="h-8.5 w-8.5 rounded-full bg-brand-charcoal border border-brand-silver/15 flex items-center justify-center text-brand-silver hover:text-brand-charcoal hover:bg-brand-volt hover:border-brand-volt transition-all focus:outline-none focus:ring-1 focus:ring-brand-volt"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links directory - size 4 */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6">
            
            <div className="space-y-4">
              <h4 className="text-[10px] items-center font-mono font-bold uppercase tracking-widest text-[#00E5FF]">
                ATELIER MODULES
              </h4>
              <ul className="space-y-2.5 text-xs text-brand-silver/70">
                {[
                  { id: "home", label: t.home },
                  { id: "about", label: t.about },
                  { id: "services", label: t.services },
                  { id: "faq", label: t.faqTitle || "FAQ" },
                  { id: "contact", label: t.contact },
                ].map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => onNavigate(item.id)}
                      className="hover:text-brand-volt transition-colors duration-150 focus:outline-none cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E5FF]">
                COMMISSIONS
              </h4>
              <ul className="space-y-2.5 text-xs text-brand-silver/70">
                <li>
                  <button onClick={() => onNavigate("services")} className="hover:text-brand-volt transition-colors cursor-pointer text-left">
                    {t.categoryHyperEv || "Hyper-EV Series"}
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate("services")} className="hover:text-brand-volt transition-colors cursor-pointer text-left">
                    {t.categoryPerformance || "Performance Division"}
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate("services")} className="hover:text-brand-volt transition-colors cursor-pointer text-left">
                    {t.categoryCustom || "Bespoke Customization"}
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate("services")} className="hover:text-brand-volt transition-colors cursor-pointer text-left">
                    {t.categorySourced || "Global Sourcing Agency"}
                  </button>
                </li>
                <li>
                  <button onClick={() => onNavigate("login")} className="hover:text-brand-volt transition-colors flex items-center gap-1.5 font-semibold text-brand-silver cursor-pointer">
                    <ShieldCheck size={12} className="text-brand-volt" style={{ color: '#00E5FF' }} />
                    <span>{t.login}</span>
                  </button>
                </li>
              </ul>
            </div>

          </div>

          {/* Secure Broadcast newsletter - size 4 */}
          <div className="lg:col-span-4 space-y-4">
            <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#00E5FF]">
              BESPOKE BROADCASTS
            </h4>
            <p className="text-xs text-brand-silver/70 leading-relaxed">
              Enlist secure email connection blocks to receive notification of vacant build slots, clay reviews, and regional showcases in Addis Ababa.
            </p>

            {signedUp ? (
              <div className="p-4 rounded-xl border border-brand-volt/35 bg-brand-charcoal text-xs text-brand-volt flex items-center gap-2 animate-fadeIn" id="newsletter-success">
                <ShieldCheck size={16} className="text-brand-volt shrink-0" />
                <span>Atelier Connection Secure. Dispatch authenticated.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="relative mt-2" id="newsletter-form">
                <input
                  type="email"
                  placeholder="Sealed Email Block"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  id="newsletter-email-input"
                  className="w-full px-4.5 py-3 pr-12 text-xs rounded-xl bg-brand-charcoal/60 text-white placeholder-stone-500 border border-brand-silver/15 focus:outline-none focus:border-brand-volt focus:ring-1 focus:ring-brand-volt"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 h-8 w-8 flex items-center justify-center rounded-lg bg-brand-charcoal border border-brand-silver/10 hover:bg-brand-volt text-brand-silver hover:text-brand-charcoal transition-all focus:outline-none cursor-pointer"
                  id="newsletter-submit-btn"
                >
                  <ArrowRight size={14} className={isRtl ? "rotate-180" : ""} />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Lower Legal disclaimer sections */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex flex-col text-center sm:text-left gap-1 animate-fadeIn">
            <span className="text-xs text-brand-silver/60 font-mono">
              © {new Date().getFullYear()} AEROVÉ LABS. {t.allRightsReserved || "All designs, patents, and engineering plans reserved. Member of Aerové Motors Group."}
            </span>
            <span className="text-[10px] text-brand-silver/45 font-mono tracking-tighter uppercase">
              Bespoke Luxury Atelier Group #ARV-884-2026. Designed with Desktop Premium Accessibility.
            </span>
          </div>

          {/* Quick Legal options */}
          <div className="flex flex-wrap gap-4 text-[10px] font-mono uppercase tracking-wider text-brand-silver/40">
            <a href="#" className="hover:text-brand-volt">Non-Disclosure Agreement (NDA)</a>
            <span className="text-[#1A1A1A]">|</span>
            <a href="#" className="hover:text-brand-volt">Build Status Policy</a>
            <span className="text-[#1A1A1A]">|</span>
            <a href="#" className="hover:text-brand-volt">Secured Bank Escrows</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
