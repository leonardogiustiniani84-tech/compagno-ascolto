import { useState } from "react";
import { ArrowLeftRight, BookMarked, Compass, Layers, Users } from "lucide-react";
import { ERAS_DATA, TRANSVERSAL_THREADS } from "../data/erasData.ts";
import type { EraId } from "../data/types.ts";

interface ErasViewProps {
  onJumpToTrackByEra: (eraId: EraId) => void;
}

export function ErasView({ onJumpToTrackByEra }: ErasViewProps) {
  const [selectedEraId, setSelectedEraId] = useState<EraId>("medioevo");
  const [compareEraId, setCompareEraId] = useState<EraId | null>(null);
  const [activeThreadId, setActiveThreadId] = useState<string>(
    TRANSVERSAL_THREADS[0].id
  );

  const primaryEra =
    ERAS_DATA.find((e) => e.id === selectedEraId) ?? ERAS_DATA[0];
  const secondaryEra = compareEraId
    ? ERAS_DATA.find((e) => e.id === compareEraId) ?? null
    : null;
  const activeThread =
    TRANSVERSAL_THREADS.find((t) => t.id === activeThreadId) ??
    TRANSVERSAL_THREADS[0];

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-3 border-b border-stone-900/10 pb-5 md:flex-row md:items-end md:justify-between dark:border-[#F5F5F0]/10">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
            Architettura Storica · 1500 Anni di Musica
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F5F5F0]">
            Le 8 Epoche & il Filo Rosso
          </h1>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#57534E] dark:text-[#A8A89E]">
          Esplora il contesto storico, gli aneddoti simbolici raccontati da Guy Jones e le innovazioni di ciascuna epoca, oppure segui l'evoluzione trasversale di notazione, orchestra e teatro.
        </p>
      </div>

      {/* Section 1: 8 Eras Chronological Strip + Comparative Cards */}
      <div>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5F5F0]">
            I. Panorama Comparativo delle 8 Epoche
          </h2>

          <div className="flex items-center gap-2">
            <label
              htmlFor="compare-era-select"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] dark:text-[#A8A89E]"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 text-[#8C6D1F] dark:text-[#D4AF37]" />
              <span>Confronta con:</span>
            </label>
            <select
              id="compare-era-select"
              value={compareEraId ?? ""}
              onChange={(e) =>
                setCompareEraId(
                  e.target.value ? (e.target.value as EraId) : null
                )
              }
              className="min-h-[38px] cursor-pointer rounded-lg border border-stone-900/15 bg-[#F2EDE4] px-3 py-1.5 text-xs font-medium text-[#1C1917] dark:border-[#F5F5F0]/15 dark:bg-[#161920] dark:text-[#F5F5F0]"
            >
              <option value="">Nessun confronto (vista singola)</option>
              {ERAS_DATA.filter((e) => e.id !== selectedEraId).map((era) => (
                <option key={era.id} value={era.id}>
                  {era.name} ({era.period})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 8-Era Selector Cards */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-8">
          {ERAS_DATA.map((era) => {
            const isPrimary = era.id === selectedEraId;
            const isCompare = era.id === compareEraId;
            return (
              <button
                key={era.id}
                type="button"
                onClick={() => {
                  if (compareEraId === era.id) {
                    setCompareEraId(null);
                  }
                  setSelectedEraId(era.id);
                }}
                className={`cursor-pointer rounded-xl border p-3 text-left transition-all duration-150 ${
                  isPrimary
                    ? "border-[#8C6D1F] bg-[#FAF8F5] shadow-sm dark:border-[#D4AF37] dark:bg-[#1D222B]"
                    : isCompare
                    ? "border-[#8C6D1F]/60 bg-[#F2EDE4] dark:border-[#D4AF37]/50 dark:bg-[#181C24]"
                    : "border-stone-900/10 bg-[#F2EDE4]/60 hover:border-[#8C6D1F]/40 dark:border-[#F5F5F0]/10 dark:bg-[#161920] dark:hover:border-[#D4AF37]/40"
                }`}
              >
                <div className="flex items-center justify-between text-[11px] font-mono tabular-nums text-[#8C6D1F] dark:text-[#D4AF37]">
                  <span>0{era.order}</span>
                  <span>{era.lessonRef}</span>
                </div>
                <p className="mt-1 font-serif text-sm font-semibold leading-tight text-[#1C1917] dark:text-[#F5F5F0]">
                  {era.name}
                </p>
                <p className="mt-0.5 text-[11px] tabular-nums text-[#57534E] dark:text-[#A8A89E]">
                  {era.period}
                </p>
              </button>
            );
          })}
        </div>

        {/* Single or Side-by-Side Era Deep Cards */}
        <div
          className={`mt-6 grid gap-6 ${
            secondaryEra ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"
          }`}
        >
          {[primaryEra, ...(secondaryEra ? [secondaryEra] : [])].map(
            (era, index) => (
              <article
                key={`${era.id}-${index}`}
                className="rounded-xl border border-stone-900/12 bg-[#F2EDE4]/55 p-6 sm:p-7 dark:border-[#F5F5F0]/12 dark:bg-[#161920]"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-900/10 pb-4 dark:border-[#F5F5F0]/10">
                  <div>
                    <p className="text-xs font-medium text-[#8C6D1F] dark:text-[#D4AF37]">
                      Epoca 0{era.order} · {era.period} · {era.lessonRef}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl dark:text-[#F5F5F0]">
                      {era.name}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onJumpToTrackByEra(era.id)}
                    className="min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg border border-[#8C6D1F]/40 px-3.5 py-1.5 text-xs font-medium text-[#8C6D1F] transition-colors hover:bg-[#8C6D1F] hover:text-[#FAF8F5] dark:border-[#D4AF37]/40 dark:text-[#D4AF37] dark:hover:bg-[#D4AF37] dark:hover:text-[#0F1115]"
                  >
                    Ascolta il brano dell'epoca
                  </button>
                </div>

                <p className="mt-4 font-serif text-lg italic leading-relaxed text-[#1C1917] dark:text-[#F5F5F0]">
                  "{era.summary}"
                </p>

                {/* Context */}
                <div className="mt-5">
                  <h4 className="text-xs font-medium tracking-wider uppercase text-[#57534E] dark:text-[#A8A89E]">
                    Contesto Storico e Culturale
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917]/90 dark:text-[#E5E5DF]">
                    {era.context}
                  </p>
                </div>

                {/* Symbolic Episode by Guy Jones */}
                <div className="mt-5 rounded-xl border border-[#8C6D1F]/30 bg-[#FAF8F5] p-4 sm:p-5 dark:border-[#D4AF37]/30 dark:bg-[#0F1115]">
                  <p className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
                    <BookMarked className="h-3.5 w-3.5" />
                    <span>L'Episodio Simbolico — {era.symbolicEpisodeTitle}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#1C1917] dark:text-[#E5E5DF]">
                    {era.symbolicEpisode}
                  </p>
                </div>

                {/* Innovations & Key Forms */}
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#57534E] dark:text-[#A8A89E]">
                      <Layers className="h-3.5 w-3.5 text-[#8C6D1F] dark:text-[#D4AF37]" />
                      <span>Innovazioni di Linguaggio</span>
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[#1C1917]/90 dark:text-[#E5E5DF]">
                      {era.innovations.map((item, i) => (
                        <li key={i} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#8C6D1F] dark:text-[#D4AF37]"
                          >
                            —
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#57534E] dark:text-[#A8A89E]">
                      <Compass className="h-3.5 w-3.5 text-[#8C6D1F] dark:text-[#D4AF37]" />
                      <span>Forme Protagoniste</span>
                    </h4>
                    <ul className="mt-2.5 space-y-1.5 text-sm text-[#1C1917]/90 dark:text-[#E5E5DF]">
                      {era.keyForms.map((form, i) => (
                        <li key={i} className="flex gap-2">
                          <span
                            aria-hidden="true"
                            className="font-mono text-xs text-[#8C6D1F] dark:text-[#D4AF37]"
                          >
                            ·
                          </span>
                          <span>{form}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Protagonists */}
                <div className="mt-6 border-t border-stone-900/10 pt-5 dark:border-[#F5F5F0]/10">
                  <h4 className="flex items-center gap-1.5 text-xs font-medium tracking-wider uppercase text-[#57534E] dark:text-[#A8A89E]">
                    <Users className="h-3.5 w-3.5 text-[#8C6D1F] dark:text-[#D4AF37]" />
                    <span>Protagonisti Chiave</span>
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {era.protagonists.map((p) => (
                      <div
                        key={p.name}
                        className="rounded-lg border border-stone-900/10 bg-[#FAF8F5]/70 p-3.5 dark:border-[#F5F5F0]/10 dark:bg-[#11141A]"
                      >
                        <p className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5F5F0]">
                          {p.name}
                        </p>
                        <p className="mt-0.5 text-xs italic text-[#8C6D1F] dark:text-[#D4AF37]">
                          {p.work}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#57534E] dark:text-[#A8A89E]">
                          {p.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </div>

      {/* Section 2: Evoluzione Trasversale (Filo Rosso) */}
      <div className="mt-12 border-t border-stone-900/10 pt-8 dark:border-[#F5F5F0]/10">
        <div className="mb-5">
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
            Evoluzione Trasversale
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917] sm:text-3xl dark:text-[#F5F5F0]">
            II. Il Filo Rosso: Notazione, Orchestra, Teatro e Pubblico
          </h2>
        </div>

        {/* Thread Segmented Selector */}
        <div
          role="tablist"
          aria-label="Seleziona un filo rosso trasversale"
          className="mb-6 flex flex-wrap gap-2"
        >
          {TRANSVERSAL_THREADS.map((thread) => {
            const isSelected = thread.id === activeThread.id;
            return (
              <button
                key={thread.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveThreadId(thread.id)}
                className={`min-h-[40px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-xs font-medium transition-colors duration-150 ${
                  isSelected
                    ? "border-[#8C6D1F] bg-[#1C1917] text-[#FAF8F5] dark:border-[#D4AF37] dark:bg-[#D4AF37] dark:text-[#0F1115]"
                    : "border-stone-900/15 bg-[#F2EDE4] text-[#57534E] hover:text-[#1C1917] dark:border-[#F5F5F0]/15 dark:bg-[#161920] dark:text-[#A8A89E] dark:hover:text-[#F5F5F0]"
                }`}
              >
                {thread.title}
              </button>
            );
          })}
        </div>

        {/* Thread Stages Grid */}
        <div className="rounded-xl border border-stone-900/12 bg-[#F2EDE4]/50 p-6 sm:p-7 dark:border-[#F5F5F0]/12 dark:bg-[#161920]">
          <div className="border-b border-stone-900/10 pb-4 dark:border-[#F5F5F0]/10">
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917] dark:text-[#F5F5F0]">
              {activeThread.title}
            </h3>
            <p className="mt-1 text-sm text-[#57534E] dark:text-[#A8A89E]">
              {activeThread.subtitle}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {activeThread.stages.map((stage, idx) => (
              <div
                key={stage.era}
                className="flex flex-col rounded-xl border border-stone-900/10 bg-[#FAF8F5] p-5 dark:border-[#F5F5F0]/10 dark:bg-[#0F1115]"
              >
                <div className="flex items-center justify-between text-xs font-mono tabular-nums text-[#8C6D1F] dark:text-[#D4AF37]">
                  <span>Fase 0{idx + 1}</span>
                  <span>{stage.era}</span>
                </div>
                <h4 className="mt-2 font-serif text-lg font-semibold leading-snug text-[#1C1917] dark:text-[#F5F5F0]">
                  {stage.heading}
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E] dark:text-[#D1D1C7]">
                  {stage.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
