import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// Initialize Gemini SDK with telemetry header
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

// Endpoint for checking AI service status
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY),
  });
});

// Endpoint for analyzing user spoken audio against target Spanish text
app.post("/api/analyze-audio", async (req, res) => {
  try {
    const { audioBase64, mimeType, targetText, dialect } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.json({
        success: false,
        message: "Текст распознан правильно, но точная фонетическая оценка недоступна (ключ API не найден).",
      });
    }

    if (!audioBase64 || !targetText) {
      return res.status(400).json({
        error: "Missing audioBase64 or targetText",
      });
    }

    const dialectName = dialect === "es_la" ? "Латинская Америка" : "Испания (Кастильский)";

    const prompt = `
Ты — эксперт по испанской фонетике и преподаватель испанского языка для русскоговорящих студентов уровня A1.
Цель: Проанализировать аудиозапись пользователя, который пытается произнести испанский текст или слово.

Эталонное слово/фраза: "${targetText}"
Вариант произношения: ${dialectName} (для Испании C/Z произносится как глухой межзубный [θ], в Латинской Америке как [s]).

ВНИМАТЕЛЬНО ПРОСЛУШАЙ АУДИО.
Оцени аудиозапись объективно по следующим критериям для уровня A1:
1. Точность произношения (accuracyScore 0-100)
2. Правильность звуков (soundsScore 0-100)
3. Ударение (stressScore 0-100)
4. Плавность (fluencyScore 0-100)
5. Скорость (speedScore 0-100)
6. Общая оценка (overallGrade: "Отлично", "Хорошо", "Удовлетворительно", "Требуется тренировка")

Также подсвети слог/буквы слова с помощью массива элементов letterStatus, где каждый элемент содержит:
- text: часть/буква/слог слова
- status: "green" (правильно), "yellow" (небольшая ошибка), "red" (неправильный звук)

Напиши понятное объяснение ошибки НА РУССКОМ ЯЗЫКЕ (errorExplanation):
- Если всё отлично, похвали и отметь чистые звуки.
- Если есть ошибка (например, произнес J слишком мягко, или B/V не так, или R раскатисто в pero, или не поставил ударение), объясни с практическим советом простыми словами на русском!

Верни результат strictly в формате JSON.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: [
        {
          parts: [
            {
              inlineData: {
                data: audioBase64,
                mimeType: mimeType || "audio/webm",
              },
            },
            {
              text: prompt,
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            accuracyScore: { type: Type.NUMBER },
            soundsScore: { type: Type.NUMBER },
            stressScore: { type: Type.NUMBER },
            fluencyScore: { type: Type.NUMBER },
            speedScore: { type: Type.NUMBER },
            overallGrade: { type: Type.STRING },
            errorExplanation: { type: Type.STRING },
            recognizedText: { type: Type.STRING },
            letterHighlights: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  part: { type: Type.STRING },
                  status: { type: Type.STRING, description: "green, yellow, or red" },
                },
                required: ["part", "status"],
              },
            },
          },
          required: [
            "accuracyScore",
            "soundsScore",
            "stressScore",
            "fluencyScore",
            "speedScore",
            "overallGrade",
            "errorExplanation",
            "letterHighlights",
          ],
        },
      },
    });

    const jsonText = response.text || "{}";
    const data = JSON.parse(jsonText);

    res.json({
      success: true,
      data,
    });
  } catch (error: any) {
    console.error("Audio analysis error:", error);
    res.json({
      success: false,
      message: "Текст распознан правильно, но точная фонетическая оценка недоступна.",
      errorDetails: error.message,
    });
  }
});

// Endpoint for generating Gemini TTS if browser speech synthesis is unavailable or user wants authentic AI TTS
app.post("/api/tts", async (req, res) => {
  try {
    const { text, voice, speed } = req.body;
    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({ error: "Gemini API Key missing" });
    }

    const voiceName = voice || "Kore";
    const speedInstruction = speed === "slow" ? "Say clearly and very slowly in Spanish: " : "Say clearly in natural Spanish: ";

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [{ parts: [{ text: `${speedInstruction}${text}` }] }],
      config: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      res.json({ audioBase64: base64Audio, mimeType: "audio/pcm" });
    } else {
      res.status(500).json({ error: "No audio generated" });
    }
  } catch (err: any) {
    console.error("TTS generation error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Vite or static serving
async function startServer() {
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
    console.log(`Spanish Phonetics Server running on http://localhost:${PORT}`);
  });
}

startServer();
