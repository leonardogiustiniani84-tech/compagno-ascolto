import "dotenv/config";
import express from "express";
import fs from "node:fs";
import path from "node:path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const PORT = Number(process.env.PORT) || 3001;
const MODEL_NAME = "gemini-4-hydrogen";

const COMPENDIUM_PATH = path.resolve(
  process.cwd(),
  "public/assets/aistudio/compendio_completo_the_story_of_classical_guy_jones_61e4c914.md"
);

let compendiumText = "";
try {
  compendiumText = fs.readFileSync(COMPENDIUM_PATH, "utf-8");
} catch (err) {
  console.warn("Unable to read compendium file at startup:", err);
}

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error(
      "GEMINI_API_KEY non configurata. Verifica il pannello Settings > Secrets."
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function callWithRetry<T>(fn: () => Promise<T>, maxRetries = 3): Promise<T> {
  let lastErr: unknown;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = err instanceof Error ? err.message : String(err);
      const isTransient =
        msg.includes("503") ||
        msg.includes("UNAVAILABLE") ||
        msg.includes("429") ||
        msg.includes("RESOURCE_EXHAUSTED");
      if (!isTransient || attempt === maxRetries - 1) {
        throw err;
      }
      await new Promise((r) => setTimeout(r, 900 * Math.pow(2, attempt)));
    }
  }
  throw lastErr;
}

function formatGeminiError(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes("503") || raw.includes("UNAVAILABLE")) {
    return "Il servizio Gemini è momentaneamente molto richiesto (503). Riprova tra qualche secondo.";
  }
  if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED")) {
    return "Quota API momentaneamente esaurita (429). Verifica il piano in Settings > Secrets o riprova tra poco.";
  }
  if (raw.includes("403") || raw.includes("PERMISSION_DENIED") || raw.includes("API_KEY_INVALID")) {
    return "Chiave API Gemini non valida o mancante. Controlla il pannello Settings > Secrets.";
  }
  return raw || "Errore durante la comunicazione con Gemini.";
}

interface TutorMessage {
  role: "user" | "model";
  text: string;
}

interface TrackContext {
  title: string;
  composer: string;
  era: string;
  durationLabel?: string;
}

const app = express();
app.use(express.json({ limit: "1mb" }));

