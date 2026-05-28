/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Bot, Check, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Language } from "../types";

interface ChatMessage {
  role: "user" | "model";
  content: string;
}

interface AIChatBotProps {
  currentLang: Language;
}

export default function AIChatBot({ currentLang }: AIChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Initialize with greeting based on language preference
  useEffect(() => {
    const greetings: Record<Language, string> = {
      en: "Welcome to Aerové Labs Atelier. I am your 24/7 client service companion. How can I assist you with your luxury vehicle commission, solid-state EV powerplants, or custom CAD quotes today?",
      fr: "Bienvenue à l'Atelier Aerové Labs. Je suis votre conseiller client 24h/24. Comment puis-je vous guider dans votre commande de grand tourisme, de motorisation solide ou de devis personnalisé aujourd'hui ?",
      ar: "مرحباً بكم في إيروفي لابس أتيلييه. أنا مستشارك الرقمي الخاص على مدار 24 ساعة. كيف يمكنني مساعدتك في تصميم سيارتك الفارهة، حجز فتحات التصنيع، ወይም خدمات التخليص الجمركي وتوزيع العزم الذكي بالبر الإثيوبي (ETB) اليوم؟",
      am: "ወደ አውሮቬ ላብስ እንኳን በደህና መጡ። እኔ የ24/7 የደንበኞች አገልግሎት ረዳትዎ ነኝ። ዛሬ ስለ የቅንጦት ተሽከርካሪ ማዘዣ፣ ስለ ሶሊድ-ስቴት ባትሪዎች ወይም ስለ ብጁ ዋጋዎች በምን ልርዳዎት?"
    };

    setMessages([
      {
        role: "model",
        content: greetings[currentLang] || greetings.en
      }
    ]);
  }, [currentLang]);

  // Handle auto Scroll
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMsg = inputValue.trim();
    setInputValue("");
    setMessages((prev) => [...prev, { role: "user", content: userMsg }]);
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userMsg,
          history: messages
        })
      });

      if (!response.ok) {
        throw new Error("Server communication issue");
      }

      const data = await response.json();
      setMessages((prev) => [...prev, { role: "model", content: data.text }]);
    } catch (error) {
      console.error("Failed to query AI advisor:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: currentLang === "am"
            ? "ይቅርታ፣ ከአይሮቬ ረዳት ጋር መገናኘት አልተቻለም። እባክዎን የ GEMINI_API_KEY ሚስጥራዊ ቁልፍ መዋቀሩን እርግጠኛ ይሁኑ።"
            : "I apologize, our direct Atelier downlink is temporarily disconnected. Please ensure that the GEMINI_API_KEY environment variable is configured in the secrets menu."
        }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-55 font-sans select-none">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="mb-4 w-[360px] sm:w-[380px] h-[520px] rounded-3xl bg-white text-stone-900 dark:bg-brand-charcoal dark:text-brand-silver border border-stone-200/60 dark:border-brand-silver/15 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-brand-charcoal text-white dark:bg-brand-charcoal border-b border-brand-silver/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="https://i.ibb.co/7c357ZP/logo.jpg"
                  alt="Aerové Logo"
                  referrerPolicy="no-referrer"
                  className="h-8.5 w-8.5 object-contain rounded-lg"
                />
                <div>
                  <h4 className="text-sm font-bold tracking-tight uppercase text-white flex items-center gap-1">
                    <span>Atelier Assistant</span>
                    <Sparkles size={11} className="text-brand-volt animate-pulse" />
                  </h4>
                  <span className="text-[9px] uppercase tracking-widest font-mono text-brand-volt block font-bold leading-none mt-0.5">
                    ● 24/7 Live Advisor
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1 px-2.5 rounded-full bg-brand-charcoal hover:bg-brand-charcoal/80 text-stone-300 hover:text-brand-volt font-mono text-xs cursor-pointer border border-brand-silver/10 transition-colors"
                id="close-chat-widget"
              >
                CLOSE [ X ]
              </button>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-stone-50 dark:bg-brand-charcoal/40 scrollbar-thin scrollbar-thumb-stone-200 dark:scrollbar-thumb-brand-charcoal/85">
              {messages.map((msg, index) => {
                const isBot = msg.role === "model";
                return (
                  <div
                    key={index}
                    className={`flex ${isBot ? "justify-start" : "justify-end"} animate-fadeIn`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs sm:text-[13px] leading-relaxed shadow-sm ${
                        isBot
                          ? "bg-white text-stone-900 border border-stone-150 rounded-tl-none dark:bg-brand-charcoal dark:text-brand-silver dark:border-brand-silver/10"
                          : "bg-brand-charcoal text-white rounded-tr-none dark:bg-brand-volt dark:text-brand-charcoal dark:font-semibold"
                      }`}
                    >
                      {/* Formatted body */}
                      <p className="whitespace-pre-line font-light">{msg.content}</p>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex justify-start animate-pulse">
                  <div className="rounded-2xl px-4 py-3 bg-white border border-stone-200 dark:bg-brand-charcoal dark:border-brand-silver/10 rounded-tl-none text-xs text-stone-400 dark:text-brand-silver/50 flex items-center gap-1.5 font-mono">
                    <Bot size={13} className="animate-spin text-brand-volt" style={{ animationDuration: '3s' }} />
                    <span>Transmitting signal...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSendMessage}
              className="p-4.5 border-t border-stone-200/60 dark:border-brand-silver/10 bg-white dark:bg-brand-charcoal flex items-center gap-2"
              id="chat-widget-form"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={currentLang === "am" ? "መልዕክትዎን እዚህ ይጻፉ..." : "Inquire with Atelier Companion..."}
                className="flex-grow py-2.5 px-4 rounded-xl text-xs sm:text-sm border border-stone-200 bg-stone-50 text-stone-900 dark:border-brand-silver/15 dark:bg-brand-charcoal/80 dark:text-brand-silver focus:outline-none focus:ring-1 focus:ring-brand-volt focus:border-brand-volt placeholder-stone-400 dark:placeholder-stone-500"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isLoading}
                className="p-2.5 rounded-xl bg-brand-charcoal text-white dark:bg-brand-volt dark:text-brand-charcoal dark:hover:bg-white hover:bg-stone-900 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                id="sumbit-chat-message-btn"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="h-14 w-14 rounded-full bg-brand-charcoal text-white dark:bg-brand-volt dark:text-brand-charcoal flex items-center justify-center shadow-xl shadow-brand-volt/10 border border-brand-silver/10 dark:border-brand-charcoal/10 hover:border-brand-volt focus:outline-none focus:ring-2 focus:ring-brand-volt cursor-pointer relative"
        aria-label="Toggle AI Chat"
        id="toggle-chat-widget-btn"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={22} className="stroke-[2.5]" />
            </motion.div>
          ) : (
            <motion.div
              key="chat"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="relative"
            >
              <MessageSquare size={22} className="stroke-[2.5]" />
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#00E5FF] dark:bg-brand-charcoal border border-white dark:border-brand-volt animate-ping" />
              <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-[#00E5FF] dark:bg-brand-charcoal border border-white dark:border-brand-volt" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
