/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Eye, EyeOff, Lock, Mail, User, ShieldCheck, HelpCircle, ArrowRight, AlertCircle, Sparkles } from "lucide-react";
import { Language } from "../types";
import { translations } from "../data/translations";

interface LoginSectionProps {
  currentLang: Language;
  onLoginSuccess: (userProfile: { name: string; email: string }) => void;
}

export default function LoginSection({ currentLang, onLoginSuccess }: LoginSectionProps) {
  const t = translations[currentLang];
  const [formType, setFormType] = useState<"signin" | "signup">("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  // Signin fields
  const [signinEmail, setSigninEmail] = useState("");
  const [signinPassword, setSigninPassword] = useState("");

  // Signup fields (Strict letters only restriction in input change handlers)
  const [signupFirstName, setSignupFirstName] = useState("");
  const [signupLastName, setSignupLastName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [signupConfirmPassword, setSignupConfirmPassword] = useState("");
  const [agreedTerms, setAgreedTerms] = useState(false);

  // Error/Success state
  const [notice, setNotice] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isForgotModalOpen, setIsForgotModalOpen] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState("");

  const handleSignin = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);

    if (!signinEmail.trim() || !signinPassword.trim()) {
      setNotice({ type: "error", text: "Please supply both Email and Security cipher." });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(signinEmail)) {
      setNotice({ type: "error", text: "Please enter a valid email format." });
      return;
    }

    // Success login simulator
    setNotice({
      type: "success",
      text: t.loginSuccess || "Authentication successful.",
    });

    const givenName = signinEmail.split("@")[0];
    const capitalizedName = givenName.charAt(0).toUpperCase() + givenName.slice(1);

    setTimeout(() => {
      onLoginSuccess({
        name: capitalizedName || "Exclusive Client",
        email: signinEmail,
      });
    }, 1000);
  };

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);

    // Simple robust validation
    if (!signupFirstName.trim() || !signupLastName.trim() || !signupEmail.trim() || !signupPassword.trim()) {
      setNotice({ type: "error", text: "All fields are required for the new folder portfolio allocation." });
      return;
    }

    if (!/\S+@\S+\.\S+/.test(signupEmail)) {
      setNotice({ type: "error", text: "Please specify an authentic email format." });
      return;
    }

    if (signupPassword.length < 6) {
      setNotice({ type: "error", text: "Atelier Security Cipher must contain at least 6 characters." });
      return;
    }

    if (signupPassword !== signupConfirmPassword) {
      setNotice({ type: "error", text: "Atelier security ciphers do not match." });
      return;
    }

    if (!agreedTerms) {
      setNotice({ type: "error", text: "Please click to agree to the non-disclosure terms of Aerové Labs." });
      return;
    }

    setNotice({
      type: "success",
      text: t.registerSuccess || "Registration successful! Welcome to Aerové.",
    });

    setTimeout(() => {
      onLoginSuccess({
        name: `${signupFirstName} ${signupLastName}`,
        email: signupEmail,
      });
    }, 1000);
  };

  const handleForgotSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recoveryEmail.trim() || !/\S+@\S+\.\S+/.test(recoveryEmail)) {
      alert("Please provide a valid email address.");
      return;
    }
    alert(`Secure cipher recovery signal has been broadcasted to ${recoveryEmail}. Please review your external inbox.`);
    setRecoveryEmail("");
    setIsForgotModalOpen(false);
  };

  // Restrict signup name coordinates to alphabetic strings only
  const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const alphabetOnly = val.replace(/[^A-Za-z\s]/g, "");
    setSignupFirstName(alphabetOnly);
  };

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    const alphabetOnly = val.replace(/[^A-Za-z\s]/g, "");
    setSignupLastName(alphabetOnly);
  };

  const isRtl = currentLang === "ar";

  return (
    <div className="w-full py-16 lg:py-24 bg-stone-50 dark:bg-brand-charcoal text-stone-900 dark:text-brand-silver transition-colors duration-300 flex items-center justify-center">
      <div className="w-full max-w-lg px-4 sm:px-6">
        
        {/* Panel Main Container */}
        <div className="bg-white dark:bg-brand-charcoal border border-stone-200/55 dark:border-brand-silver/10 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Header */}
          <div className="text-center mb-8">
            <div className="h-10 w-10 mx-auto rounded-full bg-stone-100 dark:bg-brand-charcoal border border-stone-200/50 dark:border-brand-volt/20 flex items-center justify-center text-stone-600 dark:text-brand-volt mb-4 shadow-sm select-none">
              <ShieldCheck size={20} />
            </div>
            <h2 className="text-xl sm:text-2xl font-light tracking-tight text-stone-950 dark:text-white">
              {t.portalTitle}
            </h2>
            <p className="text-xs text-stone-500 dark:text-brand-silver/70 mt-2">
              {t.portalSubtitle}
            </p>
          </div>

          {/* Toggle Tab header buttons */}
          <div className="grid grid-cols-2 p-1.5 rounded-xl bg-stone-100 dark:bg-brand-charcoal border border-stone-150 dark:border-brand-silver/10 mb-8 font-medium">
            <button
              onClick={() => {
                setFormType("signin");
                setNotice(null);
              }}
              id="signin-tab-btn"
              className={`py-2 rounded-lg text-xs uppercase tracking-wider font-semibold focus:outline-none transition-all ${
                formType === "signin"
                  ? "bg-white text-stone-900 shadow-sm dark:bg-brand-charcoal dark:border-brand-silver/15 dark:text-brand-volt font-bold"
                  : "text-stone-500 hover:text-stone-950 dark:text-brand-silver/65 dark:hover:text-brand-volt"
              }`}
            >
              {t.signinTab}
            </button>
            <button
              onClick={() => {
                setFormType("signup");
                setNotice(null);
              }}
              id="signup-tab-btn"
              className={`py-2 rounded-lg text-xs uppercase tracking-wider font-semibold focus:outline-none transition-all ${
                formType === "signup"
                  ? "bg-white text-stone-900 shadow-sm dark:bg-brand-charcoal dark:border-brand-silver/15 dark:text-brand-volt font-bold"
                  : "text-stone-500 hover:text-stone-950 dark:text-brand-silver/65 dark:hover:text-brand-volt"
              }`}
            >
              {t.signupTab}
            </button>
          </div>

          {/* Notification Alert Feed */}
          {notice && (
            <div
              className={`p-4 rounded-xl text-xs mb-6 flex items-start gap-2.5 border ${
                notice.type === "success"
                  ? "bg-emerald-50 dark:bg-emerald-950/30 text-emerald-850 dark:text-emerald-400 border-emerald-100 dark:border-emerald-900/30"
                  : "bg-rose-50 dark:bg-rose-950/30 text-rose-850 dark:text-rose-400 border-rose-100 dark:border-rose-900/30"
              }`}
              id="portal-alert-notif"
            >
              {notice.type === "success" ? (
                <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
              )}
              <span className="font-medium">{notice.text}</span>
            </div>
          )}

          {/* SIGN IN FORM LAYOUT */}
          {formType === "signin" ? (
            <form onSubmit={handleSignin} className="space-y-5" id="form-signin">
              
              <div className="space-y-1.5 text-left">
                <label className="block text-[10px] font-mono tracking-wider text-stone-500 dark:text-brand-silver/65 uppercase font-bold">
                  {t.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 dark:text-brand-volt" />
                  <input
                    type="email"
                    placeholder="client@aerove.com"
                    value={signinEmail}
                    onChange={(e) => setSigninEmail(e.target.value)}
                    id="signin-email"
                    className="w-full pl-11 pr-4 py-3 text-sm rounded-xl border border-stone-200/80 bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-volt dark:border-brand-silver/10 dark:bg-brand-charcoal/40 dark:text-brand-silver focus:border-brand-volt placeholder-stone-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-left">
                <label className="block text-[10px] font-mono tracking-wider text-stone-500 dark:text-brand-silver/65 uppercase font-bold">
                  {t.passwordLabel}
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 dark:text-brand-volt" />
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={signinPassword}
                    onChange={(e) => setSigninPassword(e.target.value)}
                    id="signin-password"
                    className="w-full pl-11 pr-11 py-3 text-sm rounded-xl border border-stone-200/80 bg-stone-50 text-stone-900 focus:outline-none focus:ring-2 focus:ring-brand-volt dark:border-brand-silver/10 dark:bg-brand-charcoal/40 dark:text-brand-silver focus:border-brand-volt placeholder-stone-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-750 dark:hover:text-brand-volt"
                    id="signin-toggle-pass"
                  >
                    {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Utility checkbox forgot pass */}
              <div className="flex items-center justify-between text-xs py-1">
                <label className="flex items-center gap-2 text-stone-600 dark:text-brand-silver/65 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    id="signin-remember-checkbox"
                    className="h-4 w-4 rounded border-stone-300 dark:border-brand-silver/20 dark:bg-brand-charcoal text-brand-volt focus:ring-brand-volt focus:ring-offset-0 focus:outline-none"
                  />
                  <span>{t.rememberMe}</span>
                </label>
                <button
                  type="button"
                  onClick={() => setIsForgotModalOpen(true)}
                  className="text-stone-600 dark:text-brand-volt hover:underline font-medium text-right"
                  id="forgot-cipher-link"
                >
                  {t.forgotPass}
                </button>
              </div>

              {/* Action Submit */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 font-bold text-xs tracking-wider uppercase rounded-xl bg-brand-volt hover:bg-[#00E5FF] hover:opacity-90 hover:scale-[1.005] hover:shadow-brand-volt/10 text-brand-charcoal shadow-md transition-all active:translate-y-0.5 mt-2"
                id="signin-submit-btn"
              >
                <span>Authorize portfolio loading</span>
                <ArrowRight size={13} className={isRtl ? "rotate-180" : ""} />
              </button>

            </form>
          ) : (
            /* REGISTER NEW ACCOUNT PORTFOLIO */
            <form onSubmit={handleSignup} className="space-y-4" id="form-signup">
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1 text-left">
                  <div className="flex items-center justify-between">
                    <label className="block text-[10px] font-mono tracking-wider text-stone-500 dark:text-brand-silver/65 uppercase font-bold">
                      {t.firstNameLabel}
                    </label>
                    <span className="text-[8px] text-stone-400 dark:text-brand-silver/45">[ Letters Only ]</span>
                  </div>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 dark:text-brand-volt" />
                    <input
                      type="text"
                      placeholder="Jane"
                      value={signupFirstName}
                      onChange={handleFirstNameChange}
                      id="signup-first"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-stone-200/80 bg-stone-50 text-stone-900 focus:outline-none focus:ring-1 focus:ring-brand-volt dark:border-brand-silver/10 dark:bg-brand-charcoal/40 dark:text-brand-silver placeholder-stone-400"
                    />
                  </div>
                </div>
                <div className="space-y-1 text-left">
                  <div className="flex items-center justify-between">
                    <label className="block text-[10px] font-mono tracking-wider text-stone-500 dark:text-brand-silver/65 uppercase font-bold">
                      {t.lastNameLabel}
                    </label>
                    <span className="text-[8px] text-stone-400 dark:text-brand-silver/45">[ Letters Only ]</span>
                  </div>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 dark:text-brand-volt" />
                    <input
                      type="text"
                      placeholder="Doe"
                      value={signupLastName}
                      onChange={handleLastNameChange}
                      id="signup-last"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-stone-200/80 bg-stone-50 text-stone-900 focus:outline-none focus:ring-1 focus:ring-brand-volt dark:border-brand-silver/10 dark:bg-brand-charcoal/40 dark:text-brand-silver placeholder-stone-400"
                    />
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="space-y-1 text-left">
                <label className="block text-[10px] font-mono tracking-wider text-stone-500 dark:text-brand-silver/65 uppercase font-bold">
                  {t.emailLabel}
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 dark:text-brand-volt" />
                  <input
                    type="email"
                    placeholder="collector@example.com"
                    value={signupEmail}
                    onChange={(e) => setSignupEmail(e.target.value)}
                    id="signup-email"
                    className="w-full pl-10 pr-4 py-2.5 text-xs rounded-xl border border-stone-200/80 bg-stone-50 text-stone-900 focus:outline-none focus:ring-1 focus:ring-brand-volt dark:border-brand-silver/10 dark:bg-brand-charcoal/40 dark:text-brand-silver placeholder-stone-400"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1 text-left">
                  <label className="block text-[10px] font-mono tracking-wider text-stone-500 dark:text-brand-silver/65 uppercase font-bold">
                    {t.passwordLabel}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 dark:text-brand-volt" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={signupPassword}
                      onChange={(e) => setSignupPassword(e.target.value)}
                      id="signup-pass-input"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-stone-200/80 bg-stone-50 text-stone-900 focus:outline-none focus:ring-1 focus:ring-brand-volt dark:border-brand-silver/10 dark:bg-brand-charcoal/40 dark:text-brand-silver"
                    />
                  </div>
                </div>
                <div className="space-y-1 text-left">
                  <label className="block text-[10px] font-mono tracking-wider text-stone-500 dark:text-brand-silver/65 uppercase font-bold">
                    {t.confirmPasswordLabel}
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400 dark:text-brand-volt" />
                    <input
                      type={showPassword ? "text" : "password"}
                      value={signupConfirmPassword}
                      onChange={(e) => setSignupConfirmPassword(e.target.value)}
                      id="signup-conf-pass-input"
                      className="w-full pl-9 pr-4 py-2.5 text-xs rounded-xl border border-stone-200/80 bg-stone-50 text-stone-900 focus:outline-none focus:ring-1 focus:ring-brand-volt dark:border-brand-silver/10 dark:bg-brand-charcoal/40 dark:text-brand-silver"
                    />
                  </div>
                </div>
              </div>

              {/* Show pass switcher */}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-stone-500 hover:text-stone-900 dark:hover:text-brand-silver/95 text-[11px] font-medium"
                >
                  {showPassword ? "Hide all ciphers" : "Expose security ciphers"}
                </button>
              </div>

              {/* Consent check */}
              <label className="flex items-start gap-2 text-xs text-stone-600 dark:text-brand-silver/75 cursor-pointer select-none text-left py-1">
                <input
                  type="checkbox"
                  checked={agreedTerms}
                  onChange={(e) => setAgreedTerms(e.target.checked)}
                  id="signup-terms-check"
                  className="h-4 w-4 shrink-0 rounded border-stone-300 dark:border-brand-silver/10 dark:bg-brand-charcoal text-brand-volt focus:ring-brand-volt focus:ring-offset-0 focus:outline-none"
                />
                <span className="leading-snug">{t.termsConsent}</span>
              </label>

              {/* Action */}
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 font-bold text-xs tracking-wider uppercase rounded-xl bg-brand-volt hover:bg-[#00E5FF] hover:opacity-90 hover:scale-[1.005] hover:shadow-brand-volt/10 text-brand-charcoal shadow-md transition-all active:translate-y-0.5 mt-2"
                id="signup-submit-btn"
              >
                <span>Request Portfolio Initialization</span>
                <ArrowRight size={13} className={isRtl ? "rotate-180" : ""} />
              </button>

            </form>
          )}

          {/* Bottom helper info */}
          <div className="mt-8 pt-6 border-t border-stone-150 dark:border-brand-silver/10 flex items-center justify-between text-[10px] uppercase font-mono text-stone-450 dark:text-brand-silver/50 tracking-wider">
            <span>Secured Session SSL</span>
            <span className="flex items-center gap-1.5 text-emerald-600 dark:text-brand-volt">
              <span className="inline-block h-1.5 w-1.5 bg-brand-volt rounded-full animate-ping" />
              Connected
            </span>
          </div>

        </div>
      </div>

      {/* RECOVERY MODAL PORT */}
      {isForgotModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-brand-charcoal/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-white dark:bg-brand-charcoal border border-stone-200 dark:border-brand-silver/10 w-full max-w-md rounded-2xl overflow-hidden shadow-2xl p-6 relative text-left">
            
            <h3 className="text-lg font-light tracking-tight text-stone-900 dark:text-brand-silver mb-2 select-none">
              Port Security Recipient Recovery
            </h3>
            <p className="text-xs text-stone-500 dark:text-brand-silver/70 leading-relaxed mb-4 font-light select-none">
              Provide your confidential email profile block. Our network will re-broadcast a recovery cipher automatically.
            </p>

            <form onSubmit={handleForgotSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-[9px] font-mono font-bold uppercase tracking-wider text-stone-500">
                  Client Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="e.g. collector@example.com"
                  value={recoveryEmail}
                  onChange={(e) => setRecoveryEmail(e.target.value)}
                  id="forgot-email-input"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-stone-200/80 bg-stone-50 text-stone-950 focus:outline-none focus:ring-1 focus:ring-brand-volt dark:border-brand-silver/10 dark:bg-brand-charcoal dark:text-brand-silver placeholder-stone-400"
                />
              </div>

              <div className="flex gap-2 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsForgotModalOpen(false)}
                  className="px-4 py-2 border border-stone-200 hover:bg-stone-50 dark:border-brand-silver/20 dark:hover:bg-brand-charcoal rounded-xl text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-brand-silver"
                  id="close-forgot-modal"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-brand-volt text-brand-charcoal text-[10px] font-bold uppercase tracking-wider rounded-xl hover:bg-white hover:text-brand-charcoal transition-colors"
                  id="submit-forgot-modal"
                >
                  Recover Code
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
