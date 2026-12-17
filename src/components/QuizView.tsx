import { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { BASE_QUIZ_QUESTIONS } from "../data/quizData.ts";
import type { QuizQuestion } from "../data/types.ts";

const QUIZ_TOPICS = [
  "Tutte le epoche",
  "Medioevo & Rinascimento",
  "Barocco & Periodo Classico",
  "Romanticismo",
  "Primo & Secondo Novecento",
  "XXI Secolo & Filo Rosso",
];

export function QuizView() {
  const [questions, setQuestions] = useState<QuizQuestion[]>(BASE_QUIZ_QUESTIONS);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>(
    {}
  );
  const [selectedTopic, setSelectedTopic] = useState<string>(QUIZ_TOPICS[0]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showSummary, setShowSummary] = useState<boolean>(false);

  const currentQuestion = questions[currentIndex] ?? questions[0];
  const chosenOption = selectedAnswers[currentQuestion.id];
  const hasAnsweredCurrent = chosenOption !== undefined;

  const totalAnswered = Object.keys(selectedAnswers).length;
  const totalCorrect = questions.reduce((acc, q) => {
    const ans = selectedAnswers[q.id];
    return ans === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionIndex,
    }));
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((i) => i + 1);
    } else {
      setShowSummary(true);
    }
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
    setCurrentIndex(0);
    setShowSummary(false);
    setErrorMsg(null);
  };

  const handleGenerateWithGemini = async () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setErrorMsg(null);

    try {
      const response = await fetch("/api/quiz/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: selectedTopic,
          previousQuestions: questions.map((q) => q.question),
        }),
      });

      const data = (await response.json()) as {
        questions?: QuizQuestion[];
        error?: string;
      };

      if (!response.ok || !data.questions || data.questions.length === 0) {
        throw new Error(
          data.error || "Impossibile generare nuove domande con Gemini."
        );
      }

      const startIdx = questions.length;
      setQuestions((prev) => [...prev, ...data.questions!]);
      setCurrentIndex(startIdx);
      setShowSummary(false);
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : "Errore durante la generazione delle domande.";
      setErrorMsg(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="mx-auto max-w-[960px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 border-b border-stone-900/10 pb-5 md:flex-row md:items-end md:justify-between dark:border-[#F5F5F0]/10">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
            Verifica Interattiva · Compendio & Gemini AI
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F5F5F0]">
            Quiz Dinamico AI
          </h1>
        </div>

        {/* Score & Progress Readout */}
        <div className="flex items-center gap-4 text-xs font-medium text-[#57534E] dark:text-[#A8A89E]">
          <span className="font-mono tabular-nums">
            Domanda {currentIndex + 1} / {questions.length}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums text-[#8C6D1F] dark:text-[#D4AF37]">
            Punteggio: {totalCorrect} / {totalAnswered}
          </span>
        </div>
      </div>

      {/* Gemini Question Generator Bar */}
      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-stone-900/12 bg-[#F2EDE4]/70 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-[#F5F5F0]/12 dark:bg-[#161920]">
        <div className="flex flex-wrap items-center gap-2.5">
          <label
            htmlFor="quiz-topic-select"
            className="text-xs font-medium text-[#57534E] dark:text-[#A8A89E]"
          >
            Focus tematico AI:
          </label>
          <select
            id="quiz-topic-select"
            value={selectedTopic}
            onChange={(e) => setSelectedTopic(e.target.value)}
            className="min-h-[38px] cursor-pointer rounded-lg border border-stone-900/15 bg-[#FAF8F5] px-3 py-1.5 text-xs font-medium text-[#1C1917] dark:border-[#F5F5F0]/15 dark:bg-[#0F1115] dark:text-[#F5F5F0]"
          >
            {QUIZ_TOPICS.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleResetQuiz}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-stone-900/15 px-3.5 py-2 text-xs font-medium text-[#57534E] transition-colors hover:text-[#1C1917] dark:border-[#F5F5F0]/15 dark:text-[#A8A89E] dark:hover:text-[#F5F5F0]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Ricomincia</span>
          </button>

          <button
            type="button"
            disabled={isGenerating}
            onClick={() => void handleGenerateWithGemini()}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-[#D4AF37] dark:text-[#0F1115]"
          >
            <Sparkles
              className={`h-3.5 w-3.5 ${isGenerating ? "animate-spin" : ""}`}
            />
            <span>
              {isGenerating
                ? "Generazione di 5 domande…"
                : "Genera Nuove Domande con Gemini"}
            </span>
          </button>
        </div>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-xs text-red-700 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div>
            <p className="font-medium">Errore di generazione Gemini</p>
            <p className="mt-0.5 opacity-90">{errorMsg}</p>
          </div>
        </div>
      )}

      {/* Question Index Strip */}
      <div className="mb-5 flex flex-wrap gap-1.5">
        {questions.map((q, idx) => {
          const ans = selectedAnswers[q.id];
          const isCurrent = !showSummary && idx === currentIndex;
          const isAnswered = ans !== undefined;
          const isCorrect = isAnswered && ans === q.correctIndex;

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => {
                setShowSummary(false);
                setCurrentIndex(idx);
              }}
              aria-label={`Vai alla domanda ${idx + 1}`}
              className={`h-8 min-w-[32px] cursor-pointer rounded-md border px-2 font-mono text-xs tabular-nums transition-colors ${
                isCurrent
                  ? "border-[#8C6D1F] bg-[#8C6D1F] font-semibold text-[#FAF8F5] dark:border-[#D4AF37] dark:bg-[#D4AF37] dark:text-[#0F1115]"
                  : isAnswered
                  ? isCorrect
                    ? "border-emerald-600/40 bg-emerald-600/15 text-emerald-700 dark:text-emerald-300"
                    : "border-red-500/40 bg-red-500/15 text-red-700 dark:text-red-300"
                  : "border-stone-900/15 bg-[#F2EDE4]/60 text-[#57534E] hover:border-[#8C6D1F]/50 dark:border-[#F5F5F0]/15 dark:bg-[#161920] dark:text-[#A8A89E]"
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
      </div>

      {/* Main Quiz Card or Summary View */}
      {showSummary ? (
        <div className="rounded-xl border border-stone-900/12 bg-[#F2EDE4]/60 p-6 sm:p-8 dark:border-[#F5F5F0]/12 dark:bg-[#161920]">
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
            Esito Finale del Percorso
          </p>
          <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1C1917] dark:text-[#F5F5F0]">
            Hai risposto correttamente a {totalCorrect} domande su{" "}
            {questions.length}
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#57534E] dark:text-[#A8A89E]">
            {totalCorrect === questions.length
              ? "Padronanza esemplare del compendio di Guy Jones: dall'Ars Nova fino all'Indie Classical del XXI secolo."
              : totalCorrect >= Math.ceil(questions.length * 0.7)
              ? "Ottimo risultato! Riconosci con sicurezza le svolte linguistiche e gli aneddoti delle 8 epoche."
              : "Un buon punto di partenza: puoi ripassare le schede nella sezione Epoche & Filo Rosso o generare nuove domande mirate con Gemini."}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              disabled={isGenerating}
              onClick={() => void handleGenerateWithGemini()}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-[#FAF8F5] transition-opacity hover:opacity-90 disabled:opacity-50 dark:bg-[#D4AF37] dark:text-[#0F1115]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Genera altre 5 domande inedite</span>
            </button>
            <button
              type="button"
              onClick={handleResetQuiz}
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-lg border border-stone-900/15 px-5 py-2.5 text-xs font-medium text-[#1C1917] dark:border-[#F5F5F0]/15 dark:text-[#F5F5F0]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Ripeti dall'inizio</span>
            </button>
          </div>
        </div>
      ) : (
        <article className="rounded-xl border border-stone-900/12 bg-[#F2EDE4]/55 p-6 sm:p-8 dark:border-[#F5F5F0]/12 dark:bg-[#161920]">
          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C6D1F] dark:text-[#D4AF37]">
            <span>{currentQuestion.era}</span>
            {currentQuestion.isAiGenerated && (
              <>
                <span aria-hidden="true">·</span>
                <span>Generata con Gemini</span>
              </>
            )}
          </div>

          <h2 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#1C1917] sm:text-2xl dark:text-[#F5F5F0]">
            {currentQuestion.question}
          </h2>

          {/* 4 Options */}
          <div className="mt-6 space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const isChosen = chosenOption === idx;
              const isCorrectOption = idx === currentQuestion.correctIndex;

              let stateStyle =
                "border-stone-900/12 bg-[#FAF8F5] text-[#1C1917] hover:border-[#8C6D1F] dark:border-[#F5F5F0]/12 dark:bg-[#0F1115] dark:text-[#F5F5F0] dark:hover:border-[#D4AF37]";

              if (hasAnsweredCurrent) {
                if (isCorrectOption) {
                  stateStyle =
                    "border-emerald-600/60 bg-emerald-600/10 text-[#1C1917] dark:border-emerald-400/50 dark:bg-emerald-500/15 dark:text-[#F5F5F0]";
                } else if (isChosen) {
                  stateStyle =
                    "border-red-600/60 bg-red-600/10 text-[#1C1917] dark:border-red-400/50 dark:bg-red-500/15 dark:text-[#F5F5F0]";
                } else {
                  stateStyle =
                    "border-stone-900/10 bg-[#FAF8F5]/50 text-[#57534E] opacity-65 dark:border-[#F5F5F0]/10 dark:bg-[#0F1115]/60 dark:text-[#A8A89E]";
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={hasAnsweredCurrent}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full cursor-pointer items-start justify-between gap-3 rounded-xl border p-4 text-left text-sm leading-relaxed transition-colors duration-150 disabled:cursor-default ${stateStyle}`}
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-[#8C6D1F] dark:text-[#D4AF37]">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </div>

                  {hasAnsweredCurrent && isCorrectOption && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                      <CheckCircle2 className="h-4 w-4" />
                      <span className="hidden sm:inline">Corretta</span>
                    </span>
                  )}

                  {hasAnsweredCurrent && isChosen && !isCorrectOption && (
                    <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-red-700 dark:text-red-300">
                      <XCircle className="h-4 w-4" />
                      <span className="hidden sm:inline">Errata</span>
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation & Next Button */}
          {hasAnsweredCurrent && (
            <div className="mt-6 rounded-xl border border-[#8C6D1F]/30 bg-[#FAF8F5] p-5 dark:border-[#D4AF37]/30 dark:bg-[#0F1115]">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
                {chosenOption === currentQuestion.correctIndex
                  ? "Risposta corretta — Nota del Compendio"
                  : "Risposta errata — Chiarimento dal Compendio"}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#1C1917] dark:text-[#E5E5DF]">
                {currentQuestion.explanation}
              </p>

              <div className="mt-4 flex justify-end">
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#1C1917] px-4 py-2 text-xs font-medium text-[#FAF8F5] transition-opacity hover:opacity-90 dark:bg-[#D4AF37] dark:text-[#0F1115]"
                >
                  <span>
                    {currentIndex < questions.length - 1
                      ? "Domanda successiva"
                      : "Vedi riepilogo"}
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </article>
      )}
    </section>
  );
}
