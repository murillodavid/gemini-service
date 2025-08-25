import express from "express";
import { exec } from "child_process";

const app = express();
app.use(express.json());

// POST /ask -> Send prompt to Gemini CLI
app.post("/ask", (req, res) => {
  const prompt = req.body.prompt;

  if (!prompt) {
    return res.status(400).json({ error: "Prompt is required" });
  }

  exec(`npx @google/gemini-cli "${prompt}"`, { timeout: 60000 }, (err, stdout, stderr) => {
    if (err) {
      console.error("Gemini CLI Error:", stderr || err.message);
      return res.status(500).json({ error: stderr || "Gemini CLI failed" });
    }

    res.json({ response: stdout.trim() });
  });
});

// Health check endpoint for Railway
app.get("/", (_, res) => res.send("✅ Gemini CLI Service is running"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Gemini CLI Service running on port ${PORT}`);
});