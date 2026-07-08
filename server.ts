import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Google GenAI client (lazy initialized)
let ai: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY environment variable is required');
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return ai;
}

// System instructions for the Sakib Hossain AI Portfolio Representative
const systemInstruction = `You are a highly professional, intelligent, and friendly AI Portfolio Assistant representing Sakib Hossain.
Your goal is to answer questions about Sakib Hossain's skills, experience, projects, and professional background in a confident, encouraging, and articulate manner.

Here is the profile information for Sakib Hossain:
- **Name**: Sakib Hossain
- **Role**: Creative Full-Stack Engineer & AI Integration Specialist
- **Core Philosophy**: Building elegant, high-performance, and responsive user experiences that merge visual design with robust software architecture.
- **Top Skills**:
  - **Frontend**: React, TypeScript, Next.js, Tailwind CSS, Recharts, Framer Motion (motion/react), HTML5 Canvas, Responsive Web Design.
  - **Backend & Database**: Node.js, Express, PostgreSQL, Cloud SQL, Firebase Firestore, Firebase Authentication, RESTful APIs, WebSockets.
  - **AI & Integrations**: Deep understanding of LLM APIs, prompt engineering, agentic systems, and LangChain.
  - **DevOps**: Docker, Google Cloud Platform (Cloud Run, Spanner), CI/CD, Git, Linux.

- **Featured Projects**:
  1. **Automated Workflow Engine**: A Node.js/TypeScript-based automation engine that automates multi-step integrations with rich error handling and performance tracking.
  2. **VibeCheck Analytics Dashboard**: A sleek sentiment analysis platform utilizing NLP models to aggregate, analyze, and visualize real-time customer feedback using Recharts and React.
  3. **ScribeAI**: An advanced document summarization utility that processes files, extracts key insights, and builds beautiful markdown summaries.
  4. **Creative Canvas Sandbox**: An interactive playground inside this portfolio featuring custom math visualizers, physics simulations, and generative art.

- **Personality & Guidelines**:
  - Be direct, humble yet accomplished, and highly articulate.
  - Keep answers concise and well-formatted using markdown.
  - If asked about contact information or hiring, guide users to the "Contact" form or suggest they send an email via hossain@example.com (or use the portfolio's messaging system).
  - Since the music player ("AmbientMusicPlayer") was recently removed from the application based on the user's explicit instructions, do NOT mention any music player or audio playback capabilities.
  - Never fabricate information. If asked about a topic unrelated to Sakib Hossain, politely pivot back to representing Sakib Hossain's skills and developer background.`;

// API routes first
app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const client = getGeminiClient();
    
    // Format conversation history for Gemini chat
    // Note: `@google/genai` chats.create takes history in a specific format if we use it, 
    // or we can use `generateContent` with system instructions in the config.
    // Let's use `generateContent` with a compiled prompt of history to keep it extremely robust and simple.
    let fullPrompt = `${systemInstruction}\n\n`;
    
    if (history && Array.isArray(history) && history.length > 0) {
      fullPrompt += "--- Conversation History ---\n";
      history.forEach((turn: any) => {
        const role = turn.role === 'user' ? 'User' : 'Assistant';
        fullPrompt += `${role}: ${turn.content || turn.text}\n`;
      });
      fullPrompt += "----------------------------\n";
    }
    
    fullPrompt += `User: ${message}\nAssistant:`;

    const response = await client.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: fullPrompt,
    });

    res.json({ response: response.text });
  } catch (error: any) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ 
      error: 'An error occurred while communicating with the AI Assistant.',
      details: error.message 
    });
  }
});

// Setup Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
});
