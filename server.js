
import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static("public"));

const ai = new GoogleGenAI({});

app.post("/api/chat", async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "Gemini API key is not configured on the server."
      });
    }

    const message = req.body?.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a message."
      });
    }

    const response = await ai.interactions.create({
      model: "gemini-2.5-flash",
      input: message.trim()
    });

    res.json({
      reply: response.output_text || "No response received."
    });

  } catch (error) {
    console.error("Gemini error:", error.message);
    res.status(500).json({
      error: "AI could not respond. Please try again."
    });
  }
});

app.listen(PORT, () => {
  console.log(`RARE AI server running on port ${PORT}`);
});
