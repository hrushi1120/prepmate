require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { GoogleGenAI } = require("@google/genai");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.get("/", (req, res) => res.send("PrepMate API is running"));

app.post("/api/question", async (req, res) => {
  try {
    const { role } = req.body;
    const response = await ai.models.generateContent({
     
      model: "gemini-3.5-flash-lite",
      contents: `You are an interviewer. Ask ONE interview question for a ${role} fresher. Return only the question.`,
    });
    res.json({ question: response.text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.post("/api/feedback", async (req, res) => {
  try {
    const { role, question, answer } = req.body;
    if (!question || !answer) {
      return res.status(400).json({ error: "question and answer are required" });
    }

    const prompt = `You are a strict but kind interviewer for a ${role} fresher role.
Question: ${question}
Candidate's answer: ${answer}

Return JSON with exactly these keys:
{"score": a number from 1 to 10, "strength": "one short sentence", "improvement": "one short sentence", "better_answer": "a model answer in 2-3 sentences"}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: prompt,
      config: { responseMimeType: "application/json" },
    });

    res.json(JSON.parse(response.text));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));