import { useEffect, useRef, useState } from "react";
import { AlertCircle, Music, RotateCcw, Send, Sparkles } from "lucide-react";
import type { ChatMessage, TrackItem } from "../data/types.ts";

interface TutorViewProps {
  currentTrack: TrackItem;
  pendingPrompt: string | null;
  onConsumePendingPrompt: () => void;
}

const PRESET_QUESTIONS = [
  "Confronta il Barocco di Bach con il Classico di Mozart",
  "Cos'è davvero la musica d'arte occidentale?",
  "Spiegami la Guerra dei Romantici",
  "Come cambia il ruolo del pubblico dal Medioevo a oggi?",
];

function FormattedProse({ text }: { text: string }) {
  const blocks = text.split(/\n{2,}/);

  const renderInline = (line: string) => {
    const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return parts.map((part, idx) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong
            key={idx}
            className="font-semibold text-[#1C1917] dark:text-[#F5F5F0]"
          >
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith("*") && part.endsWith("*")) {
        return (
          <em key={idx} className="italic">
            {part.slice(1, -1)}
          </em>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div className="space-y-3 text-sm leading-relaxed">
      {blocks.map((block, bIdx) => {
        const lines = block.split("\n").filter((l) => l.trim().length > 0);
        const isList = lines.every(
          (l) => l.trim().startsWith("- ") || l.trim().startsWith("* ") || /^\d+\./.test(l.trim())
        );

        if (isList) {
          return (
            <ul key={bIdx} className="space-y-1.5 pl-4">
              {lines.map((line, lIdx) => {
                const cleaned = line.trim().replace(/^([-*]|\d+\.)\s+/, "");
                return (
                  <li key={lIdx} className="flex gap-2">
                    <span
                      aria-hidden="true"
                      className="text-[#8C6D1F] dark:text-[#D4AF37]"
                    >
                      ·
                    </span>
                    <span>{renderInline(cleaned)}</span>
                  </li>
                );
              })}
            </ul>
          );
        }

        return (
          <p key={bIdx}>
            {lines.map((line, lIdx) => (
              <span key={lIdx}>
                {lIdx > 0 && <br />}
                {renderInline(line.replace(/^#+\s*/, ""))}
              </span>
            ))}
          </p>
        );
      })}
    </div>
  );
}

export function TutorView({
  currentTrack,
  pendingPrompt,
  onConsumePendingPrompt,
}: TutorViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome-msg",
      role: "model",
      text: "Benvenuto nella sala di studio di **The Story of Classical**. Sono il tuo Tutor Musicologico addestrato sul compendio di Guy Jones.\n\nPuoi pormi domande sulle 8 epoche storiche, sui compositori, sugli strumenti o sul brano che stai ascoltando ora, oppure scegliere uno dei temi rapidi qui sopra.",
    },
  ]);
  const [input, setInput] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [includeTrackContext, setIncludeTrackContext] = useState<boolean>(true);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const sendMessage = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/tutor/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: nextHistory
            .filter((m) => m.id !== "welcome-msg")
            .map((m) => ({ role: m.role, text: m.text })),
          currentTrack: includeTrackContext
            ? {
                title: `${currentTrack.title} (${currentTrack.excerpt})`,
                composer: currentTrack.composer,
                era: currentTrack.eraLabel,
                durationLabel: currentTrack.durationLabel,
              }
            : null,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || "Impossibile ottenere una risposta dal Tutor AI."
        );
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `model-${Date.now()}`,
          role: "model",
          text: data.reply!,
        },
      ]);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Errore di connessione con il Tutor AI.";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (pendingPrompt) {
      const promptToSend = pendingPrompt;
      onConsumePendingPrompt();
      void sendMessage(promptToSend);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt]);

  const handleResetChat = () => {
    setMessages([
      {
        id: "welcome-msg",
        role: "model",
        text: "Conversazione azzerata. Chiedimi qualsiasi approfondimento su *The Story of Classical* di Guy Jones o sul brano selezionato nella Guida all'Ascolto.",
      },
    ]);
    setErrorMsg(null);
  };

  return (
    <section className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-3 border-b border-stone-900/10 pb-5 md:flex-row md:items-end md:justify-between dark:border-[#F5F5F0]/10">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
            Consulente Musicologico · Gemini AI
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F5F5F0]">
            Tutor Musicologico AI
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIncludeTrackContext((v) => !v)}
            className={`min-h-[38px] cursor-pointer inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
              includeTrackContext
                ? "border-[#8C6D1F]/50 bg-[#FAF8F5] text-[#8C6D1F] dark:border-[#D4AF37]/50 dark:bg-[#161920] dark:text-[#D4AF37]"
                : "border-stone-900/15 bg-transparent text-[#57534E] dark:border-[#F5F5F0]/15 dark:text-[#A8A89E]"
            }`}
          >
            <Music className="h-3.5 w-3.5" />
            <span className="max-w-[240px] truncate">
              Contesto: {currentTrack.composer}
            </span>
          </button>

          <button
            type="button"
            onClick={handleResetChat}
            className="min-h-[38px] cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-stone-900/15 px-3 py-1.5 text-xs font-medium text-[#57534E] transition-colors hover:text-[#1C1917] dark:border-[#F5F5F0]/15 dark:text-[#A8A89E] dark:hover:text-[#F5F5F0]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Nuova chat</span>
          </button>
        </div>
      </div>

      {/* 4 Preset Questions */}
      <div className="mb-5">
        <p className="mb-2.5 text-xs font-medium text-[#57534E] dark:text-[#A8A89E]">
          Domande rapide dal corso:
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {PRESET_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              disabled={isLoading}
              onClick={() => void sendMessage(q)}
              className="min-h-[42px] cursor-pointer rounded-xl border border-stone-900/12 bg-[#F2EDE4]/70 px-4 py-2.5 text-left text-xs font-medium text-[#1C1917] transition-colors hover:border-[#8C6D1F] hover:bg-[#FAF8F5] disabled:opacity-50 dark:border-[#F5F5F0]/12 dark:bg-[#161920] dark:text-[#F5F5F0] dark:hover:border-[#D4AF37] dark:hover:bg-[#1C2029]"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Thread Container */}
      <div className="flex flex-col overflow-hidden rounded-xl border border-stone-900/12 bg-[#F2EDE4]/45 dark:border-[#F5F5F0]/12 dark:bg-[#161920]">
        <div className="h-[460px] space-y-5 overflow-y-auto p-5 sm:p-6 program-scroll">
          {messages.map((msg) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  isUser ? "items-end" : "items-start"
                }`}
              >
                <span className="mb-1 text-[11px] font-medium text-[#57534E] dark:text-[#A8A89E]">
                  {isUser ? "Tu" : "Tutor Musicologico"}
                </span>
                <div
                  className={`max-w-[85%] rounded-xl px-4 py-3.5 ${
                    isUser
                      ? "bg-[#1C1917] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0F1115]"
                      : "border border-stone-900/10 bg-[#FAF8F5] text-[#1C1917] dark:border-[#F5F5F0]/10 dark:bg-[#0F1115] dark:text-[#E5E5DF]"
                  }`}
                >
                  {isUser ? (
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                  ) : (
                    <FormattedProse text={msg.text} />
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex flex-col items-start">
              <span className="mb-1 text-[11px] font-medium text-[#8C6D1F] dark:text-[#D4AF37]">
                Tutor Musicologico
              </span>
              <div className="inline-flex items-center gap-2 rounded-xl border border-stone-900/10 bg-[#FAF8F5] px-4 py-3 text-xs text-[#57534E] dark:border-[#F5F5F0]/10 dark:bg-[#0F1115] dark:text-[#A8A89E]">
                <Sparkles className="h-3.5 w-3.5 animate-spin text-[#8C6D1F] dark:text-[#D4AF37]" />
                <span>Consultazione del compendio di Guy Jones in corso…</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-700 dark:text-red-300"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-medium">Errore nella risposta AI</p>
                <p className="mt-0.5 opacity-90">{errorMsg}</p>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void sendMessage(input);
          }}
          className="flex items-center gap-2.5 border-t border-stone-900/10 bg-[#FAF8F5] p-3.5 sm:px-5 dark:border-[#F5F5F0]/10 dark:bg-[#0F1115]"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Chiedi qualcosa sul corso o su ${currentTrack.composer}...`}
            disabled={isLoading}
            className="min-h-[42px] flex-1 rounded-lg border border-stone-900/15 bg-[#F2EDE4]/60 px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#57534E]/70 dark:border-[#F5F5F0]/15 dark:bg-[#161920] dark:text-[#F5F5F0] dark:placeholder:text-[#A8A89E]/70"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-[#D4AF37] dark:text-[#0F1115]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Invia</span>
          </button>
        </form>
      </div>
    </section>
  );
}
