/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Use JSON parsing middleware
  app.use(express.json());

  // API 24/7 AI Customer Concierge Chatbot Endpoint
  app.post("/api/chat", async (req, res) => {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        console.warn("GEMINI_API_KEY is not defined. Running chatbot in fallback premium mock mode.");
        
        // Smart luxury-themed offline mock interactions
        const mockResponses = [
          "Thank you for contacting the Aerové Labs Atelier Group. To unlock our fully conversational live customer advisor powered by Google Gemini, please configure the GEMINI_API_KEY inside the Settings > Secrets directory. As a bespoke atelier, we curate exactly 36 limited vehicle commission builds annually.",
          "Our commissions start at 75,000,000 ETB for our active lifestyle performance SUV-e, and extend up to 160,000,000 ETB for our ultra-luxury gold-plated Phantom Sovereign. May I assist in directing you to our secured escrows or our logistics group?",
          "Each Aerové vehicle features an advanced solid-state powerplant core, quad dual-induction motors, and a hand-crafted vegan bamboo silk cabin. If you are preparing a quote, our online form will synchronize your selected fleet choices.",
          "Your logistics or delivery inquiry has been received. Our Addis Ababa syndicate directly oversees international customs coordination, secure shipping container transport, and turn-key duty clearance.",
          "ውድ ደንበኛችን፥ እንኳን ወደ አውሮቬ ላብስ በሰላም መጡ። እኛ በአመት 36 ምርጥ የቅንጦት መኪናዎችን ብቻ ነው የምናመርተው። ጥያቄ ካሎት እባክዎን ይጠይቁኝ!"
        ];
        
        let reply = mockResponses[0];
        const lower = message.toLowerCase();
        if (lower.includes("price") || lower.includes("cost") || lower.includes("how much") || lower.includes("birr") || lower.includes("etb")) {
          reply = mockResponses[1];
        } else if (lower.includes("model") || lower.includes("car") || lower.includes("vehicle") || lower.includes("specs") || lower.includes("elixir") || lower.includes("aether")) {
          reply = mockResponses[2];
        } else if (lower.includes("shipping") || lower.includes("delivery") || lower.includes("customs") || lower.includes("addis")) {
          reply = mockResponses[3];
        } else if (lower.includes("ሰላም") || lower.includes("አማርኛ") || lower.includes("ሀበሻ") || lower.includes("ብር")) {
          reply = mockResponses[4];
        }
        return res.json({ text: reply });
      }

      // Initialize Google GenAI Client with proper User-Agent header
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const systemInstruction = `You are "Aerové Atelier AI Companion", a sophisticated 24/7 hyper-luxury concierge and customer service advisor for Aerové Labs.
Our values: "Engineering Motion. Defining Tomorrow."
We build exactly 36 bespoke vehicles per year, priced from 75M ETB up to 160M ETB (quoted in Ethiopian Birr).
Our active models of the fleet are:
1. Aerové Elixir Hyper-GT (145M ETB, Solid-state battery, Quad-motor grand tourer)
2. Aerové Aether Roadster (128M ETB, Open-air active-acoustic roadster)
3. Aerové Apex Coupe (92M ETB, lightweight track-weapon,street-legal)
4. Aerové Horizon SUV-e (75M ETB, dual-active motors lifestyle utility)
5. Aerové Phantom Sovereign (160M ETB, 2000 HP electric core, gold-plated saloon)
Our logistics syndicate in Addis Ababa handles duty clearance, secure container shipping, and escrow accounts directly.
Provide elite, highly polished, helpful, and polite replies using premium vocabulary.
You must speak in English, French, Arabic, or Amharic (አማርኛ) depending on the customer's query language!
Keep responses concise, conversational, informative, and formatted cleanly with markdown.`;

      // Map chat history safely
      const formattedHistory = (history || []).map((msg: any) => ({
        role: msg.role === "user" ? "user" : "model",
        parts: [{ text: msg.content }]
      }));

      const contents = [
        ...formattedHistory,
        { role: "user", parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents,
        config: {
          systemInstruction,
          temperature: 0.65,
        }
      });

      res.json({ text: response.text });
    } catch (err: any) {
      console.error("Gemini API server side failure:", err);
      res.status(500).json({ error: "Aerové Atelier encountered an error generating the AI response: " + err.message });
    }
  });

  // Serve with Vite middleware during development, static files in production
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Aerové Server online on port ${PORT}`);
  });
}

startServer();
