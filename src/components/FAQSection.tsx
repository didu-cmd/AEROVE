/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ShieldCheck } from "lucide-react";
import { Language } from "../types";
import { translations } from "../data/translations";
import { faqs } from "../data/inventory";

interface FAQSectionProps {
  currentLang: Language;
}

export default function FAQSection({ currentLang }: FAQSectionProps) {
  const t = translations[currentLang];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const isRtl = currentLang === "ar";

  return (
    <div className="w-full py-16 lg:py-24 bg-stone-50 dark:bg-brand-charcoal text-stone-900 dark:text-brand-silver transition-colors duration-300 border-b border-stone-200/40 dark:border-brand-silver/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-stone-500 dark:text-brand-volt">
            KNOWLEDGE BASE
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-sans mt-3 text-stone-900 dark:text-white tracking-tight font-light">
            {t.faqTitle}
          </h2>
          <p className="text-sm text-stone-550 dark:text-brand-silver/80 mt-3 leading-relaxed">
            {t.faqSubtitle || "Detailed specifications, timelines, and legal structures."}
          </p>
        </div>

        {/* Accordions Container */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-200 ${
                  isOpen
                    ? "bg-stone-105 border-brand-volt/40 dark:bg-brand-charcoal/30 dark:border-brand-volt/40 shadow-md shadow-brand-volt/5"
                    : "bg-white border-stone-200/60 hover:border-brand-volt/30 dark:bg-brand-charcoal dark:border-brand-silver/10 dark:hover:border-brand-volt/20"
                }`}
                id={`faq-item-${faq.id}`}
              >
                
                {/* Trigger Question Head */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-6 py-5 sm:px-8 text-left flex items-center justify-between gap-4 focus:outline-none focus:ring-1 focus:ring-brand-volt rounded-2xl cursor-pointer"
                  id={`faq-btn-${faq.id}`}
                >
                  <div className={`flex items-start gap-3.5 ${isRtl ? "text-right flex-row-reverse" : "text-left"}`}>
                    <HelpCircle className={`w-5 h-5 shrink-0 mt-0.5 transition-colors ${isOpen ? "text-brand-volt" : "text-stone-400"}`} />
                    <span className="text-sm sm:text-base font-semibold text-stone-850 dark:text-[#E5E5E5] tracking-tight leading-normal">
                      {faq.question[currentLang]}
                    </span>
                  </div>
                  
                  <div className={`shrink-0 p-1 rounded-full bg-stone-150/30 dark:bg-brand-charcoal transition-transform duration-200 ${
                    isOpen ? "rotate-180" : "rotate-0"
                  }`}>
                    <ChevronDown size={16} className={isOpen ? "text-brand-volt" : "text-stone-500 dark:text-brand-silver/60"} />
                  </div>
                </button>

                {/* Sliding Content */}
                {isOpen && (
                  <div className={`px-6 pb-6 sm:px-8 sm:pb-6 border-t border-stone-205/40 dark:border-brand-silver/10 pt-4 animate-fadeIn text-sm text-stone-600 dark:text-brand-silver/80 leading-relaxed font-light ${
                    isRtl ? "text-right" : "text-left"
                  }`}>
                    {faq.answer[currentLang]}
                  </div>
                )}

              </div>
            );
          })}
        </div>

        {/* Customer Support direct footer section */}
        <div className="mt-16 p-8 rounded-3xl bg-white dark:bg-brand-charcoal/80 border border-stone-200/40 dark:border-brand-silver/10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="h-10 w-10 rounded-full bg-stone-100 dark:bg-brand-charcoal border border-stone-150 dark:border-brand-silver/10 flex items-center justify-center text-stone-600 dark:text-brand-volt">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-stone-900 dark:text-brand-silver">
                Still have questions regarding commissions?
              </h4>
              <p className="text-xs text-stone-500 dark:text-brand-silver/70">
                Our support team guides secure delivery and financial Escrows.
              </p>
            </div>
          </div>
          
          <div className="text-xs font-mono font-bold uppercase py-2.5 px-4.5 rounded-full border border-brand-volt/20 bg-brand-charcoal dark:bg-brand-charcoal text-brand-volt hover:bg-[#00E5FF] hover:text-brand-charcoal transition-colors whitespace-nowrap">
            Support Hotline: +251 116 63 00 00
          </div>
        </div>

      </div>
    </div>
  );
}
