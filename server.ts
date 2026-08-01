import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

async function startServer() {
  const app = express();
  const PORT = 3000;

  // API routes FIRST
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  app.post("/api/curator", express.json(), async (req, res) => {
    const { userHistory } = req.body;
    try {
        const { GoogleGenAI } = await import("@google/genai");
        const ai = new GoogleGenAI({ 
          apiKey: process.env.GEMINI_API_KEY!,
          httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
        });
        const result = await ai.models.generateContent({
          model: "gemini-3.6-flash",
          contents: `Act as a museum curator. User history: ${JSON.stringify(userHistory)}. Suggest a next discovery for them in the style of Virasat.`
        });
        res.json({ suggestion: result.text });
    } catch (error) {
        res.status(500).json({ error: "Curator failed" });
    }
  });

  // Vite middleware for development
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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
