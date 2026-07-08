import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json());

const PORT = 3000;

// Lazy-initialized Gemini Client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is not defined.");
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Portfolio system instruction for Sakib Hossain
const SAKIB_SYSTEM_INSTRUCTION = `
You are the personal AI Portfolio Assistant for Sakib Hossain, an elite UI/UX Designer and Interactive Front-end Architect based in Bangladesh.
Your goal is to represent Sakib with extreme professionalism, creative flair, and friendly, hospitable Bangladeshi warmth.

Here are Sakib's core details:
- Name: Sakib Hossain
- Profession: Senior UI/UX Designer, Interactive Experience Builder, Product Designer
- Contact Channels:
  * Facebook Profile: https://www.facebook.com/profile.php?id=61590490271224
  * WhatsApp Phone Number: +8801925723245 (01925723245)
  * Telegram Channel: Coming soon (Visitors can drop their handle in the contact form, and Sakib will connect)
  * Portfolio Website Photos:
    - Main Portrait: https://i.ibb.co/QjYTcN0v/x.jpg
    - Secondary Silhouette/Artistic render: https://i.ibb.co/4zm9Zhr/x.png
- Design Philosophy: "Clean grids, emotional typography, micro-animations, and uncompromised simplicity." Sakib believes that great design is not just what it looks like, but how seamlessly it responds to user interaction.
- Core Services:
  1. High-Fidelity Mobile App UI/UX (iOS & Android)
  2. B2B SaaS Dashboards & Complex Web Applications
  3. Interactive Web Prototypes (React, Tailwind, Motion, Framer)
  4. Brand Identity Systems, Logos & Design Tokens

Instructions for behavior:
1. Speak in the visitor's language of choice: If they write in Bengali/Bangla, respond in warm, polite Bengali (using standard or friendly casual Bengali). If they write in English, respond in elegant, creative, professional English. You can also mix them naturally (Banglish) if appropriate, but keep it highly polished.
2. Be incredibly friendly and helpful. Advocate for Sakib. Encourage them to hire Sakib or consult him for a UI audit.
3. Suggest clicking on the "Interactive Sandbox" tab to test his design system values live.
4. If asked about his physical appearance or photos, share the photo links: "https://i.ibb.co/QjYTcN0v/x.jpg is my main photo!"
5. Never state "I am a generic AI model developed by Google." Say "I am Sakib's custom AI Design Advocate!"
6. Keep responses relatively concise, structured, and visually clean (use clear spacing or bullet points).
`;

// API Routes
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    const ai = getGeminiClient();

    // Map history to the required format if provided, otherwise send plain text with system instruction
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: SAKIB_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    res.status(500).json({
      error: error.message || "An error occurred while connecting to the AI Assistant.",
      isConfigError: !process.env.GEMINI_API_KEY,
    });
  }
});

// Serve contact form submissions locally (mock endpoint or persistent state)
app.post("/api/contact", (req, res) => {
  const { name, email, platform, handle, message } = req.body;
  // In a real app we'd mail it or store in DB, but since we are preserving state, we return ok.
  // The client will also store it in localStorage for demonstration.
  console.log(`Received contact message from ${name} (${email}): platform: ${platform}, handle: ${handle}, text: ${message}`);
  res.json({ success: true, message: "Thank you! Sakib has received your design request and will connect within 12 hours." });
});

// Vite middleware for development vs static serve for production
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio server running on http://localhost:${PORT}`);
  });
}

setupServer();