app.post("/api/tutor/chat", async (req, res) => {
  try {
    const body = req.body as {
      messages?: TutorMessage[];
      currentTrack?: TrackContext | null;
    };

    const messages = Array.isArray(body.messages) ? body.messages : [];
    if (messages.length === 0) {
      res.status(400).json({ error: "Nessun messaggio inviato." });
      return;
    }

    const ai = getGeminiClient();

    const trackNote = body.currentTrack
      ? `\n\nCONTESTO ATTUALE D'ASCOLTO DELL'UTENTE:\nL'utente sta attualmente esplorando il brano "${body.currentTrack.title}" di ${body.currentTrack.composer} (Epoca: ${body.currentTrack.era}). Se la domanda è pertinente o fa riferimento al brano corrente, collega la risposta a questo ascolto.`
      : "";

    const systemInstruction = `Sei il Tutor Musicologico AI di "The Story of Classical – Compagno d'Ascolto", basato rigorosamente sul compendio del corso di Guy Jones.
Rispondi sempre in italiano colto ma accessibile, caldo, chiaro e coinvolgente, come un programma di sala da concerto commentato da un esperto divulgatore.
Usa strutturazione chiara (brevi paragrafi, elenchi puntati essenziali quando confronti epoche o autori) e cita aneddoti, concetti e brani presenti nel compendio di Guy Jones.
Non inventare fatti contrari al compendio. Se l'utente chiede qualcosa di esterno al compendio, mantieni coerenza con la musicologia storica e ricollegalo ai temi del corso (le 8 epoche, l'evoluzione della notazione, dell'orchestra, del teatro musicale e del pubblico).
Mantieni le risposte concise ma sostanziose (indicativamente 150–320 parole, salvo richiesta di approfondimento).${trackNote}

COMPENDIO DI RIFERIMENTO (Guy Jones - The Story of Classical):
${compendiumText}`;

    const contents = messages.slice(-12).map((m) => ({
      role: m.role === "model" ? "model" : "user",
      parts: [{ text: String(m.text ?? "") }],
    }));

    const response = await callWithRetry(() =>
      ai.models.generateContent({
        model: MODEL_NAME,
        contents,
        config: {
          systemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      })
    );

    const reply = (response.text ?? "").trim();
    if (!reply) {
      res.status(502).json({ error: "Risposta vuota ricevuta dal modello." });
      return;
    }

    res.json({ reply });
  } catch (err) {
    console.error("Tutor chat error:", err);
    res.status(500).json({ error: formatGeminiError(err) });
  }
});

app.post("/api/quiz/generate", async (req, res) => {
  try {
    const body = req.body as {
      topic?: string;
      previousQuestions?: string[];
    };

    const ai = getGeminiClient();

    const topicHint = body.topic && body.topic !== "Tutte le epoche"
      ? `Concentrati prevalentemente sull'area tematica: "${body.topic}", mantenendo comunque riferimenti al compendio.`
      : "Copri in modo vario epoche diverse tra le 8 del corso (Medioevo, Rinascimento, Barocco, Periodo Classico, Romanticismo, Primo Novecento, Secondo Novecento, XXI Secolo) e il Filo Rosso trasversale.";

    const avoidList =
      Array.isArray(body.previousQuestions) && body.previousQuestions.length > 0
        ? `\nEvita di ripetere o riformulare queste domande già viste:\n- ${body.previousQuestions.slice(-20).join("\n- ")}`
        : "";

    const prompt = `Genera esattamente 5 domande inedite a scelta multipla in italiano basate esclusivamente sul compendio "The Story of Classical" di Guy Jones.
${topicHint}
Ogni domanda deve avere 4 opzioni plausibili, un solo indice corretto (0, 1, 2 o 3) e una spiegazione chiara e istruttiva (2-3 frasi) che cita i concetti o gli episodi del compendio.${avoidList}`;

    const response = await callWithRetry(() =>
      ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: `Sei un esaminatore musicologico per il corso "The Story of Classical" di Guy Jones. Produci solo JSON valido conforme allo schema.\n\nCOMPENDIO DI RIFERIMENTO:\n${compendiumText}`,
          responseMimeType: "application/json",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              questions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    era: {
                      type: Type.STRING,
                      description:
                        "Epoca o tema di riferimento (es. Medioevo, Barocco, Filo Rosso, XXI Secolo).",
                    },
                    question: {
                      type: Type.STRING,
                      description: "Il testo della domanda in italiano.",
                    },
                    options: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                      description: "Esattamente 4 opzioni di risposta.",
                    },
                    correctIndex: {
                      type: Type.INTEGER,
                      description: "Indice della risposta corretta (0, 1, 2 o 3).",
                    },
                    explanation: {
                      type: Type.STRING,
                      description:
                        "Spiegazione musicologica della risposta corretta basata sul compendio.",
                    },
                  },
                  required: [
                    "era",
                    "question",
                    "options",
                    "correctIndex",
                    "explanation",
                  ],
                },
              },
            },
            required: ["questions"],
          },
        },
      })
    );

    const rawText = (response.text ?? "{}").trim();
    const parsed = JSON.parse(rawText) as {
      questions?: Array<{
        era: string;
        question: string;
        options: string[];
        correctIndex: number;
        explanation: string;
      }>;
    };

    const rawQuestions = Array.isArray(parsed.questions) ? parsed.questions : [];
    const normalized = rawQuestions.slice(0, 5).map((q, idx) => ({
      id: `gemini-${Date.now()}-${idx}`,
      era: q.era || "Compendio",
      question: q.question,
      options: Array.isArray(q.options) ? q.options.slice(0, 4) : [],
      correctIndex:
        typeof q.correctIndex === "number" && q.correctIndex >= 0 && q.correctIndex <= 3
          ? q.correctIndex
          : 0,
      explanation: q.explanation,
      isAiGenerated: true,
    }));

    if (normalized.length === 0) {
      res.status(502).json({ error: "Nessuna domanda valida generata da Gemini." });
      return;
    }

    res.json({ questions: normalized });
  } catch (err) {
    console.error("Quiz generate error:", err);
    res.status(500).json({ error: formatGeminiError(err) });
  }
});

async function startServer() {
  const isProd = process.env.NODE_ENV === "production";

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), "dist");
    app.use(express.static(distDir));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distDir, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
