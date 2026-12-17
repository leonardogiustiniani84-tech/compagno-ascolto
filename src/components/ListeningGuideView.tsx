import { useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  Clock,
  ExternalLink,
  Music2,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { ERAS_DATA, GLOSSARY_TERMS } from "../data/erasData.ts";
import { TRACKS_DATA } from "../data/tracksData.ts";
import type { EraId, GlossaryTerm, TimestampEvent, TrackItem } from "../data/types.ts";

interface ListeningGuideViewProps {
  selectedTrackId: string;
  onSelectTrack: (trackId: string) => void;
  onAskTutorAboutTrack: (track: TrackItem) => void;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function ListeningGuideView({
  selectedTrackId,
  onSelectTrack,
  onAskTutorAboutTrack,
}: ListeningGuideViewProps) {
  const [eraFilter, setEraFilter] = useState<"all" | EraId>("all");
  const [activeTimestampId, setActiveTimestampId] = useState<string | null>(null);
  const [seekSeconds, setSeekSeconds] = useState<number>(0);
  const [selectedGlossaryTerm, setSelectedGlossaryTerm] =
    useState<GlossaryTerm | null>(null);

  // Interactive concert-timer sync (works alongside YouTube or external Spotify playback)
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const filteredTracks = useMemo(() => {
    if (eraFilter === "all") return TRACKS_DATA;
    return TRACKS_DATA.filter((t) => t.eraId === eraFilter);
  }, [eraFilter]);

  const activeTrack = useMemo(() => {
    return (
      TRACKS_DATA.find((t) => t.id === selectedTrackId) ??
      filteredTracks[0] ??
      TRACKS_DATA[0]
    );
  }, [selectedTrackId, filteredTracks]);

  // Reset playback state when track changes
  useEffect(() => {
    setIsTimerRunning(false);
    setElapsedSeconds(0);
    setSeekSeconds(0);
    setActiveTimestampId(activeTrack.timestamps[0]?.id ?? null);
    setSelectedGlossaryTerm(null);
  }, [activeTrack.id]);

  // Tick timer when active and highlight matching timestamp
  useEffect(() => {
    if (!isTimerRunning) return;
    const interval = window.setInterval(() => {
      setElapsedSeconds((prev) => {
        const next = prev + 1;
        if (next > activeTrack.durationSeconds) {
          setIsTimerRunning(false);
          return activeTrack.durationSeconds;
        }
        // Automatically illuminate the corresponding timestamp window
        const matching = [...activeTrack.timestamps]
          .reverse()
          .find((ts) => next >= ts.seconds);
        if (matching) {
          setActiveTimestampId(matching.id);
        }
        return next;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isTimerRunning, activeTrack]);

  const handleEraFilterChange = (nextFilter: "all" | EraId) => {
    setEraFilter(nextFilter);
    if (nextFilter !== "all") {
      const firstMatch = TRACKS_DATA.find((t) => t.eraId === nextFilter);
      if (firstMatch) {
        onSelectTrack(firstMatch.id);
      }
    }
  };

  const handleTimestampClick = (ts: TimestampEvent) => {
    setActiveTimestampId(ts.id);
    setSeekSeconds(ts.seconds);
    setElapsedSeconds(ts.seconds);

    // Send YouTube IFrame API seek command if video embed is loaded
    if (iframeRef.current?.contentWindow && activeTrack.youtubeVideoId) {
      try {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "seekTo",
            args: [ts.seconds, true],
          }),
          "*"
        );
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({
            event: "command",
            func: "playVideo",
            args: [],
          }),
          "*"
        );
      } catch {
        // Fallback handled via src ?start=
      }
    }
  };

  const handleOpenGlossaryTag = (tagId: string) => {
    const found = GLOSSARY_TERMS.find((g) => g.id === tagId);
    if (!found) return;
    setSelectedGlossaryTerm((prev) => (prev?.id === found.id ? null : found));
  };

  const youtubeEmbedUrl = useMemo(() => {
    if (activeTrack.youtubeVideoId) {
      return `https://www.youtube.com/embed/${activeTrack.youtubeVideoId}?enablejsapi=1&rel=0&start=${seekSeconds}`;
    }
    const query = encodeURIComponent(activeTrack.youtubeQuery);
    return `https://www.youtube.com/embed?listType=search&list=${query}`;
  }, [activeTrack.youtubeVideoId, activeTrack.youtubeQuery, seekSeconds]);

  const directYoutubeUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
    activeTrack.youtubeQuery
  )}`;
  const directSpotifyUrl = `https://open.spotify.com/search/${encodeURIComponent(
    activeTrack.spotifyQuery
  )}`;

  return (
    <section className="mx-auto max-w-[1280px] px-4 py-6 sm:px-6 lg:px-8">
      {/* Editorial Intro Header */}
      <div className="mb-6 flex flex-col gap-3 border-b border-stone-900/10 pb-5 md:flex-row md:items-end md:justify-between dark:border-[#F5F5F0]/10">
        <div>
          <p className="text-xs font-medium tracking-widest uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
            Programma di Sala · Guy Jones
          </p>
          <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl dark:text-[#F5F5F0]">
            Guida all'Ascolto & Player Sincronizzato
          </h1>
        </div>
        <p className="max-w-md text-sm leading-relaxed text-[#57534E] dark:text-[#A8A89E]">
          Seleziona un'epoca o esplora i 10 brani fondamentali del percorso: clicca i timestamp per illuminare i momenti chiave della partitura e consulta i termini tecnici dal compendio.
        </p>
      </div>

      {/* Chronological 8-Era Filter Bar */}
      <div
        role="tablist"
        aria-label="Filtro cronologico per epoca"
        className="mb-6 flex items-center gap-1.5 overflow-x-auto rounded-xl border border-stone-900/10 bg-[#F2EDE4] p-1.5 program-scroll dark:border-[#F5F5F0]/10 dark:bg-[#161920]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={eraFilter === "all"}
          onClick={() => handleEraFilterChange("all")}
          className={`min-h-[40px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-3.5 py-2 text-xs font-medium transition-colors duration-150 ${
            eraFilter === "all"
              ? "bg-[#1C1917] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0F1115]"
              : "text-[#57534E] hover:bg-stone-900/5 hover:text-[#1C1917] dark:text-[#A8A89E] dark:hover:bg-[#F5F5F0]/5 dark:hover:text-[#F5F5F0]"
          }`}
        >
          Tutti i 10 brani
        </button>

        {ERAS_DATA.map((era) => {
          const isSelected = eraFilter === era.id;
          const count = TRACKS_DATA.filter((t) => t.eraId === era.id).length;
          return (
            <button
              key={era.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => handleEraFilterChange(era.id)}
              className={`min-h-[40px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 ${
                isSelected
                  ? "bg-[#1C1917] text-[#FAF8F5] dark:bg-[#D4AF37] dark:text-[#0F1115]"
                  : "text-[#57534E] hover:bg-stone-900/5 hover:text-[#1C1917] dark:text-[#A8A89E] dark:hover:bg-[#F5F5F0]/5 dark:hover:text-[#F5F5F0]"
              }`}
            >
              <span>{era.name}</span>
              <span className="ml-1.5 tabular-nums opacity-65">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Master-Detail Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Master List (Left Column) */}
        <aside className="lg:col-span-4">
          <div className="rounded-xl border border-stone-900/10 bg-[#F2EDE4]/70 p-2 dark:border-[#F5F5F0]/10 dark:bg-[#161920]">
            <div className="flex items-center justify-between px-3 py-2.5 text-xs font-medium text-[#57534E] dark:text-[#A8A89E]">
              <span>Repertorio in programma</span>
              <span className="tabular-nums">{filteredTracks.length} brani</span>
            </div>

            <div className="space-y-1.5 max-h-[680px] overflow-y-auto program-scroll pr-0.5">
              {filteredTracks.map((track) => {
                const isActive = track.id === activeTrack.id;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => onSelectTrack(track.id)}
                    className={`w-full cursor-pointer rounded-lg border p-3.5 text-left transition-all duration-150 ${
                      isActive
                        ? "border-[#8C6D1F]/60 bg-[#FAF8F5] shadow-sm dark:border-[#D4AF37]/60 dark:bg-[#1D222B]"
                        : "border-transparent bg-transparent hover:border-stone-900/10 hover:bg-[#FAF8F5]/60 dark:hover:border-[#F5F5F0]/10 dark:hover:bg-[#1B1F27]"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2 text-xs text-[#57534E] dark:text-[#A8A89E]">
                      <span
                        className={`font-mono tabular-nums font-medium ${
                          isActive
                            ? "text-[#8C6D1F] dark:text-[#D4AF37]"
                            : ""
                        }`}
                      >
                        {String(track.number).padStart(2, "0")}. {track.eraLabel}
                      </span>
                      <span className="font-mono tabular-nums shrink-0">
                        {track.durationLabel}
                      </span>
                    </div>

                    <h2 className="mt-1 font-serif text-base font-semibold leading-snug text-[#1C1917] dark:text-[#F5F5F0]">
                      {track.composer}
                    </h2>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-[#57534E] dark:text-[#A8A89E]">
                      {track.title} · {track.excerpt}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Detail Card (Right Column) */}
        <article className="lg:col-span-8">
          <div className="rounded-xl border border-stone-900/12 bg-[#F2EDE4]/50 p-5 sm:p-7 dark:border-[#F5F5F0]/12 dark:bg-[#161920]">
            {/* Unboxed Metadata Line + Title */}
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8C6D1F] dark:text-[#D4AF37]">
              <span className="font-mono tabular-nums">
                Brano {String(activeTrack.number).padStart(2, "0")} / 10
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeTrack.eraLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{activeTrack.yearLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{activeTrack.durationLabel}</span>
            </div>

            <div className="mt-2 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <h2 className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917] sm:text-3xl dark:text-[#F5F5F0]">
                  {activeTrack.composer} — {activeTrack.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-[#57534E] dark:text-[#A8A89E]">
                  Estratto consigliato: {activeTrack.excerpt}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onAskTutorAboutTrack(activeTrack)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-2 whitespace-nowrap shrink-0 rounded-lg border border-[#8C6D1F]/40 bg-[#FAF8F5] px-4 py-2 text-xs font-medium text-[#8C6D1F] transition-colors hover:bg-[#8C6D1F] hover:text-[#FAF8F5] dark:border-[#D4AF37]/40 dark:bg-[#0F1115] dark:text-[#D4AF37] dark:hover:bg-[#D4AF37] dark:hover:text-[#0F1115]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>Chiedi al Tutor</span>
              </button>
            </div>

            {/* Responsive YouTube Player Embed */}
            <div className="mt-6 overflow-hidden rounded-xl border border-stone-900/15 bg-[#0A0C0F] dark:border-[#F5F5F0]/15">
              <div className="relative aspect-video w-full">
                <iframe
                  ref={iframeRef}
                  key={`${activeTrack.id}-${seekSeconds}`}
                  src={youtubeEmbedUrl}
                  title={`${activeTrack.composer} - ${activeTrack.title}`}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>

              {/* Player Utility & Sync Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#12151B] px-4 py-3 text-xs text-[#F5F5F0]">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsTimerRunning((r) => !r)}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md bg-[#D4AF37] px-3 py-1.5 font-medium text-[#0F1115] transition-opacity hover:opacity-90"
                  >
                    {isTimerRunning ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pausa guida</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>Avvia guida sincro</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsTimerRunning(false);
                      setElapsedSeconds(0);
                      setActiveTimestampId(activeTrack.timestamps[0]?.id ?? null);
                    }}
                    aria-label="Azzera timer guida"
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-md border border-white/15 px-2.5 py-1.5 text-[#A8A89E] transition-colors hover:text-[#F5F5F0]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="font-mono tabular-nums">
                      {formatSeconds(elapsedSeconds)}
                    </span>
                  </button>
                </div>

                {/* Direct Links to YouTube and Spotify */}
                <div className="flex items-center gap-2">
                  <a
                    href={directYoutubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-white/15 px-3 py-1.5 text-[#F5F5F0] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                  >
                    <Music2 className="h-3.5 w-3.5" />
                    <span>YouTube</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                  <a
                    href={directSpotifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-md border border-white/15 px-3 py-1.5 text-[#F5F5F0] transition-colors hover:border-[#D4AF37]/60 hover:text-[#D4AF37]"
                  >
                    <span>Spotify</span>
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </a>
                </div>
              </div>
            </div>

            {/* Listening Focus Note from Compendium */}
            <div className="mt-6 border-y border-stone-900/10 py-4 dark:border-[#F5F5F0]/10">
              <p className="text-xs font-medium tracking-wider uppercase text-[#8C6D1F] dark:text-[#D4AF37]">
                Cosa ascoltare attivamente (Guy Jones)
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#1C1917] dark:text-[#F5F5F0]">
                {activeTrack.listeningFocus}
              </p>
            </div>

            {/* Minute-by-Minute Interactive Timeline */}
            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-serif text-lg font-semibold text-[#1C1917] dark:text-[#F5F5F0]">
                  Timeline interattiva minuto per minuto
                </h3>
                <span className="text-xs text-[#57534E] dark:text-[#A8A89E]">
                  Clicca un momento per evidenziarlo e posizionare l'ascolto
                </span>
              </div>

              <div className="space-y-3">
                {activeTrack.timestamps.map((ts) => {
                  const isHighlighted = activeTimestampId === ts.id;
                  return (
                    <button
                      key={ts.id}
                      type="button"
                      onClick={() => handleTimestampClick(ts)}
                      className={`w-full cursor-pointer rounded-xl border p-4 text-left transition-all duration-200 ${
                        isHighlighted
                          ? "border-[#8C6D1F] bg-[#FAF8F5] shadow-[0_0_0_1px_rgba(140,109,31,0.25)] dark:border-[#D4AF37] dark:bg-[#1E232E] dark:shadow-[0_0_24px_rgba(212,175,55,0.12)]"
                          : "border-stone-900/10 bg-[#FAF8F5]/50 hover:border-[#8C6D1F]/40 dark:border-[#F5F5F0]/10 dark:bg-[#12151B] dark:hover:border-[#D4AF37]/40"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono text-xs font-medium tabular-nums ${
                              isHighlighted
                                ? "text-[#8C6D1F] dark:text-[#D4AF37]"
                                : "text-[#57534E] dark:text-[#A8A89E]"
                            }`}
                          >
                            <Clock className="h-3.5 w-3.5" />
                            {ts.timeLabel}
                          </span>
                          <span aria-hidden="true" className="text-[#57534E]/50">
                            ·
                          </span>
                          <span className="font-serif text-base font-semibold text-[#1C1917] dark:text-[#F5F5F0]">
                            {ts.title}
                          </span>
                        </div>

                        {isHighlighted && (
                          <span className="text-xs font-medium text-[#8C6D1F] dark:text-[#D4AF37]">
                            In evidenza
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#57534E] dark:text-[#D1D1C7]">
                        {ts.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Interactive Technical Concept Tags -> Glossary Definition Box */}
            <div className="mt-7 pt-5 border-t border-stone-900/10 dark:border-[#F5F5F0]/10">
              <div className="flex items-center gap-2 text-xs font-medium tracking-wider uppercase text-[#57534E] dark:text-[#A8A89E]">
                <BookOpen className="h-3.5 w-3.5 text-[#8C6D1F] dark:text-[#D4AF37]" />
                <span>Concetti tecnici dal glossario (clicca per leggere)</span>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {activeTrack.technicalTags.map((tagId) => {
                  const termObj = GLOSSARY_TERMS.find((g) => g.id === tagId);
                  if (!termObj) return null;
                  const isOpen = selectedGlossaryTerm?.id === termObj.id;
                  return (
                    <button
                      key={tagId}
                      type="button"
                      onClick={() => handleOpenGlossaryTag(tagId)}
                      className={`min-h-[38px] cursor-pointer whitespace-nowrap shrink-0 rounded-lg border px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 ${
                        isOpen
                          ? "border-[#8C6D1F] bg-[#8C6D1F] text-[#FAF8F5] dark:border-[#D4AF37] dark:bg-[#D4AF37] dark:text-[#0F1115]"
                          : "border-stone-900/15 bg-[#FAF8F5] text-[#1C1917] hover:border-[#8C6D1F] hover:text-[#8C6D1F] dark:border-[#F5F5F0]/15 dark:bg-[#0F1115] dark:text-[#F5F5F0] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                      }`}
                    >
                      {termObj.term}
                    </button>
                  );
                })}
              </div>

              {selectedGlossaryTerm && (
                <div className="mt-4 rounded-xl border border-[#8C6D1F]/35 bg-[#FAF8F5] p-4 sm:p-5 dark:border-[#D4AF37]/35 dark:bg-[#0F1115]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-medium text-[#8C6D1F] dark:text-[#D4AF37]">
                        Glossario del Compendio · {selectedGlossaryTerm.category}
                      </p>
                      <h4 className="mt-1 font-serif text-xl font-semibold text-[#1C1917] dark:text-[#F5F5F0]">
                        {selectedGlossaryTerm.term}
                      </h4>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedGlossaryTerm(null)}
                      aria-label="Chiudi definizione glossario"
                      className="cursor-pointer rounded-md p-1.5 text-[#57534E] hover:bg-stone-900/5 hover:text-[#1C1917] dark:text-[#A8A89E] dark:hover:bg-[#F5F5F0]/10 dark:hover:text-[#F5F5F0]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#1C1917] dark:text-[#E5E5DF]">
                    {selectedGlossaryTerm.definition}
                  </p>
                  {selectedGlossaryTerm.relatedExample && (
                    <p className="mt-2 text-xs text-[#57534E] dark:text-[#A8A89E]">
                      Esempio nel corso: {selectedGlossaryTerm.relatedExample}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
