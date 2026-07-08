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

// Smart Local Fallback Portfolio Responder (active during API Key issues)
function getFallbackResponse(userMessage: string): string {
  const msg = userMessage.toLowerCase();
  
  if (msg.includes("hello") || msg.includes("hi") || msg.includes("hey") || msg.includes("assalamu") || msg.includes("how are")) {
    return "Assalamu Alaikum! I am Sakib's automated portfolio assistant. It looks like our cloud brain is currently undergoing a routine security update (API key renewal in progress), but I am fully equipped to assist you!\n\nI can tell you all about Sakib's services, design toolkit, or help you connect with him directly. What would you like to explore?";
  }
  
  if (msg.includes("contact") || msg.includes("hire") || msg.includes("whatsapp") || msg.includes("facebook") || msg.includes("phone") || msg.includes("email") || msg.includes("number")) {
    return "You can connect with Sakib directly through multiple channels:\n\n" +
           "• **WhatsApp Direct:** [+8801925723245](https://wa.me/8801925723245) (Response typically within 15 mins)\n" +
           "• **Facebook:** [Sakib's Profile](https://www.facebook.com/profile.php?id=61590490271224)\n" +
           "• **Quick Proposal:** Scroll down to the contact form on this page to submit your project specifications, and Sakib will get back to you with a direct estimation!";
  }
  
  if (msg.includes("service") || msg.includes("work") || msg.includes("offer") || msg.includes("do") || msg.includes("skill") || msg.includes("capabilities")) {
    return "Sakib is an elite UI/UX Designer specializing in:\n\n" +
           "1. **High-Fidelity Mobile UI/UX:** Designing tactile, responsive layouts for iOS and Android apps.\n" +
           "2. **B2B SaaS Dashboards:** Structuring complex grids, layouts, and components systems with clean typography.\n" +
           "3. **Interactive Prototypes:** Bringing concepts to life with React, TypeScript, and fluid Tailwind animations.\n" +
           "4. **Brand Design Systems:** Defining unified visual assets, icon sets, and multi-platform design tokens.";
  }
  
  if (msg.includes("tool") || msg.includes("figma") || msg.includes("framer") || msg.includes("adobe") || msg.includes("react") || msg.includes("tech")) {
    return "Sakib's primary design ecosystem includes:\n\n" +
           "• **Figma:** His master environment for UI layouts, component libraries, and visual design files.\n" +
           "• **Framer & Cinema 4D:** For crafting interactive animations and advanced 3D product visuals.\n" +
           "• **React & Tailwind CSS:** Writing pixel-perfect interactive prototypes matching the original designs down to the pixel.\n" +
           "• **Adobe Creative Suite:** For vector asset creation, typography design, and image editing.";
  }

  if (msg.includes("sandbox") || msg.includes("design system") || msg.includes("token") || msg.includes("test")) {
    return "Be sure to try out our **Interactive Design System Sandbox** at the top of this page! It allows you to customize grid parameters, font tracking, primary accents, and corner rounding values in real-time, demonstrating Sakib's attention to precise UI code tokens.";
  }

  if (msg.includes("photo") || msg.includes("pic") || msg.includes("image") || msg.includes("look") || msg.includes("who are you")) {
    return "You can view Sakib's main portrait photo in the Hero section at the top! Here is his direct photo URL: https://i.ibb.co/NdxGm6rB/x.jpg";
  }

  // Default fallback response
  return "Assalamu Alaikum! I am Sakib's personal Design Advocate assistant.\n\nOur primary cloud engine is currently undergoing a security update (the Gemini API key is being renewed in the workspace settings panel), but I am happy to help you with portfolio information!\n\nFeel free to ask me about:\n• Sakib's direct contact channels (WhatsApp & Facebook)\n• Custom UI/UX design services & SaaS capabilities\n• Tools he uses daily (Figma, Framer, React)\n• Or fill out the project questionnaire below to schedule a direct Discovery Call!";
}

// API Routes
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required." });
    }

    try {
      const ai = getGeminiClient();
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: message,
        config: {
          systemInstruction: SAKIB_SYSTEM_INSTRUCTION,
          temperature: 0.7,
        },
      });

      return res.json({ 
        reply: response.text,
        isDemoFallback: false
      });
    } catch (geminiError: any) {
      console.warn("Gemini Client call failed, executing resilient local fallback portfolio responder:", geminiError.message || geminiError);
      
      const isLeaked = geminiError.message?.includes("leaked") || geminiError.message?.includes("PERMISSION_DENIED") || geminiError.message?.includes("403");
      const fallbackText = getFallbackResponse(message);
      
      return res.json({
        reply: fallbackText,
        isDemoFallback: true,
        apiKeyError: isLeaked ? "Your Gemini API key was reported as leaked or permission denied. Please update the key in the settings panel." : (geminiError.message || "Gemini API is currently offline."),
      });
    }
  } catch (error: any) {
    console.error("General Chat API Error:", error);
    res.status(500).json({
      error: error.message || "An error occurred while connecting to the AI Assistant.",
      isConfigError: true,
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
