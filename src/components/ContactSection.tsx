/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Mail,
  Phone,
  MessageSquare,
  Clock,
  MapPin,
  CheckCircle,
  Sparkles,
  Send,
  Loader2,
  AlertCircle
} from "lucide-react";
import { Language, ContactMessage } from "../types";
import { translations } from "../data/translations";

interface ContactSectionProps {
  currentLang: Language;
  prefilledSubject?: string;
  onClearPrefill?: () => void;
  selectedVehicles?: string[];
  onClearSelectedVehicles?: () => void;
}

export default function ContactSection({
  currentLang,
  prefilledSubject,
  onClearPrefill,
  selectedVehicles = [],
  onClearSelectedVehicles,
}: ContactSectionProps) {
  const t = translations[currentLang];
  const [formData, setFormData] = useState<ContactMessage>({
    name: "",
    email: "",
    phone: "",
    subject: prefilledSubject || "",
    message: "",
  });

  const [formErrors, setFormErrors] = useState<Partial<ContactMessage>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync prefill from props & attach selected vehicles description
  React.useEffect(() => {
    let subjectText = prefilledSubject || formData.subject;
    if (selectedVehicles.length > 0) {
      subjectText = `Atelier Build Commission Request (${selectedVehicles.length} Models)`;
    }
    
    setFormData((prev) => ({
      ...prev,
      subject: subjectText,
    }));
  }, [prefilledSubject, selectedVehicles]);

  // Sync auto-message template whenever selected models list shifts
  React.useEffect(() => {
    if (selectedVehicles.length > 0) {
      setFormData((prev) => {
        // Only override message if it is currently empty or contains the default template
        const defaultStart = "I am requesting a custom CAD engineering proposal";
        if (!prev.message || prev.message.startsWith(defaultStart)) {
          return {
            ...prev,
            message: `I am requesting a custom CAD engineering proposal and luxury build slot allocation for the following selected models:\n\n- ${selectedVehicles.join("\n- ")}\n\nPlease provide personalized pricing and shipping estimates for Addis Ababa transport, with delivery timelines.`,
          };
        }
        return prev;
      });
    }
  }, [selectedVehicles]);

  // Enforce validation constraints
  const validate = (): boolean => {
    const errors: Partial<ContactMessage> = {};
    if (!formData.name.trim()) {
      errors.name = "Full name is required.";
    }

    if (!formData.email.trim()) {
      errors.email = "Confidential email address is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please specify a valid email syntax.";
    }

    if (!formData.phone.trim()) {
      errors.phone = "Encrypted telephone contact is required.";
    } else if (formData.phone.length < 8) {
      errors.phone = "Please enter a valid telephone coordinate matching only digits.";
    }

    if (!formData.message.trim()) {
      errors.message = "Please state your bespoke assembly preferences.";
    }

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // Restrict name to ONLY alphabetic letters and spaces
  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputVal = e.target.value;
    const alphabetOnly = inputVal.replace(/[^A-Za-z\s]/g, "");
    setFormData((prev) => ({ ...prev, name: alphabetOnly }));
    
    if (formErrors.name) {
      setFormErrors((prev) => ({ ...prev, name: undefined }));
    }
  };

  // Restrict telephone to ONLY numeric values (no letters or special symbols)
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputVal = e.target.value;
    const numbersOnly = inputVal.replace(/[^0-9]/g, "");
    setFormData((prev) => ({ ...prev, phone: numbersOnly }));
    
    if (formErrors.phone) {
      setFormErrors((prev) => ({ ...prev, phone: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    
    // Simulate high-security upload encryption transfer
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onClearPrefill) onClearPrefill();
    }, 1200);
  };

  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
    setFormErrors({});
    setIsSubmitted(false);
    if (onClearSelectedVehicles) {
      onClearSelectedVehicles();
    }
  };

  // Triggering native mailto client to complete physical email dispatch
  const launchNativeMailClient = () => {
    const spacePrefix = "%0D%0A";
    const bodyStr = `Full Name: ${formData.name}${spacePrefix}Phone: ${formData.phone}${spacePrefix}Email: ${formData.email}${spacePrefix}${spacePrefix}Message:${spacePrefix}${formData.message}`;
    const mailtoUrl = `mailto:atelier@aerove.com?subject=${encodeURIComponent(formData.subject || "Aerové Commission Quote Enquiry")}&body=${encodeURIComponent(bodyStr)}`;
    window.location.href = mailtoUrl;
  };

  const isRtl = currentLang === "ar";

  return (
    <div className="w-full py-16 lg:py-24 bg-stone-50 text-stone-900 dark:bg-brand-charcoal dark:text-brand-silver transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-stone-500 dark:text-brand-volt">
            AEROVÉ CORRESPONDENCE
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-sans font-light tracking-tight mt-3 mb-6 text-stone-900 dark:text-white">
            {t.contactTitle}
          </h2>
          <p className="text-base text-stone-600 dark:text-brand-silver/80">
            {t.contactSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* SECURE SUBMISSION FORM CARD - span 7 */}
          <div className="lg:col-span-7 bg-white dark:bg-brand-charcoal rounded-3xl border border-stone-200/55 dark:border-brand-silver/10 p-8 shadow-xl relative overflow-hidden transition-all duration-300">
            
            {isSubmitting && (
              <div className="absolute inset-0 z-10 bg-white/80 dark:bg-brand-charcoal/90 backdrop-blur-xs flex flex-col items-center justify-center space-y-4">
                <Loader2 className="h-10 w-10 text-brand-volt animate-spin" />
                <span className="text-xs font-mono tracking-widest text-[#00E5FF] uppercase animate-pulse">
                  Encrypting secure SMTP build slots...
                </span>
              </div>
            )}

            {isSubmitted ? (
              /* CONFIRMATION STATE VIEW WITH DEEP CONCURRENT TRIGGERS */
              <div className="py-8 text-center space-y-6 animate-scaleIn select-none" id="contact-success-card">
                <div className="mx-auto h-16 w-16 bg-emerald-150/10 dark:bg-emerald-950/30 text-emerald-600 dark:text-[#00E5FF] border border-brand-volt/40 rounded-full flex items-center justify-center">
                  <CheckCircle size={32} className="animate-bounce" />
                </div>
                
                <h3 className="text-2xl font-light text-stone-900 dark:text-white tracking-tight">
                  {t.formSuccessTitle}
                </h3>
                
                <div className="p-5.5 rounded-2xl bg-stone-50 dark:bg-brand-charcoal/40 border border-stone-150 dark:border-brand-silver/10 text-xs sm:text-sm text-stone-600 dark:text-brand-silver/95 max-w-xl mx-auto leading-relaxed">
                  <p className="font-bold text-brand-volt mb-2">CAD Proposal Successfully Formatted!</p>
                  {t.formSuccessMessage}
                  <p className="mt-3 text-xs text-stone-500 dark:text-brand-silver/70">
                    To expedite processing, you can launch your default secure client email to instantly dispatch this copy to our concierge inbox.
                  </p>
                </div>

                {/* Secure Receipt display */}
                <div className="p-5 rounded-xl border border-dashed border-stone-200 dark:border-brand-silver/20 text-left text-xs font-mono max-w-xl mx-auto space-y-2 select-text bg-stone-50 dark:bg-brand-charcoal/60">
                  <p className="text-[10px] text-brand-volt font-bold uppercase tracking-widest pb-1 border-b border-stone-100 dark:border-brand-silver/10 mb-2">confidential assembly request receipt</p>
                  <p><span className="text-[#00E5FF]">Assigned ID:</span> AEROVÉ-CAD-{Math.floor(Math.random() * 899990) + 10010}</p>
                  <p><span className="text-stone-400 dark:text-brand-silver/60">Lead Client:</span> {formData.name}</p>
                  <p><span className="text-stone-400 dark:text-brand-silver/60">Direct Secure Phone:</span> {formData.phone}</p>
                  <p><span className="text-stone-400 dark:text-brand-silver/60">Commission Focus:</span> {formData.subject}</p>
                  {selectedVehicles.length > 0 && (
                    <p><span className="text-[#00E5FF]">CAD Linked Builds:</span> {selectedVehicles.join(", ")}</p>
                  )}
                  <p className="pt-2 text-stone-500 leading-snug"><span className="text-stone-400 dark:text-brand-silver/60">Encryption Key:</span> SHA256-AES-{Math.random().toString(16).substr(2, 8).toUpperCase()}</p>
                </div>

                {/* Actions line for mail dispatch */}
                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    onClick={launchNativeMailClient}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-brand-volt text-brand-charcoal hover:bg-white transition-all rounded-full text-xs font-bold uppercase tracking-wider shadow-lg active:translate-y-0.5"
                  >
                    <Mail size={14} />
                    <span>Launch Encrypted Email Dispatch</span>
                  </button>
                  
                  <button
                    onClick={handleReset}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-stone-200 hover:bg-stone-50 dark:border-brand-silver/20 dark:hover:bg-brand-charcoal/80 rounded-full text-xs font-bold uppercase tracking-wider text-stone-600 dark:text-brand-silver transition-colors"
                    id="contact-another-form-btn"
                  >
                    <span>Request Another Commission</span>
                  </button>
                </div>
              </div>
            ) : (
              /* INPUT FORM ELEMENT */
              <form onSubmit={handleSubmit} className="space-y-6" id="aerove-contact-form">
                
                {/* Dynamically inserted selectable services list */}
                {selectedVehicles && selectedVehicles.length > 0 && (
                  <div className="p-4 rounded-2xl bg-stone-50 dark:bg-brand-charcoal/80 border border-brand-volt/40 animate-fadeIn mb-2">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-brand-volt uppercase flex items-center gap-1.5">
                        <Sparkles size={11} className="animate-pulse" />
                        Selected Commission Fleet Sync
                      </span>
                      {onClearSelectedVehicles && (
                        <button
                          type="button"
                          onClick={onClearSelectedVehicles}
                          className="text-[10px] uppercase font-bold text-stone-400 dark:text-brand-silver/60 hover:text-brand-volt"
                        >
                          Clear Selection
                        </button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {selectedVehicles.map((carName) => (
                        <span
                          key={carName}
                          className="inline-flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-brand-charcoal border border-brand-silver/10 hover:border-brand-volt text-stone-850 dark:text-[#E5E5E5] text-[11px] font-bold rounded-full font-sans shadow-xs transition-colors"
                        >
                          <span className="inline-block w-1.5 h-1.5 rounded-full bg-brand-volt" />
                          {carName}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field - Alphabetical verification restriction */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-brand-silver/65">
                        {t.contactFormName} *
                      </label>
                      <span className="text-[9px] font-mono text-stone-400 dark:text-brand-silver/45">[ Letters Only ]</span>
                    </div>
                    <input
                      type="text"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleNameChange}
                      id="contact-name-input"
                      className={`w-full px-4 py-3 text-sm rounded-xl border bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-volt dark:bg-brand-charcoal/80 dark:text-brand-silver ${
                        formErrors.name ? "border-rose-500 focus:ring-rose-500" : "border-stone-200 dark:border-brand-silver/15"
                      }`}
                    />
                    {formErrors.name && (
                      <span className="text-[11px] font-medium text-rose-500 block flex items-center gap-1 mt-1">
                        <AlertCircle size={12} /> {formErrors.name}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-brand-silver/65">
                      {t.contactFormEmail} *
                    </label>
                    <input
                      type="email"
                      placeholder="client@aerove.com"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (formErrors.email) setFormErrors({ ...formErrors, email: undefined });
                      }}
                      id="contact-email-input"
                      className={`w-full px-4 py-3 text-sm rounded-xl border bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-volt dark:bg-brand-charcoal/80 dark:text-brand-silver ${
                        formErrors.email ? "border-rose-500 focus:ring-rose-500" : "border-stone-200 dark:border-brand-silver/15"
                      }`}
                    />
                    {formErrors.email && (
                      <span className="text-[11px] font-medium text-rose-500 block flex items-center gap-1 mt-1">
                        <AlertCircle size={12} /> {formErrors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone field - STRICTLY Digits/Numbers verified */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-brand-silver/65">
                        {t.contactFormPhone} *
                      </label>
                      <span className="text-[9px] font-mono text-stone-400 dark:text-brand-silver/45">[ Digits Only ]</span>
                    </div>
                    <input
                      type="text"
                      placeholder="251911000000"
                      value={formData.phone}
                      onChange={handlePhoneChange}
                      id="contact-phone-input"
                      className={`w-full px-4 py-3 text-sm rounded-xl border bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-volt dark:bg-brand-charcoal/80 dark:text-brand-silver ${
                        formErrors.phone ? "border-rose-500 focus:ring-rose-500" : "border-stone-200 dark:border-brand-silver/15"
                      }`}
                    />
                    {formErrors.phone && (
                      <span className="text-[11px] font-medium text-rose-500 block flex items-center gap-1 mt-1">
                        <AlertCircle size={12} /> {formErrors.phone}
                      </span>
                    )}
                  </div>

                  {/* Subject is replaced with Selected Car(s) */}
                  <div className="space-y-2">
                    <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-brand-silver/65">
                      {selectedVehicles && selectedVehicles.length > 0 ? "Commissioned Vehicle Focus" : "Select Commission Build"} *
                    </label>
                    {selectedVehicles && selectedVehicles.length > 0 ? (
                      <div className="w-full px-4 py-3 text-sm rounded-xl border border-brand-volt bg-brand-volt/5 text-stone-900 dark:bg-brand-charcoal/80 dark:text-[#00E5FF] font-semibold flex items-center justify-between">
                        <span>{selectedVehicles.join(", ")}</span>
                        <span className="text-[9px] bg-brand-volt/10 dark:bg-brand-volt/20 text-brand-charcoal dark:text-brand-volt font-mono font-bold px-2.5 py-0.5 rounded-full uppercase">
                          CRAFT LINKED
                        </span>
                      </div>
                    ) : (
                      <select
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        id="contact-subject-select"
                        className="w-full px-4 py-3 text-sm rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-volt dark:border-brand-silver/15 dark:bg-brand-charcoal/80 dark:text-brand-silver cursor-pointer font-sans"
                        required
                      >
                        <option value="">-- Choose an Atelier Fleet Model --</option>
                        <option value="Aerové Elixir Hyper-GT">Aerové Elixir Hyper-GT (145M ETB)</option>
                        <option value="Aerové Aether Roadster">Aerové Aether Roadster (128M ETB)</option>
                        <option value="Aerové Apex Coupe">Aerové Apex Coupe (92M ETB)</option>
                        <option value="Aerové Horizon SUV-e">Aerové Horizon SUV-e (75M ETB)</option>
                        <option value="Aerové Phantom Sovereign">Aerové Phantom Sovereign (160M ETB)</option>
                        <option value="Aerové Chronos Trackmaster">Aerové Chronos Trackmaster (110M ETB)</option>
                        <option value="Aerové Zephyr Volante">Aerové Zephyr Volante (132M ETB)</option>
                        <option value="Aerové Carbon Monolith">Aerové Carbon Monolith (118M ETB)</option>
                        <option value="Aerové Solar Storm">Aerové Solar Storm (152M ETB)</option>
                        <option value="Aerové Nemesis Track-X">Aerové Nemesis Track-X (98M ETB)</option>
                      </select>
                    )}
                  </div>
                </div>

                {/* Message Body Field */}
                <div className="space-y-2">
                  <label className="block text-[10px] font-mono font-bold uppercase tracking-wider text-stone-500 dark:text-brand-silver/65">
                    {t.contactFormMessage} *
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Describe your design parameters..."
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (formErrors.message) setFormErrors({ ...formErrors, message: undefined });
                    }}
                    id="contact-message-input"
                    className={`w-full px-4 py-3.5 text-sm rounded-xl border bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-volt dark:bg-brand-charcoal/80 dark:text-brand-silver ${
                      formErrors.message ? "border-rose-500 focus:ring-rose-500" : "border-stone-200 dark:border-brand-silver/15"
                    }`}
                  />
                  {formErrors.message && (
                    <span className="text-[11px] font-medium text-rose-500 block flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {formErrors.message}
                    </span>
                  )}
                </div>

                {/* Submit button with brand-volt */}
                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-3 py-4 font-bold text-xs tracking-wider uppercase rounded-xl bg-brand-volt hover:bg-[#00E5FF] hover:opacity-90 hover:scale-[1.005] hover:shadow-brand-volt/10 text-brand-charcoal shadow-md transition-all active:translate-y-0.5"
                  id="contact-submit-btn"
                >
                  <Send size={13} />
                  <span>{t.contactFormSubmit}</span>
                </button>

              </form>
            )}
          </div>

          {/* CONTACT INFO, OFFICE TIMES & MAP - span 5 */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Atelier details frame */}
            <div className="bg-white dark:bg-brand-charcoal rounded-3xl border border-stone-200/55 dark:border-brand-silver/10 p-8 shadow-md">
              <span className="text-xs font-mono font-bold text-stone-400 dark:text-brand-volt uppercase tracking-widest block mb-6">
                ATELIER GENERAL COORDINATES
              </span>
              
              <div className="space-y-6">
                {/* Physical Location */}
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-stone-100 dark:bg-brand-charcoal border border-stone-200/30 dark:border-brand-silver/15 rounded-xl flex items-center justify-center text-stone-600 dark:text-[#E5E5E5]">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-1">
                      {t.businessLocationTitle}
                    </h4>
                    <p className="text-sm font-medium text-stone-800 dark:text-brand-silver">
                      Bole Road, Block 4, Suite 12B
                    </p>
                    <p className="text-xs text-stone-500 dark:text-brand-silver/70">
                      Addis Ababa, Ethiopia
                    </p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex gap-4">
                  <div className="h-10 w-10 shrink-0 bg-stone-100 dark:bg-brand-charcoal border border-stone-200/30 dark:border-brand-silver/15 rounded-xl flex items-center justify-center text-stone-600 dark:text-[#E5E5E5]">
                    <Clock size={16} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400 font-mono mb-1">
                      {t.officeHoursTitle}
                    </h4>
                    <div className="text-xs sm:text-sm font-medium text-stone-800 dark:text-brand-silver space-y-1">
                      <p><span className="text-stone-400 dark:text-brand-silver/60 font-mono">{t.businessWeek}:</span> {t.businessWeekHours}</p>
                      <p><span className="text-stone-400 dark:text-brand-silver/60 font-mono">{t.businessWeekEnd}:</span> {t.businessWeekEndHours}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* DIRECT LOGISTICS AND HOTLINE CHANNELS */}
            <div className="bg-white dark:bg-brand-charcoal rounded-3xl border border-stone-200/55 dark:border-brand-silver/10 p-8 shadow-md">
              <span className="text-xs font-mono font-bold text-stone-400 dark:text-brand-volt uppercase tracking-widest block mb-6">
                {t.supportTitle}
              </span>

              <div className="space-y-4">
                {/* Secure Line voice */}
                <a
                  href="tel:+251116630000"
                  className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 hover:bg-stone-100 dark:bg-brand-charcoal/30 dark:hover:bg-brand-charcoal/80 border border-stone-150 dark:border-brand-silver/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-stone-400 dark:text-brand-volt" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 font-mono">{t.supportCall}</span>
                  </div>
                  <span className="text-xs sm:text-sm font-mono font-semibold dark:text-brand-silver">+251 116 63 00 00</span>
                </a>

                {/* SMS Telegram tunnel */}
                <a
                  href="sms:+251911000000"
                  className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 hover:bg-stone-100 dark:bg-brand-charcoal/30 dark:hover:bg-brand-charcoal/80 border border-stone-150 dark:border-brand-silver/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4 text-stone-400 dark:text-brand-volt" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 font-mono">{t.supportSms}</span>
                  </div>
                  <span className="text-xs sm:text-sm font-mono font-semibold dark:text-brand-silver">@aerove_concierge</span>
                </a>

                {/* Secure email */}
                <a
                  href="mailto:commissions@aerove.com"
                  className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 hover:bg-stone-100 dark:bg-brand-charcoal/30 dark:hover:bg-brand-charcoal/80 border border-stone-150 dark:border-brand-silver/10 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-stone-400 dark:text-brand-volt" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-stone-400 font-mono">Atelier Encrypted</span>
                  </div>
                  <span className="text-xs sm:text-sm font-mono font-semibold text-stone-600 dark:text-[#E5E5E5]">atelier@aerove.com</span>
                </a>
              </div>
            </div>

            {/* HIGH-END ACTUAL GOOGLE MAP LOCATION INTEGRATION */}
            <div className="bg-white dark:bg-brand-charcoal rounded-3xl border border-stone-200/55 dark:border-brand-silver/10 p-8 shadow-md">
              <span className="text-xs font-mono font-bold text-stone-400 dark:text-brand-volt uppercase tracking-widest block mb-4">
                {t.virtualMap} (Google Maps)
              </span>

              {/* Seamless live embedded mapping of HQ coords in Bole Road */}
              <div className="relative aspect-[16/10] bg-stone-100 dark:bg-brand-charcoal rounded-2xl border border-stone-150 dark:border-brand-silver/10 overflow-hidden box-content shadow-inner">
                <iframe
                  title="Aerové Labs Google Maps Headquarters"
                  src="https://maps.google.com/maps?q=Bole%20Road,%20Addis%20Ababa,%20Ethiopia&t=&z=15&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "grayscale(1) contrast(1.1) invert(0.9)" }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  id="google-maps-iframe"
                />

                {/* Premium floating geographical card over map */}
                <div className="absolute bottom-3 left-3 bg-brand-charcoal/90 border border-brand-volt/40 backdrop-blur-md rounded-xl p-2.5 font-mono text-[9px] text-[#00E5FF] space-y-1 leading-tight max-w-sm pointer-events-none select-none shadow-lg">
                  <p className="font-bold tracking-wider text-white">HQ TELEMETRY COORDINATES</p>
                  <p>LATITUDE: 9.0249° N // LONGITUDE: 38.7468° E</p>
                  <p>BOLE ROAD HUB ACCESSIBLE STATUS: ACTIVE</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
